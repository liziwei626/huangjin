#!/usr/bin/env python3
"""导入完整 HowToCook 检出版本的菜谱，并将仓库内图片转换到现有菜品图包。

用法：python3 scripts/import-howtocook.py /path/to/HowToCook
依赖：Git、Pillow（python3 -m pip install Pillow）。
"""

import hashlib
import io
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import quote, unquote, urlsplit

from PIL import Image, ImageOps


DATA = Path(__file__).resolve().parents[1] / 'src' / 'data'
UPSTREAM = 'https://github.com/Anduin2017/HowToCook'
COURSES = {
    'aquatic': ('main', '水产'),
    'breakfast': ('staple', '早餐'),
    'condiment': ('snack', '酱料'),
    'dessert': ('snack', '甜品'),
    'drink': ('snack', '饮品'),
    'meat_dish': ('main', '荤菜'),
    'semi-finished': ('main', '半成品'),
    'soup': ('soup', '汤羹'),
    'staple': ('staple', '主食'),
    'vegetable_dish': ('veg', '素菜'),
}
# 上游 Markdown 链接中有带括号的文件名，如「血浆鸭(特辣).jpg」。
IMAGE_LINK = re.compile(r'!\[[^\]\n]*\]\(([^()\n]*(?:\([^()\n]*\)[^()\n]*)*)\)')
TEXT_LINK = re.compile(r'\[([^\]\n]+)\]\(([^()\n]*(?:\([^()\n]*\)[^()\n]*)*)\)')
LIST_ITEM = re.compile(r'^(\s*)(?:[-*+]\s+|\d+[.)]\s+)(.+)$')
# 上游随菜谱提交但未在 Markdown 中引用的照片。
UNLINKED_PHOTOS = {
    'dishes/aquatic/葱油桂鱼/葱油桂鱼.md': '葱油桂鱼.jpg',
    'dishes/meat_dish/土豆炖排骨/土豆炖排骨.md': '排骨1.jpg',
    'dishes/meat_dish/空气炸锅脆皮现腌炸鸡/空气炸锅脆皮现腌炸鸡.md': '外焦里嫩的脆皮空气炸锅炸鸡.jpeg',
}


def git(repo, *args):
    return subprocess.check_output(['git', '-C', str(repo), *args])


def plain_text(markdown):
    markdown = IMAGE_LINK.sub('', markdown)
    markdown = TEXT_LINK.sub(r'\1', markdown)
    return markdown.replace('**', '').replace('`', '').strip()


def list_items(markdown, skip_tools=False):
    entries = []
    indented = []
    in_tools = False
    for line in markdown.splitlines():
        if line.startswith('### '):
            in_tools = skip_tools and '工具' in line and '材料' not in line
            indented.clear()
            continue
        if in_tools:
            continue
        item = LIST_ITEM.match(line)
        text = plain_text(item[2] if item else line)
        if not text:
            continue
        if item and item[1] and indented:
            entries[indented[-1]] += '\n' + text
        else:
            entries.append(text)
            indented[:] = [len(entries) - 1] if item else []
    return entries


def photos(body, recipe_path, assets, revision):
    remote = None
    for match in IMAGE_LINK.finditer(body):
        ref = match[1].strip().removeprefix('<').removesuffix('>')
        parsed = urlsplit(ref)
        if parsed.scheme == 'https':
            remote = remote or ref
            continue
        target = Path(recipe_path).parent / unquote(parsed.path)
        if target.as_posix() in assets:
            url = f'{UPSTREAM}/blob/{revision}/{quote(target.as_posix())}'
            return target.as_posix(), url
    if recipe_path in UNLINKED_PHOTOS:
        target = Path(recipe_path).with_name(UNLINKED_PHOTOS[recipe_path]).as_posix()
        if target in assets:
            return target, f'{UPSTREAM}/blob/{revision}/{quote(target)}'
    return None, remote


def jpeg(data):
    with Image.open(io.BytesIO(data)) as original:
        image = ImageOps.exif_transpose(original).convert('RGBA')
        image.thumbnail((880, 880), Image.Resampling.LANCZOS)
        background = Image.new('RGB', image.size, 'white')
        background.paste(image, mask=image.getchannel('A'))
        output = io.BytesIO()
        background.save(output, 'JPEG', quality=83, optimize=True)
        return output.getvalue()


def encode_json(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':')) + '\n'


def main(repo):
    revision = git(repo, 'rev-parse', 'HEAD').decode().strip()
    tracked = git(repo, 'ls-tree', '-r', '--name-only', '-z', revision, 'dishes').decode().split('\0')
    assets = {file for file in tracked if Path(file).suffix.lower() in {'.jpg', '.jpeg', '.png', '.webp'}}
    recipe_paths = sorted(file for file in tracked if file.endswith('.md') and not file.startswith('dishes/template/'))
    if not recipe_paths:
        raise ValueError('未在上游 Git 提交中找到菜谱')

    pack_path = DATA / 'dish-images.bin'
    index_path = DATA / 'dish-images-index.json'
    old_pack = pack_path.read_bytes()
    index = json.loads(index_path.read_text())
    # 重跑时替换旧的 HowToCook 图片，保留现有条目的 JPEG 字节和索引。
    index = {key: entry for key, entry in index.items() if not key.startswith('htc-')}
    base_size = max((entry['offset'] + entry['length'] for entry in index.values()), default=0)
    pack = bytearray(old_pack[:base_size])
    original_image_count = len(index)
    recipes = []
    for file in recipe_paths:
        body = git(repo, 'show', f'{revision}:{file}').decode('utf-8-sig')
        header, ingredients, amounts, operations, extras = re.split(
            r'^## (?:必备原料和工具|计算|操作|附加内容)[ \t]*$', body, flags=re.M
        )
        title = re.search(r'^# (.+)的做法\s*$', header, flags=re.M)[1]
        stars = re.search(r'^预估烹饪难度[：:]\s*(★+)', header, flags=re.M)
        kcal = re.search(r'^预估卡路里[：:]\s*(\d+(?:\.\d+)?)\s*大卡', header, flags=re.M)
        course, category = COURSES[file.split('/')[1]]
        recipe_id = f'htc-{hashlib.sha256(file.encode()).hexdigest()[:16]}'
        photo_path, photo_url = photos(body, file, assets, revision)
        if photo_path:
            photo = jpeg(git(repo, 'show', f'{revision}:{photo_path}'))
            index[recipe_id] = {'offset': len(pack), 'length': len(photo)}
            pack.extend(photo)
        tips = re.sub(r'^如果您遵循本指南的制作流程.*$', '', extras, flags=re.M)
        tips = re.sub(r'^```[^\n]*\n[\s\S]*?^```[ \t]*$', '', tips, flags=re.M)
        recipe = {
            'id': recipe_id,
            'name': title,
            'course': course,
            'category': category,
            'path': file,
            'ingredients': list_items(ingredients, skip_tools=True),
            'amountText': amounts.strip('\n'),
            'steps': list_items(operations),
            'tips': plain_text(re.sub(r'^#{3,}\s+', '', tips, flags=re.M)),
            'kcal': float(kcal[1]) if kcal else None,
            'difficulty': stars[1] if stars else None,
        }
        if photo_url:
            recipe['photoUrl'] = photo_url
        recipes.append(recipe)

    if len({recipe['id'] for recipe in recipes}) != len(recipes):
        raise ValueError('HowToCook 菜谱 ID 冲突')

    (DATA / 'howtocook-recipes.json').write_text(encode_json({'revision': revision, 'recipes': recipes}), encoding='utf-8')
    pack_path.write_bytes(pack)
    index_path.write_text(encode_json(index), encoding='utf-8')
    print(f'HowToCook {revision}: {len(recipes)} 道菜谱，{len(index) - original_image_count} 张本地照片')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(Path(sys.argv[1]).resolve())
