/* 自动生成：node scripts/build-pages.js */
(function () {
  const factories = {
"data/meta": function(module, exports, require) {
'use strict';

const COURSES = {
  staple: { label: '主食', icon: 'bowl' },
  main: { label: '主菜', icon: 'dish' },
  veg: { label: '蔬菜', icon: 'leaf' },
  soup: { label: '汤羹', icon: 'soup' },
  snack: { label: '加餐', icon: 'cup' }
};

const SLOTS = [
  { key: 'breakfast', label: '早餐', time: '07:00 - 08:00', courses: ['staple', 'main'] },
  { key: 'morningSnack', label: '上午加餐', time: '10:00 - 10:30', courses: ['snack'] },
  { key: 'lunch', label: '午餐', time: '11:30 - 12:30', courses: ['staple', 'main', 'veg', 'soup'] },
  { key: 'afternoonSnack', label: '下午加餐', time: '15:00 - 15:30', courses: ['snack'] },
  { key: 'dinner', label: '晚餐', time: '17:30 - 18:30', courses: ['staple', 'main', 'veg', 'soup'] },
  { key: 'nightSnack', label: '夜宵', time: '21:00 - 21:30', courses: ['snack'] }
];

const DEFAULT_SLOTS = SLOTS.map((s) => s.key);

const STAGES = [
  {
    stage: 1,
    week: '第 1 周',
    days: '产后 1-7 天',
    title: '排恶露 · 温和开胃',
    focus: '饮食清淡易消化，少油少盐，帮助恶露排出与伤口愈合。',
    suggestions: ['小米粥、软烂面条等易消化主食', '鲫鱼豆腐汤、蒸蛋等优质蛋白', '暂时避免大补、油腻与容易胀气的食物']
  },
  {
    stage: 2,
    week: '第 2 周',
    days: '产后 8-14 天',
    title: '修复组织 · 补血养气',
    focus: '增加铁与优质蛋白，修复子宫与伤口，开始温和催乳。',
    suggestions: ['红枣乌鸡汤、菠菜猪肝帮助补铁', '莲藕、花生等温和食材', '少食多餐，主食粗细搭配']
  },
  {
    stage: 3,
    week: '第 3-4 周',
    days: '产后 15-28 天',
    title: '滋补催乳 · 增强体质',
    focus: '在均衡基础上适度滋补，保证乳汁质量，兼顾身材恢复。',
    suggestions: ['鲫鱼、猪蹄等催乳汤品，记得撇去浮油', '每天足量饮水，汤和肉一起吃', '蔬菜水果不可少，预防便秘']
  },
  {
    stage: 4,
    week: '第 5 周起',
    days: '产后 29 天以后',
    title: '恢复元气 · 均衡塑形',
    focus: '逐步回归日常饮食，控制油脂与精制糖，增加膳食纤维。',
    suggestions: ['用杂粮饭替代部分白米饭', '多用清蒸、白灼，少用煎炸', '保持规律运动与充足睡眠']
  }
];

const RESTRICTIONS = [
  { key: 'seafood', label: '海鲜水产', terms: ['鱼', '虾', '蟹', '贝', '海带', '紫菜', '海苔', '海参', '鱿鱼', '蛤蜊', '牡蛎'] },
  { key: 'beef', label: '牛肉', terms: ['牛肉', '牛腩', '牛尾', '牛骨', '牛里脊'] },
  { key: 'mutton', label: '羊肉', terms: ['羊肉', '羊排', '羊骨'] },
  { key: 'pork', label: '猪肉', terms: ['猪肉', '排骨', '猪肝', '猪蹄', '猪腰', '猪里脊', '五花肉', '肉末', '瘦肉'] },
  { key: 'chicken', label: '鸡肉', terms: ['鸡肉', '乌鸡', '鸡胸', '鸡腿', '鸡翅', '鸡爪'] },
  { key: 'egg', label: '鸡蛋', terms: ['鸡蛋', '鹌鹑蛋'] },
  { key: 'dairy', label: '牛奶乳制品', terms: ['牛奶', '酸奶', '奶酪', '淡奶油', '奶粉'] },
  { key: 'peanut', label: '花生', terms: ['花生'] },
  { key: 'nuts', label: '坚果种子', terms: ['核桃', '腰果', '杏仁', '黑芝麻', '白芝麻', '松子', '南瓜子'] },
  { key: 'soy', label: '豆制品', terms: ['豆腐', '豆干', '豆浆', '黄豆', '腐竹', '千张'] },
  { key: 'spicy', label: '辛辣刺激', terms: ['辣椒', '花椒', '胡椒', '豆瓣酱', '咖喱'] },
  { key: 'alcohol', label: '含酒精', terms: ['醪糟', '米酒', '黄酒', '料酒'] },
  {
    key: 'vegetarian',
    label: '素食（不吃肉蛋水产）',
    terms: ['鸡肉', '乌鸡', '鸡胸', '鸡腿', '鸡爪', '猪肉', '排骨', '猪肝', '猪蹄', '猪腰', '猪里脊', '五花肉', '肉末', '瘦肉', '牛肉', '牛腩', '牛尾', '羊肉', '羊排', '鱼', '虾', '蟹', '贝', '鸡蛋', '鹌鹑蛋']
  }
];

const TASTES = ['清淡', '适中', '浓郁'];
const DELIVERY_TYPES = ['顺产', '剖腹产'];
const FEEDINGS = ['纯母乳', '混合喂养', '配方奶'];

const CALORIE_PRESETS = [
  { value: 2400, label: '2400 kcal', desc: '轻盈恢复' },
  { value: 2600, label: '2600 kcal', desc: '均衡日常' },
  { value: 2800, label: '2800 kcal', desc: '母乳喂养' },
  { value: 3000, label: '3000 kcal', desc: '奶量较大' }
];

const EFFECT_GROUPS = [
  { key: 'lactation', label: '催乳', tags: ['催乳'] },
  { key: 'blood', label: '补血补铁', tags: ['补血', '补铁', '补气养血', '补气'] },
  { key: 'protein', label: '高蛋白', tags: ['高蛋白', '优质蛋白', '补蛋白', '植物蛋白'] },
  { key: 'calcium', label: '补钙', tags: ['补钙', '补碘'] },
  { key: 'digest', label: '健脾养胃', tags: ['健脾', '养胃', '易消化'] },
  { key: 'bowel', label: '通便', tags: ['通便', '膳食纤维'] },
  { key: 'swelling', label: '消肿利水', tags: ['消肿', '利水'] },
  { key: 'sleep', label: '安神', tags: ['安神'] },
  { key: 'lowfat', label: '低脂控糖', tags: ['低脂', '控糖', '轻盈'] },
  { key: 'immune', label: '增强免疫', tags: ['增强免疫', '增强体力', '伤口愈合'] }
];

/**
 * 精选合集：把「不知道吃什么」的场景变成一键筛选。
 * match 由前端解释：effect 功效 / course 品类 / slot 餐次 / maxTime 最长用时 /
 * method 烹饪方式 / vegetarian 是否素食。
 */
const COLLECTIONS = [
  {
    key: 'lactation',
    label: '催乳优选',
    desc: '汤水与优质蛋白，给奶量添把劲',
    icon: 'water',
    match: { effect: 'lactation' }
  },
  {
    key: 'blood',
    label: '补铁补血',
    desc: '红肉、动物肝脏与时令深绿蔬菜',
    icon: 'heart',
    match: { effect: 'blood' }
  },
  {
    key: 'quick-breakfast',
    label: '快手早餐',
    desc: '20 分钟内端上桌，睡醒就能吃',
    icon: 'clock',
    match: { slot: 'breakfast', maxTime: 20 }
  },
  {
    key: 'stew',
    label: '一锅炖汤',
    desc: '食材下锅慢炖，汤和肉一起吃',
    icon: 'flame',
    match: { course: 'soup', method: '炖煮' }
  },
  {
    key: 'lowfat-dinner',
    label: '低脂晚餐',
    desc: '清爽不油腻，晚上也好消化',
    icon: 'leaf',
    match: { effect: 'lowfat', slot: 'dinner' }
  },
  {
    key: 'calcium',
    label: '高钙食谱',
    desc: '奶类、豆制品与深绿色蔬菜',
    icon: 'sparkle',
    match: { effect: 'calcium' }
  },
  {
    key: 'snack',
    label: '解馋加餐',
    desc: '小份温热甜点，解馋不负担',
    icon: 'bookmark',
    match: { course: 'snack' }
  },
  {
    key: 'vegetarian',
    label: '素食友好',
    desc: '不含肉蛋水产，也能吃得均衡',
    icon: 'leaf',
    match: { vegetarian: true }
  }
];

const LOG_OPTIONS = {
  moods: ['很好', '不错', '一般', '疲惫', '低落'],
  moodEmoji: { 很好: '😄', 不错: '🙂', 一般: '😐', 疲惫: '😪', 低落: '😔' },
  sleepQuality: ['很好', '一般', '较差'],
  lochia: ['无', '少量', '中等', '较多'],
  lochiaColor: ['淡红', '暗红', '鲜红', '褐色', '黄色', '白色'],
  lochiaOdor: ['正常', '有异味'],
  wound: ['良好', '轻微不适', '红肿疼痛'],
  breast: ['正常', '胀痛', '硬块', '乳头破损'],
  pain: ['无', '轻微', '明显', '剧烈'],
  fatigue: ['无', '轻微', '明显'],
  bowel: ['正常', '便秘', '腹泻'],
  supplements: ['铁剂', '钙片', '维生素D', '复合维生素'],
  waterCupMl: 250,
  waterGoalMl: 2000
};

function stageInfo(stage) {
  return STAGES.find((s) => s.stage === stage) || STAGES[3];
}

function restrictionTerms(keys) {
  const terms = [];
  const list = Array.isArray(keys) ? keys : [];
  for (const r of RESTRICTIONS) {
    if (list.includes(r.key)) terms.push(...r.terms);
  }
  return terms;
}

module.exports = {
  COURSES,
  SLOTS,
  DEFAULT_SLOTS,
  STAGES,
  RESTRICTIONS,
  TASTES,
  DELIVERY_TYPES,
  FEEDINGS,
  CALORIE_PRESETS,
  EFFECT_GROUPS,
  COLLECTIONS,
  LOG_OPTIONS,
  stageInfo,
  restrictionTerms
};

},
"data/recipe-utils": function(module, exports, require) {
'use strict';

/** 常见食材每 100g 的膳食纤维(g)、钙(mg)、铁(mg) 估算值。 */
const PER_100G = {
  大米: [0.7, 6, 0.8],
  小米: [1.6, 8, 5.1],
  糙米: [3.4, 12, 2.3],
  黑米: [3.9, 12, 1.6],
  紫米: [3.5, 12, 1.6],
  藜麦: [2.8, 47, 4.6],
  燕麦: [6.0, 54, 4.7],
  即食燕麦: [6.0, 54, 4.7],
  糯米粉: [0.8, 10, 0.6],
  细面条: [1.2, 10, 1.2],
  馄饨皮: [1.0, 10, 1.0],
  饺子皮: [1.0, 10, 1.0],
  红豆: [7.7, 76, 5.2],
  黄豆: [15.5, 191, 8.2],
  玉米: [2.9, 4, 0.5],
  玉米粒: [2.9, 4, 0.5],
  紫薯: [1.6, 23, 0.5],
  南瓜: [0.8, 16, 0.4],
  土豆: [1.1, 8, 0.8],
  铁棍山药: [0.8, 16, 0.3],
  莲藕: [1.2, 39, 1.4],
  板栗: [1.7, 17, 1.1],
  红枣: [1.9, 64, 2.3],
  桂圆: [1.1, 6, 0.2],
  枸杞: [4.0, 60, 5.4],
  干银耳: [30.4, 36, 4.1],
  莲子: [3.0, 97, 3.6],
  干木耳: [29.9, 247, 5.5],
  干黄花菜: [7.7, 463, 16.5],
  海带: [1.2, 168, 0.6],
  紫菜: [21.6, 264, 54.9],
  核桃: [6.7, 56, 2.7],
  黑芝麻: [14, 780, 22.7],
  腰果: [3.6, 26, 6.7],
  花生: [7.7, 92, 2.9],
  牛奶: [0, 104, 0.3],
  酸奶: [0, 118, 0.4],
  豆腐: [0.4, 164, 1.9],
  豆干: [0.8, 308, 4.9],
  鸡蛋: [0, 56, 2.0],
  鸡肉: [0, 9, 1.4],
  鸡胸肉: [0, 3, 0.6],
  乌鸡: [0, 17, 2.3],
  鸡爪: [0, 36, 1.4],
  鸡腿: [0, 11, 1.5],
  猪排骨: [0, 8, 1.5],
  猪瘦肉: [0, 6, 3.0],
  猪肉末: [0, 6, 2.0],
  猪肝: [0, 6, 22.6],
  猪蹄: [0, 33, 1.1],
  猪腰: [0, 17, 6.1],
  牛肉末: [0, 23, 3.3],
  牛腩: [0, 9, 2.8],
  牛尾: [0, 10, 2.5],
  羊肉: [0, 12, 2.3],
  鲈鱼: [0, 138, 1.5],
  鲫鱼: [0, 79, 1.3],
  黑鱼: [0, 152, 0.7],
  鳕鱼: [0, 42, 0.5],
  三文鱼: [0, 13, 0.3],
  龙利鱼: [0, 30, 0.4],
  鲳鱼: [0, 46, 0.9],
  虾仁: [0, 62, 1.5],
  蛤蜊: [0, 130, 10.9],
  菠菜: [1.7, 66, 2.9],
  西兰花: [2.6, 47, 0.7],
  油菜: [1.1, 108, 1.2],
  小青菜: [1.5, 90, 1.5],
  时令青菜: [1.5, 80, 1.5],
  娃娃菜: [0.8, 50, 0.5],
  包菜: [1.5, 49, 0.6],
  芦笋: [1.9, 24, 0.6],
  秋葵: [1.8, 45, 0.3],
  茼蒿: [1.2, 73, 2.5],
  荷兰豆: [1.4, 51, 1.0],
  莴笋: [0.6, 23, 0.9],
  丝瓜: [0.6, 14, 0.4],
  冬瓜: [0.7, 19, 0.2],
  西葫芦: [0.6, 15, 0.3],
  番茄: [0.5, 10, 0.4],
  胡萝卜: [1.1, 32, 1.0],
  白萝卜: [1.0, 24, 0.5],
  彩椒: [1.4, 14, 0.8],
  洋葱: [1.7, 24, 0.6],
  香菇: [3.3, 2, 0.3],
  白玉菇: [2.0, 3, 1.0],
  平菇: [2.0, 3, 1.0],
  西芹: [1.2, 38, 0.8],
  小葱: [1.3, 50, 0.6],
  蒜: [1.0, 39, 0.4],
  老姜: [1.0, 15, 0.8],
  姜片: [1.0, 15, 0.8],
  姜丝: [1.0, 15, 0.8],
  姜末: [1.0, 15, 0.8],
  木瓜: [0.8, 17, 0.2],
  雪梨: [1.3, 9, 0.2],
  苹果: [1.2, 4, 0.3],
  香蕉: [1.2, 7, 0.4],
  橙子: [1.6, 20, 0.4],
  猕猴桃: [1.4, 27, 1.2],
  蓝莓: [2.4, 6, 0.3],
  醪糟: [0.2, 5, 0.2],
  红糖: [0, 157, 2.2],
  淀粉: [0.1, 2, 0.1],
  生抽: [0, 20, 0.4],
  蒸鱼豉油: [0, 20, 0.4],
  米醋: [0, 7, 0.2],
  高汤: [0, 10, 0.3],
  鸡汤: [0, 10, 0.3],
  香油: [0, 9, 0.9],
  黑麻油: [0, 9, 0.9],
  小米粉: [2.0, 10, 6.0],
  面粉: [1.5, 18, 1.5],
  玉米面: [5.6, 22, 3.2],
  全麦面包: [6.0, 107, 2.5],
  糯米: [0.8, 10, 1.0],
  粉丝: [0.5, 15, 1.0],
  鹰嘴豆: [11.0, 105, 6.2],
  豌豆: [3.0, 21, 1.7],
  红薯: [1.6, 23, 0.5],
  赤小豆: [7.7, 74, 5.0],
  薏米: [2.0, 42, 3.6],
  黑豆: [10.2, 224, 7.0],
  芝麻酱: [5.9, 1170, 50.3],
  鲜虾: [0, 62, 1.5],
  虾皮: [0, 991, 6.7],
  牛里脊: [0, 8, 2.4],
  豆腐皮: [0.5, 239, 5.6],
  腐竹: [1.0, 77, 16.5],
  杏鲍菇: [3.1, 3, 0.5],
  菜心: [1.7, 96, 1.3],
  油麦菜: [1.4, 70, 1.2],
  豆苗: [1.9, 67, 1.5],
  苋菜: [2.2, 187, 5.4],
  空心菜: [1.4, 99, 2.3],
  芥蓝: [2.8, 128, 1.0],
  百合: [1.7, 11, 1.0],
  茄子: [1.3, 24, 0.5],
  黄瓜: [0.5, 24, 0.5],
  豇豆: [2.3, 42, 1.0],
  菜花: [2.1, 23, 1.1],
  紫甘蓝: [3.0, 45, 0.6],
  生菜: [1.3, 36, 0.9],
  虫草花: [6.0, 30, 4.0],
  茶树菇: [15.4, 26, 42.3],
  金针菇: [2.7, 1, 1.4],
  藕粉: [0.1, 8, 0.2],
  冰糖: [0, 3, 0.1],
  桂花: [0, 20, 0.5],
  陈皮: [1.0, 82, 1.0]
};

const UNIT_GRAMS = {
  鸡蛋: { 个: 50 },
  红枣: { 颗: 8 },
  桂圆: { 颗: 5 },
  板栗: { 颗: 8 },
  饺子皮: { 张: 8 },
  馄饨皮: { 张: 8 },
  蒜: { 瓣: 5 },
  姜片: { 片: 2 }
};

const INGREDIENT_CATEGORIES = ['谷物豆类', '肉禽蛋', '水产', '豆制品', '蔬菜', '水果', '奶制品', '干货药材', '调味料', '其他'];

const CATEGORY_KEYWORDS = [
  ['水产', ['鱼', '虾', '蛤蜊', '海带', '紫菜', '海参', '蟹', '贝']],
  ['豆制品', ['豆腐', '豆干', '豆浆', '腐竹', '豆皮', '千张']],
  ['奶制品', ['牛奶', '酸奶', '奶粉', '奶酪', '奶油']],
  ['肉禽蛋', ['鸡蛋', '鸡肉', '鸡胸', '鸡腿', '鸡爪', '乌鸡', '猪', '排骨', '牛肉', '牛腩', '牛里脊', '牛尾', '羊肉', '肉末', '瘦肉', '腰花']],
  ['谷物豆类', ['大米', '小米', '糙米', '黑米', '紫米', '藜麦', '燕麦', '面条', '馄饨皮', '饺子皮', '糯米粉', '糯米', '红豆', '黄豆', '黑豆', '鹰嘴豆', '豌豆', '粉丝', '面包', '淀粉']],
  ['水果', ['苹果', '雪梨', '橙子', '猕猴桃', '蓝莓', '香蕉', '木瓜', '樱桃']],
  ['干货药材', ['红枣', '桂圆', '枸杞', '核桃', '腰果', '芝麻', '花生', '银耳', '莲子', '黄花菜', '板栗', '杜仲', '百合', '茶树菇', '虫草花', '陈皮']],
  ['蔬菜', ['菜', '瓜', '萝卜', '山药', '莲藕', '南瓜', '番茄', '椒', '笋', '秋葵', '洋葱', '玉米', '豆', '菇', '菌', '木耳', '茼蒿', '菠菜', '茄子', '百合']],
  ['调味料', ['油', '盐', '糖', '醋', '生抽', '豉油', '姜', '蒜', '葱', '桂花']],
  ['其他', ['温水', '清水', '高汤', '鸡汤', '醪糟']]
];

function inferCategory(name) {
  const n = String(name || '');
  for (const [category, keywords] of CATEGORY_KEYWORDS) {
    if (keywords.some((k) => n.includes(k))) return category;
  }
  return '其他';
}

function gramsFor(name, amount, unit) {
  if (unit === 'g' || unit === 'ml') return Number(amount) || 0;
  const unitMap = UNIT_GRAMS[name];
  if (unitMap && unitMap[unit]) return Number(amount) * unitMap[unit];
  return Number(amount) * 10;
}

function computeNutrients(ingredients = []) {
  let fiber = 0;
  let calcium = 0;
  let iron = 0;
  for (const item of ingredients) {
    if (!Array.isArray(item)) continue;
    const [name, amount, unit] = item;
    if (name === '温水' || name === '清水') continue;
    const per = PER_100G[name];
    if (!per) continue;
    const grams = gramsFor(name, amount, unit);
    fiber += (grams * per[0]) / 100;
    calcium += (grams * per[1]) / 100;
    iron += (grams * per[2]) / 100;
  }
  return {
    fiber: Math.round(fiber * 10) / 10,
    calcium: Math.round(calcium),
    iron: Math.round(iron * 10) / 10
  };
}

function methodFor(name = '', course = '') {
  if (/蒸/.test(name)) return '蒸';
  if (/煎|饼/.test(name)) return '煎';
  if (/拌/.test(name)) return '拌';
  if (/炒/.test(name)) return '炒';
  if (/汤|羹|煲/.test(name)) return '炖煮';
  if (/粥|糊/.test(name)) return '煮';
  if (/茶/.test(name)) return '煮饮';
  if (/糕/.test(name)) return '蒸';
  if (/酸奶|果盘|水果/.test(name)) return '即食';
  if (course === 'soup') return '炖煮';
  if (course === 'staple') return '煮';
  return '炒';
}

function difficultyFor(time) {
  if (time <= 15) return '简单';
  if (time <= 40) return '适中';
  return '需要耐心';
}

const CAUTION_RULES = [
  { match: ['猪肝'], text: '猪肝维生素 A 含量高，每周 1-2 次即可，不宜过量。' },
  { match: ['海带', '紫菜'], text: '含碘较高，甲状腺功能异常者请遵医嘱。' },
  { match: ['花生', '核桃', '腰果', '黑芝麻', '南瓜子'], text: '坚果种子类需注意过敏，首次少量尝试。' },
  { match: ['牛奶', '酸奶'], text: '乳糖不耐受可换成无乳糖牛奶或温热豆浆。' },
  { match: ['虾仁', '鲜虾', '蛤蜊', '鲫鱼', '鲈鱼', '鳕鱼', '黑鱼', '三文鱼', '鲳鱼', '龙利鱼'], text: '水产务必彻底煮熟；海鲜过敏者请避开。' },
  { match: ['虾皮'], text: '虾皮含盐较高，少量提味即可；海鲜过敏者避开。' },
  { match: ['醪糟'], text: '含微量酒精，哺乳期建议不吃或充分煮沸。' },
  { match: ['干木耳', '干银耳'], text: '泡发时间不宜超过 2 小时，现泡现用。' },
  { match: ['猪蹄'], text: '脂肪含量较高，喝汤前撇去浮油。' },
  { match: ['羊肉'], text: '偏温补，体质偏热或容易上火时少吃。' },
  { match: ['红糖', '冰糖'], text: '血糖偏高或恶露较多时减少用量。' },
  { match: ['糯米粉', '糯米', '紫米', '糙米'], text: '糯米与粗粮不易消化，肠胃弱时少量食用。' },
  { match: ['黄豆', '黑豆', '鹰嘴豆', '腐竹', '豆腐皮'], text: '豆类容易胀气，初次食用先少量。' },
  { match: ['豇豆', '豆角'], text: '豆角类必须彻底炒熟，避免生豆角引起不适。' },
  { match: ['薏米', '赤小豆'], text: '偏利水渗湿，恶露量多或体质偏寒时少量食用。' },
  { match: ['金针菇', '茶树菇', '杏鲍菇', '虫草花'], text: '菌菇类需彻底煮熟，泡发或清洗干净。' },
  { match: ['百合'], text: '百合偏凉润，脾胃虚寒时少量食用。' },
  { match: ['藕粉'], text: '藕粉以淀粉为主，血糖偏高时注意份量。' },
  { match: ['杜仲'], text: '属于传统药膳，食用前请咨询医生。' },
  { match: ['即食燕麦', '燕麦'], text: '增加饮水量，膳食纤维才能更好发挥作用。' }
];

function cautionsFor(ingredients = []) {
  const names = ingredients.map((i) => (Array.isArray(i) ? i[0] : i.name));
  const out = [];
  for (const rule of CAUTION_RULES) {
    if (rule.match.some((m) => names.some((n) => String(n).includes(m)))) {
      if (!out.includes(rule.text)) out.push(rule.text);
    }
  }
  return out.slice(0, 3);
}

const SUBSTITUTES = {
  鲫鱼: '鲈鱼、鳕鱼或瘦肉片',
  鲈鱼: '鳕鱼、鲳鱼或龙利鱼',
  鳕鱼: '鲈鱼、龙利鱼',
  龙利鱼: '鳕鱼、鲈鱼',
  鲳鱼: '鲈鱼、鳕鱼',
  黑鱼: '鲈鱼、鳕鱼',
  三文鱼: '鳕鱼、龙利鱼',
  虾仁: '鸡肉丝、豆腐',
  蛤蜊: '虾仁、鸡肉',
  鸡肉: '瘦牛肉、虾仁或豆制品',
  鸡胸肉: '鸡腿肉、瘦牛肉',
  鸡腿: '鸡胸肉、瘦牛肉',
  乌鸡: '鸡肉、瘦牛肉',
  鸡爪: '猪蹄、鸡腿',
  猪排骨: '鸡腿、牛腩或猪瘦肉',
  猪肝: '瘦牛肉、鸭血等含铁食材',
  猪蹄: '鸡爪、牛尾（注意去油）',
  猪腰: '猪瘦肉、牛肉',
  猪肉末: '鸡肉末、牛肉末',
  牛肉末: '鸡肉末、猪瘦肉末',
  牛腩: '牛尾、猪排骨',
  牛尾: '牛腩、猪排骨',
  羊肉: '牛肉、鸡肉',
  鸡蛋: '鹌鹑蛋、豆腐',
  牛奶: '无乳糖牛奶、豆浆',
  酸奶: '无糖酸奶、温牛奶',
  豆腐: '豆干、鸡蛋或鸡肉',
  豆干: '豆腐、鸡胸肉',
  花生: '南瓜籽、葵花籽（注意过敏）',
  核桃: '腰果、黑芝麻',
  腰果: '核桃、南瓜籽',
  黑芝麻: '白芝麻、核桃',
  海带: '紫菜（甲功异常遵医嘱）',
  紫菜: '海带（甲功异常遵医嘱）',
  醪糟: '桂圆红枣汤（无酒精）',
  糯米粉: '大米粉（更易消化）',
  糙米: '大米、小米',
  藜麦: '小米、燕麦',
  燕麦: '小米、藜麦',
  即食燕麦: '小米粥、燕麦片',
  铁棍山药: '土豆、南瓜',
  鲜虾: '虾仁、鸡肉',
  牛里脊: '牛腩、猪瘦肉',
  全麦面包: '全麦馒头、软面包',
  鹰嘴豆: '红豆、黄豆',
  虫草花: '香菇、红枣',
  茶树菇: '香菇、平菇',
  金针菇: '白玉菇、平菇',
  百合: '莲子、银耳',
  藕粉: '山药粉、小米糊',
  黑豆: '黄豆、黑米',
  豆腐皮: '豆腐、豆干',
  腐竹: '豆干、豆腐',
  芝麻酱: '花生酱（注意过敏）',
  虾皮: '虾仁、紫菜',
  菜心: '小青菜、油菜',
  油麦菜: '生菜、小青菜',
  苋菜: '菠菜、小青菜',
  芥蓝: '西兰花、菜心',
  豇豆: '荷兰豆、四季豆',
  菜花: '西兰花、娃娃菜',
  紫甘蓝: '包菜、生菜',
  红薯: '紫薯、南瓜',
  糯米: '大米、小米',
  粉丝: '米粉、红薯粉'
};

function substitutesFor(ingredients = []) {
  const names = ingredients.map((i) => (Array.isArray(i) ? i[0] : i.name));
  const out = [];
  for (const name of names) {
    if (SUBSTITUTES[name]) out.push({ from: name, to: SUBSTITUTES[name] });
  }
  return out.slice(0, 4);
}

const COURSE_IMAGE = {
  staple: 'images/staple.jpg',
  main: 'images/main.jpg',
  veg: 'images/veg.jpg',
  soup: 'images/soup.jpg',
  snack: 'images/dessert.jpg'
};

const ANIMAL_TERMS = [
  '鸡肉', '鸡胸', '鸡腿', '鸡爪', '鸡丝', '乌鸡', '鸡汤',
  '猪肉', '猪排', '排骨', '猪肝', '猪蹄', '猪腰', '猪里脊', '五花肉', '肉末', '瘦肉',
  '牛肉', '牛腩', '牛里脊', '牛尾', '羊肉', '羊排',
  '鱼', '虾', '蟹', '蛤蜊', '贝', '海参', '鱿鱼',
  '鸡蛋', '鹌鹑蛋', '鸭肉', '高汤'
];

function isVegetarian(ingredients = []) {
  const names = ingredients.map((i) => (Array.isArray(i) ? i[0] : i.name));
  return !ANIMAL_TERMS.some((term) => names.some((name) => String(name).includes(term)));
}

function decorateRecipe(recipe) {
  const r = { ...recipe };
  const nutrients = r.nutrients || computeNutrients(r.ingredients);
  r.image = r.image || COURSE_IMAGE[r.course] || 'images/main.jpg';
  r.nutrients = nutrients;
  r.method = r.method || methodFor(r.name, r.course);
  r.difficulty = r.difficulty || difficultyFor(r.time);
  r.cautions = Array.isArray(r.cautions) ? r.cautions : cautionsFor(r.ingredients);
  r.substitutes = Array.isArray(r.substitutes) ? r.substitutes : substitutesFor(r.ingredients);
  r.vegetarian = typeof r.vegetarian === 'boolean' ? r.vegetarian : isVegetarian(r.ingredients);
  r.searchText =
    r.searchText || [r.name, ...(r.tags || []), ...(r.ingredients || []).map((i) => i[0]), r.method].join(' ');
  return r;
}

module.exports = {
  INGREDIENT_CATEGORIES,
  inferCategory,
  computeNutrients,
  methodFor,
  difficultyFor,
  cautionsFor,
  substitutesFor,
  isVegetarian,
  decorateRecipe
};

},
"data/recipes": function(module, exports, require) {
'use strict';

const DISH_IMAGES = require('dish-images-index.json');
const HOWTOCOOK = require('howtocook-recipes.json');

/**
 * 月子餐食谱库。
 * course: staple 主食 / main 主菜 / veg 蔬菜 / soup 汤羹 / snack 加餐
 * slots: 适合的餐次；stages: 适合的产后阶段（1: 第1周 ... 4: 第5周起）
 * 营养数据为每份估算值，仅供搭配参考。
 */

const ALL = [1, 2, 3, 4];
const S2 = [2, 3, 4];
const S3 = [3, 4];

const RAW = [
  // ================= 主食 =================
  {
    id: 's01', name: '小米南瓜粥', course: 'staple', slots: ['breakfast'], stages: ALL,
    tags: ['养胃', '补气', '易消化'], kcal: 215, protein: 6, carbs: 44, fat: 2, time: 30,
    ingredients: [['小米', 40, 'g', '谷物豆类'], ['南瓜', 80, 'g', '蔬菜'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['小米淘洗后浸泡 10 分钟，南瓜去皮切成小块。', '锅中加 600ml 清水烧开，下小米转小火煮 20 分钟。', '加入南瓜继续煮 10 分钟至软糯，出锅前撒入枸杞。'],
    tips: '南瓜自带甜味，无需额外加糖；产后第一周可煮得更稀软一些。'
  },
  {
    id: 's02', name: '红枣小米粥', course: 'staple', slots: ['breakfast'], stages: ALL,
    tags: ['补血', '养胃', '温和'], kcal: 230, protein: 6, carbs: 48, fat: 2, time: 30,
    ingredients: [['小米', 40, 'g', '谷物豆类'], ['红枣', 4, '颗', '干货药材'], ['桂圆', 2, '颗', '干货药材']],
    steps: ['红枣去核切小块，桂圆去壳备用。', '小米淘洗后与红枣一起下锅，加 600ml 清水。', '大火煮开转小火 25 分钟，加入桂圆再煮 5 分钟即可。'],
    tips: '恶露量较多时先不加桂圆，避免活血过度。'
  },
  {
    id: 's03', name: '山药枸杞粥', course: 'staple', slots: ['breakfast'], stages: ALL,
    tags: ['健脾', '温和', '易消化'], kcal: 220, protein: 5, carbs: 46, fat: 1.5, time: 30,
    ingredients: [['大米', 30, 'g', '谷物豆类'], ['铁棍山药', 80, 'g', '蔬菜'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['大米洗净，山药去皮切小丁（可戴手套防痒）。', '大米加水 600ml 煮开，转小火煮 15 分钟。', '加入山药丁再煮 10 分钟至软烂，撒枸杞焖 2 分钟。'],
    tips: '山药选铁棍山药，口感绵密；切好后泡清水防氧化。'
  },
  {
    id: 's04', name: '燕麦牛奶粥', course: 'staple', slots: ['breakfast'], stages: S2,
    tags: ['补钙', '通便', '有饱腹感'], kcal: 280, protein: 11, carbs: 40, fat: 8, time: 10,
    ingredients: [['即食燕麦', 40, 'g', '谷物豆类'], ['牛奶', 250, 'ml', '奶制品'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['燕麦片倒入锅中，加入牛奶小火加热。', '边加热边搅拌，煮至浓稠冒小泡即可关火。', '撒上枸杞，稍稍放温后食用。'],
    tips: '牛奶不要煮沸，避免营养流失；乳糖不耐受可换成无乳糖牛奶。'
  },
  {
    id: 's05', name: '紫薯小米粥', course: 'staple', slots: ['breakfast'], stages: S2,
    tags: ['通便', '抗氧化', '香甜'], kcal: 225, protein: 6, carbs: 47, fat: 2, time: 30,
    ingredients: [['小米', 40, 'g', '谷物豆类'], ['紫薯', 80, 'g', '蔬菜']],
    steps: ['紫薯去皮切小块，小米淘洗干净。', '小米加水 600ml 煮开，转小火煮 15 分钟。', '加入紫薯块再煮 10 分钟，搅拌至粥色均匀。'],
    tips: '紫薯容易产气，肠胃敏感时减少用量。'
  },
  {
    id: 's06', name: '青菜鸡丝面', course: 'staple', slots: ['breakfast'], stages: ALL,
    tags: ['易消化', '补蛋白', '清爽'], kcal: 360, protein: 18, carbs: 52, fat: 8, time: 20,
    ingredients: [['细面条', 80, 'g', '谷物豆类'], ['鸡肉', 50, 'g', '肉禽蛋'], ['小青菜', 60, 'g', '蔬菜'], ['姜片', 2, '片', '调味料']],
    steps: ['鸡肉冷水下锅，加姜片煮熟后撕成细丝。', '另起锅烧水，下面条煮至软烂。', '放入小青菜烫熟，连汤盛出，铺上鸡丝即可。'],
    tips: '面条煮得比平时软一些，减少肠胃负担。'
  },
  {
    id: 's07', name: '鲜肉小馄饨', course: 'staple', slots: ['breakfast'], stages: S2,
    tags: ['补蛋白', '暖胃', '有食欲'], kcal: 340, protein: 16, carbs: 38, fat: 13, time: 25,
    ingredients: [['馄饨皮', 10, '张', '谷物豆类'], ['猪肉末', 80, 'g', '肉禽蛋'], ['小青菜', 50, 'g', '蔬菜'], ['姜末', 3, 'g', '调味料']],
    steps: ['猪肉末加姜末、少许盐和清水，顺一个方向搅拌上劲。', '取馄饨皮包入肉馅，捏紧收口。', '水开后下馄饨，浮起后加半碗冷水，再次沸腾后放入青菜煮 1 分钟。'],
    tips: '一次可多包一些冷冻保存，早餐现煮更省时。'
  },
  {
    id: 's08', name: '红豆花生粥', course: 'staple', slots: ['breakfast'], stages: S2,
    tags: ['补血', '利水', '软糯'], kcal: 320, protein: 10, carbs: 54, fat: 7, time: 50,
    ingredients: [['大米', 30, 'g', '谷物豆类'], ['红豆', 30, 'g', '谷物豆类'], ['花生', 20, 'g', '干货药材'], ['红枣', 3, '颗', '干货药材']],
    steps: ['红豆、花生提前浸泡 4 小时。', '所有食材加 700ml 清水，大火煮开转小火 40 分钟。', '煮至红豆开花、粥体浓稠即可。'],
    tips: '花生红衣有助补血，建议一并食用。'
  },
  {
    id: 's09', name: '杂粮饭', course: 'staple', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['膳食纤维', '粗细搭配', '控糖'], kcal: 330, protein: 8, carbs: 68, fat: 2.5, time: 40,
    ingredients: [['大米', 60, 'g', '谷物豆类'], ['糙米', 20, 'g', '谷物豆类'], ['小米', 20, 'g', '谷物豆类']],
    steps: ['糙米提前浸泡 2 小时。', '三种米混合淘洗，加水至没过米面约 1.2 厘米。', '电饭煲煮熟后焖 10 分钟再盛出。'],
    tips: '粗粮比例约三分之一即可，过多容易胀气。'
  },
  {
    id: 's10', name: '软米饭', course: 'staple', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['易消化', '温和'], kcal: 280, protein: 6, carbs: 62, fat: 0.8, time: 30,
    ingredients: [['大米', 80, 'g', '谷物豆类']],
    steps: ['大米淘洗两遍。', '加水量比平时略多，煮至偏软。', '焖 5 分钟后盛出即可。'],
    tips: '产后初期肠胃较弱，软米饭比硬饭更友好。'
  },
  {
    id: 's11', name: '紫薯糙米饭', course: 'staple', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['通便', '花青素', '有饱腹感'], kcal: 335, protein: 8, carbs: 70, fat: 2.5, time: 40,
    ingredients: [['大米', 60, 'g', '谷物豆类'], ['糙米', 30, 'g', '谷物豆类'], ['紫薯', 60, 'g', '蔬菜']],
    steps: ['糙米提前浸泡 2 小时，紫薯去皮切丁。', '与大米混合放入电饭煲，加适量水。', '煮好后焖 10 分钟，拌匀即可。'],
    tips: '紫薯丁不要切太小，避免煮化影响口感。'
  },
  {
    id: 's12', name: '鸡汤细面', course: 'staple', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补蛋白', '暖身', '易消化'], kcal: 340, protein: 20, carbs: 55, fat: 9, time: 25,
    ingredients: [['细面条', 80, 'g', '谷物豆类'], ['鸡汤', 300, 'ml', '其他'], ['鸡肉', 40, 'g', '肉禽蛋'], ['小青菜', 50, 'g', '蔬菜']],
    steps: ['鸡汤烧开，面条下锅煮至软烂。', '加入撕好的鸡肉和小青菜。', '再煮 1 分钟，连汤盛出。'],
    tips: '用撇过油的鸡汤更清爽，减少油腻感。'
  },
  {
    id: 's13', name: '藜麦饭', course: 'staple', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['优质蛋白', '控糖', '轻盈'], kcal: 340, protein: 11, carbs: 64, fat: 4, time: 35,
    ingredients: [['大米', 60, 'g', '谷物豆类'], ['藜麦', 30, 'g', '谷物豆类']],
    steps: ['藜麦淘洗至水变清澈，去除表面皂苷。', '与大米混合，加水入电饭煲。', '煮熟后焖 10 分钟，用饭勺翻松。'],
    tips: '藜麦口感有颗粒感，先从三分之一比例开始适应。'
  },
  {
    id: 's14', name: '山药小米饭', course: 'staple', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['健脾', '温和', '有饱腹感'], kcal: 310, protein: 8, carbs: 62, fat: 2, time: 35,
    ingredients: [['大米', 60, 'g', '谷物豆类'], ['小米', 25, 'g', '谷物豆类'], ['铁棍山药', 80, 'g', '蔬菜']],
    steps: ['山药去皮切小丁，大米小米混合淘洗。', '全部放入电饭煲，加适量水。', '煮熟后焖 10 分钟，轻轻拌匀。'],
    tips: '山药本身黏滑，煮饭时水量比平时略少一点。'
  },

  {
    id: 's15', name: '黑米红枣粥', course: 'staple', slots: ['breakfast'], stages: S2,
    tags: ['补血', '养胃', '乌发'], kcal: 240, protein: 6, carbs: 50, fat: 2, time: 40,
    ingredients: [['黑米', 30, 'g', '谷物豆类'], ['大米', 20, 'g', '谷物豆类'], ['红枣', 4, '颗', '干货药材']],
    steps: ['黑米提前浸泡 2 小时。', '黑米、大米加 600ml 清水煮开。', '转小火煮 30 分钟，加入红枣再煮 10 分钟。'],
    tips: '黑米外皮较硬，泡够时间口感才软糯。'
  },
  {
    id: 's16', name: '菠菜猪肝粥', course: 'staple', slots: ['breakfast'], stages: [1, 2],
    tags: ['补铁', '补血', '易消化'], kcal: 260, protein: 14, carbs: 40, fat: 6, time: 40,
    ingredients: [['大米', 40, 'g', '谷物豆类'], ['猪肝', 40, 'g', '肉禽蛋'], ['菠菜', 60, 'g', '蔬菜'], ['姜丝', 3, 'g', '调味料']],
    steps: ['大米加水煮成软粥。', '猪肝切薄片浸泡去血水，焯水后切碎。', '粥里加入猪肝和姜丝煮 3 分钟，放菠菜碎再煮 1 分钟。'],
    tips: '猪肝每周吃 1-2 次即可，不要过量。'
  },
  {
    id: 's17', name: '虾仁蔬菜面', course: 'staple', slots: ['breakfast'], stages: [1, 2, 3],
    tags: ['高蛋白', '补钙', '易消化'], kcal: 350, protein: 20, carbs: 50, fat: 8, time: 20,
    ingredients: [['细面条', 70, 'g', '谷物豆类'], ['虾仁', 50, 'g', '水产'], ['小青菜', 60, 'g', '蔬菜'], ['姜片', 2, '片', '调味料']],
    steps: ['虾仁去虾线，用姜片腌 5 分钟。', '水开下面条煮软，加入虾仁。', '虾仁变色后放小青菜，煮 1 分钟连汤盛出。'],
    tips: '面条煮软一点，搭配虾仁鲜甜开胃。'
  },
  {
    id: 's18', name: '南瓜糙米饭', course: 'staple', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['膳食纤维', '控糖', '香甜'], kcal: 300, protein: 7, carbs: 64, fat: 2, time: 40,
    ingredients: [['大米', 50, 'g', '谷物豆类'], ['糙米', 30, 'g', '谷物豆类'], ['南瓜', 80, 'g', '蔬菜']],
    steps: ['糙米提前浸泡 2 小时，南瓜切丁。', '与大米混合放入电饭煲，加适量水。', '煮熟后焖 10 分钟，轻轻拌匀。'],
    tips: '南瓜会出水，煮饭时比平时少放一点水。'
  },
  {
    id: 's19', name: '鸡肉香菇蒸饺', course: 'staple', slots: ['breakfast'], stages: S2,
    tags: ['高蛋白', '鲜香', '手作'], kcal: 330, protein: 18, carbs: 40, fat: 11, time: 35,
    ingredients: [['饺子皮', 8, '张', '谷物豆类'], ['鸡肉', 80, 'g', '肉禽蛋'], ['香菇', 40, 'g', '蔬菜'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['鸡肉和香菇切碎，加葱花和少许盐拌匀。', '取饺子皮包入馅料，捏紧收口。', '水开后蒸 12 分钟至熟透。'],
    tips: '一次多包一些冷冻，早餐随吃随蒸。'
  },
  {
    id: 's20', name: '红豆紫米饭', course: 'staple', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补血', '花青素', '有饱腹感'], kcal: 330, protein: 9, carbs: 68, fat: 2.5, time: 50,
    ingredients: [['大米', 50, 'g', '谷物豆类'], ['紫米', 30, 'g', '谷物豆类'], ['红豆', 20, 'g', '谷物豆类']],
    steps: ['红豆、紫米提前浸泡 3 小时。', '与大米混合，加水入电饭煲。', '煮熟后焖 10 分钟，口感更软糯。'],
    tips: '紫米和红豆都偏硬，泡透再煮更好消化。'
  },

  // ================= 主菜 =================
  {
    id: 'm01', name: '水煮蛋', course: 'main', slots: ['breakfast', 'lunch'], stages: ALL,
    tags: ['优质蛋白', '简单', '营养'], kcal: 145, protein: 13, carbs: 1, fat: 10, time: 10, proteinType: 'egg',
    ingredients: [['鸡蛋', 2, '个', '肉禽蛋']],
    steps: ['鸡蛋冷水下锅，水开后再煮 7 分钟。', '捞出过凉水，剥壳即可。'],
    tips: '每天 1-2 个鸡蛋即可，搭配其他蛋白质来源更均衡。'
  },
  {
    id: 'm02', name: '蒸蛋羹', course: 'main', slots: ['breakfast', 'lunch'], stages: ALL,
    tags: ['嫩滑', '易消化', '高蛋白'], kcal: 160, protein: 13, carbs: 3, fat: 11, time: 15, proteinType: 'egg',
    ingredients: [['鸡蛋', 2, '个', '肉禽蛋'], ['温水', 150, 'ml', '其他'], ['香油', 2, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['鸡蛋打散，加入约 1.5 倍温水搅匀，过筛去浮沫。', '盖上盘子或保鲜膜，水开后中小火蒸 10 分钟。', '出锅淋少许香油，撒葱花。'],
    tips: '加温水蒸出的蛋羹更嫩；盖住容器可避免表面蜂窝。'
  },
  {
    id: 'm03', name: '虾仁蒸蛋', course: 'main', slots: ['breakfast', 'lunch'], stages: [1, 2, 3],
    tags: ['补钙', '高蛋白', '鲜嫩'], kcal: 190, protein: 21, carbs: 3, fat: 11, time: 18, proteinType: 'shrimp',
    ingredients: [['鸡蛋', 2, '个', '肉禽蛋'], ['虾仁', 50, 'g', '水产'], ['温水', 120, 'ml', '其他']],
    steps: ['虾仁去虾线，用姜片腌 5 分钟。', '鸡蛋加温水打散过筛，倒入碗中蒸 8 分钟。', '摆上虾仁再蒸 4 分钟，焖 2 分钟出锅。'],
    tips: '虾仁变红卷曲即熟，久蒸口感变老。'
  },
  {
    id: 'm04', name: '番茄炒蛋', course: 'main', slots: ['breakfast', 'lunch'], stages: ALL,
    tags: ['开胃', '优质蛋白', '家常'], kcal: 210, protein: 14, carbs: 8, fat: 14, time: 15, proteinType: 'egg',
    ingredients: [['鸡蛋', 2, '个', '肉禽蛋'], ['番茄', 150, 'g', '蔬菜'], ['食用油', 6, 'g', '调味料']],
    steps: ['鸡蛋打散，番茄切小块。', '热锅少油炒散鸡蛋盛出。', '下番茄炒出汁水，倒回鸡蛋翻炒均匀，少许盐调味。'],
    tips: '番茄炒软出汁更开胃，少油少盐更适合月子期。'
  },
  {
    id: 'm05', name: '菠菜炒蛋', course: 'main', slots: ['breakfast', 'lunch', 'dinner'], stages: ALL,
    tags: ['补铁', '纤维', '清淡'], kcal: 180, protein: 15, carbs: 5, fat: 12, time: 12, proteinType: 'egg',
    ingredients: [['鸡蛋', 2, '个', '肉禽蛋'], ['菠菜', 100, 'g', '蔬菜'], ['食用油', 5, 'g', '调味料']],
    steps: ['菠菜焯水 30 秒去除草酸，切段。', '鸡蛋炒散盛出。', '下菠菜翻炒，倒回鸡蛋，少许盐调味。'],
    tips: '菠菜先焯水，既去涩味也更利于钙吸收。'
  },
  {
    id: 'm06', name: '清蒸鲈鱼', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['优质蛋白', '伤口愈合', '低脂'], kcal: 230, protein: 28, carbs: 2, fat: 12, time: 20, proteinType: 'fish',
    ingredients: [['鲈鱼', 180, 'g', '水产'], ['姜丝', 8, 'g', '调味料'], ['小葱', 10, 'g', '蔬菜'], ['蒸鱼豉油', 5, 'ml', '调味料']],
    steps: ['鲈鱼洗净，两面划刀，铺上姜丝。', '水开后上锅大火蒸 8-10 分钟。', '倒掉盘中汤汁，铺葱丝，淋蒸鱼豉油和少量热油。'],
    tips: '蒸的时间按鱼的大小调整，鱼肉刚离骨最嫩。'
  },
  {
    id: 'm07', name: '清蒸鳕鱼', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['DHA', '低脂', '易消化'], kcal: 190, protein: 24, carbs: 1, fat: 9, time: 18, proteinType: 'fish',
    ingredients: [['鳕鱼', 150, 'g', '水产'], ['姜片', 3, '片', '调味料'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['鳕鱼解冻后吸干水分，铺姜片。', '水开后蒸 8 分钟。', '撒枸杞再焖 1 分钟，淋少许豉油即可。'],
    tips: '鳕鱼刺少肉嫩，适合产后补充优质蛋白。'
  },
  {
    id: 'm08', name: '香菇滑鸡', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补蛋白', '鲜香', '增强体力'], kcal: 280, protein: 27, carbs: 8, fat: 15, time: 25, proteinType: 'chicken',
    ingredients: [['鸡肉', 150, 'g', '肉禽蛋'], ['香菇', 60, 'g', '蔬菜'], ['姜片', 3, '片', '调味料'], ['淀粉', 5, 'g', '调味料']],
    steps: ['鸡肉切块，加姜片、少许盐和淀粉抓匀腌制 10 分钟。', '香菇切片铺在盘底，放上鸡块。', '水开后蒸 15 分钟至鸡肉熟透。'],
    tips: '用淀粉抓腌能锁住肉汁，口感更滑嫩。'
  },
  {
    id: 'm09', name: '山药炖排骨', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补钙', '健脾', '温和'], kcal: 330, protein: 24, carbs: 12, fat: 19, time: 60, proteinType: 'pork',
    ingredients: [['猪排骨', 150, 'g', '肉禽蛋'], ['铁棍山药', 100, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['排骨冷水下锅焯水，撇去浮沫后洗净。', '排骨加姜片和清水，小火炖 40 分钟。', '加入山药段再炖 15 分钟，少许盐调味。'],
    tips: '排骨汤记得撇油，喝汤也要吃肉。'
  },
  {
    id: 'm10', name: '菠菜猪肝', course: 'main', slots: ['lunch', 'dinner'], stages: [1, 2],
    tags: ['补铁', '补血', '明目'], kcal: 220, protein: 20, carbs: 8, fat: 11, time: 20, proteinType: 'pork',
    ingredients: [['猪肝', 80, 'g', '肉禽蛋'], ['菠菜', 120, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['猪肝切薄片，清水浸泡 30 分钟去血水。', '猪肝焯水至变色捞出。', '菠菜焯水后与猪肝同炒，加少许盐调味。'],
    tips: '猪肝维生素 A 含量高，每周吃 1-2 次即可，不宜过量。'
  },
  {
    id: 'm11', name: '肉末豆腐', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补钙', '优质蛋白', '下饭'], kcal: 260, protein: 20, carbs: 10, fat: 15, time: 20, proteinType: 'pork',
    ingredients: [['豆腐', 200, 'g', '豆制品'], ['猪肉末', 60, 'g', '肉禽蛋'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['豆腐切小块，用淡盐水浸泡 5 分钟。', '热锅少油炒香肉末，加少许生抽。', '放入豆腐和小半碗水，小火焖 5 分钟，勾薄芡撒葱花。'],
    tips: '豆腐先泡盐水不易碎，口感也更紧实。'
  },
  {
    id: 'm12', name: '虾仁滑蛋', course: 'main', slots: ['lunch', 'dinner'], stages: [2, 3, 4],
    tags: ['高蛋白', '补钙', '嫩滑'], kcal: 240, protein: 24, carbs: 3, fat: 14, time: 15, proteinType: 'shrimp',
    ingredients: [['虾仁', 80, 'g', '水产'], ['鸡蛋', 2, '个', '肉禽蛋'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['虾仁去虾线，加少许淀粉抓匀。', '鸡蛋打散，加少许温水。', '热锅少油炒虾仁至变色，倒入蛋液快速推炒至凝固，撒葱花。'],
    tips: '全程中小火，蛋液刚凝固就关火，口感最嫩。'
  },
  {
    id: 'm13', name: '麻油鸡', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['温补', '催乳', '暖身'], kcal: 340, protein: 32, carbs: 5, fat: 25, time: 35, proteinType: 'chicken',
    ingredients: [['鸡肉', 200, 'g', '肉禽蛋'], ['老姜', 20, 'g', '调味料'], ['黑麻油', 10, 'g', '调味料']],
    steps: ['老姜切片，用黑麻油小火煸出香味。', '放入鸡块翻炒至表面变色。', '加温水没过食材，小火焖煮 20 分钟，少许盐调味。'],
    tips: '麻油用量不宜过多；剖腹产伤口未愈合时减少姜的用量。'
  },
  {
    id: 'm14', name: '番茄牛腩', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补铁', '补蛋白', '开胃'], kcal: 330, protein: 26, carbs: 14, fat: 21, time: 80, proteinType: 'beef',
    ingredients: [['牛腩', 180, 'g', '肉禽蛋'], ['番茄', 200, 'g', '蔬菜'], ['洋葱', 50, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['牛腩切块，冷水下锅焯水去浮沫。', '少油炒香洋葱和番茄，加入牛腩翻炒。', '加开水没过食材，小火炖 60 分钟至软烂。'],
    tips: '番茄的酸味能促进食欲，炖得软烂更好消化。'
  },
  {
    id: 'm15', name: '杜仲腰花', course: 'main', slots: ['lunch', 'dinner'], stages: [2, 3],
    tags: ['强腰肾', '药膳', '补铁'], kcal: 250, protein: 22, carbs: 6, fat: 15, time: 30, proteinType: 'pork',
    ingredients: [['猪腰', 150, 'g', '肉禽蛋'], ['杜仲', 5, 'g', '干货药材'], ['姜丝', 8, 'g', '调味料']],
    steps: ['猪腰去筋膜，切花刀后用清水反复冲洗。', '杜仲煮水 15 分钟，取汁备用。', '热锅少油下姜丝和腰花快炒，烹入杜仲汁，炒熟即可。'],
    tips: '属于传统药膳，食用前请咨询医生，按个人体质调整。'
  },
  {
    id: 'm16', name: '板栗烧鸡', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['温补', '补气', '香甜'], kcal: 340, protein: 28, carbs: 28, fat: 18, time: 45, proteinType: 'chicken',
    ingredients: [['鸡肉', 180, 'g', '肉禽蛋'], ['板栗', 80, 'g', '干货药材'], ['姜片', 3, '片', '调味料']],
    steps: ['鸡肉切块焯水，板栗去壳。', '少油炒香姜片，下鸡块翻炒。', '加板栗和适量热水，小火焖 25 分钟收汁。'],
    tips: '板栗淀粉含量高，可相应减少主食量。'
  },
  {
    id: 'm17', name: '清炖羊肉萝卜', course: 'main', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['温补', '驱寒', '补蛋白'], kcal: 320, protein: 26, carbs: 10, fat: 22, time: 70, proteinType: 'mutton',
    ingredients: [['羊肉', 180, 'g', '肉禽蛋'], ['白萝卜', 150, 'g', '蔬菜'], ['姜片', 4, '片', '调味料']],
    steps: ['羊肉切块冷水下锅焯水去腥。', '加姜片和清水，小火炖 45 分钟。', '放入白萝卜块再炖 15 分钟，少许盐调味。'],
    tips: '体质偏热、容易上火时少吃羊肉。'
  },
  {
    id: 'm18', name: '黄花菜蒸鸡', course: 'main', slots: ['lunch', 'dinner'], stages: [2, 3],
    tags: ['催乳', '安神', '补蛋白'], kcal: 320, protein: 30, carbs: 10, fat: 17, time: 35, proteinType: 'chicken',
    ingredients: [['鸡肉', 180, 'g', '肉禽蛋'], ['干黄花菜', 20, 'g', '干货药材'], ['红枣', 3, '颗', '干货药材'], ['姜丝', 5, 'g', '调味料']],
    steps: ['黄花菜温水泡发 30 分钟，反复清洗后挤干水分。', '鸡肉切块，与黄花菜、红枣、姜丝拌匀。', '水开后蒸 20 分钟至熟透。'],
    tips: '黄花菜要泡透洗净，避免残留杂质。'
  },
  {
    id: 'm19', name: '莲藕蒸肉饼', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补铁', '润燥', '软嫩'], kcal: 300, protein: 20, carbs: 15, fat: 18, time: 30, proteinType: 'pork',
    ingredients: [['猪肉末', 120, 'g', '肉禽蛋'], ['莲藕', 80, 'g', '蔬菜'], ['淀粉', 5, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['莲藕去皮切碎，与猪肉末、淀粉、少许盐拌匀。', '平铺在盘中压成饼状。', '水开后蒸 15 分钟，撒葱花出锅。'],
    tips: '莲藕自带清甜，肉饼不加过多调料也很好吃。'
  },
  {
    id: 'm20', name: '红烧牛肉土豆', course: 'main', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['补铁', '恢复元气', '下饭'], kcal: 350, protein: 26, carbs: 26, fat: 20, time: 90, proteinType: 'beef',
    ingredients: [['牛腩', 180, 'g', '肉禽蛋'], ['土豆', 120, 'g', '蔬菜'], ['胡萝卜', 50, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['牛腩焯水切块，土豆胡萝卜切块。', '少油炒香姜片和牛腩，加少许生抽。', '加热水炖 60 分钟，放土豆胡萝卜再炖 20 分钟收汁。'],
    tips: '产后第三周开始适度进补，注意少盐少油。'
  },
  {
    id: 'm21', name: '三文鱼炒时蔬', course: 'main', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['DHA', '高蛋白', '低脂'], kcal: 320, protein: 24, carbs: 9, fat: 20, time: 20, proteinType: 'fish',
    ingredients: [['三文鱼', 150, 'g', '水产'], ['西兰花', 100, 'g', '蔬菜'], ['彩椒', 50, 'g', '蔬菜']],
    steps: ['三文鱼切块，用厨房纸吸干水分。', '西兰花焯水 1 分钟。', '少油煎香三文鱼，加入蔬菜翻炒，少许盐调味。'],
    tips: '三文鱼富含 Omega-3，有助于乳汁营养，每周 1-2 次即可。'
  },
  {
    id: 'm22', name: '香煎鸡胸配西兰花', course: 'main', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['低脂', '高蛋白', '塑形'], kcal: 260, protein: 31, carbs: 8, fat: 11, time: 20, proteinType: 'chicken',
    ingredients: [['鸡胸肉', 150, 'g', '肉禽蛋'], ['西兰花', 120, 'g', '蔬菜'], ['橄榄油', 3, 'g', '调味料']],
    steps: ['鸡胸肉拍松，用少许盐腌 10 分钟。', '平底锅刷薄油，中小火煎至两面金黄熟透。', '西兰花焯水摆盘，搭配食用。'],
    tips: '鸡胸肉煎好后静置 2 分钟再切，肉汁不流失。'
  },

  {
    id: 'm23', name: '香菇烧豆腐', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['植物蛋白', '补钙', '下饭'], kcal: 240, protein: 16, carbs: 14, fat: 14, time: 20, proteinType: 'soy',
    ingredients: [['豆腐', 220, 'g', '豆制品'], ['香菇', 60, 'g', '蔬菜'], ['姜片', 2, '片', '调味料'], ['生抽', 5, 'ml', '调味料']],
    steps: ['豆腐切块，用淡盐水浸泡 5 分钟。', '少油炒香姜片和香菇。', '放入豆腐和小半碗水，小火焖 8 分钟，淋少许生抽调味。'],
    tips: '植物蛋白搭配香菇，鲜味足也更清淡。'
  },
  {
    id: 'm24', name: '番茄炖豆腐', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['植物蛋白', '开胃', '低脂'], kcal: 210, protein: 14, carbs: 13, fat: 11, time: 20, proteinType: 'soy',
    ingredients: [['豆腐', 200, 'g', '豆制品'], ['番茄', 150, 'g', '蔬菜'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['番茄切块炒软出汁。', '加入豆腐块和小半碗清水。', '小火焖 6 分钟，少许盐调味，撒葱花。'],
    tips: '番茄的酸甜让豆腐更入味，也适合胃口不佳时。'
  },
  {
    id: 'm25', name: '彩椒炒豆干', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['植物蛋白', '爽脆', '补钙'], kcal: 230, protein: 18, carbs: 10, fat: 13, time: 15, proteinType: 'soy',
    ingredients: [['豆干', 150, 'g', '豆制品'], ['彩椒', 80, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料']],
    steps: ['豆干切条，彩椒切丝。', '少油爆香蒜末，下豆干翻炒 2 分钟。', '加入彩椒大火快炒，少许盐调味。'],
    tips: '豆干蛋白质密度高，是清淡饮食里的好搭档。'
  },
  {
    id: 'm26', name: '腰果西芹', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['植物蛋白', '膳食纤维', '清爽'], kcal: 240, protein: 8, carbs: 12, fat: 18, time: 12, proteinType: 'nuts',
    ingredients: [['西芹', 150, 'g', '蔬菜'], ['腰果', 20, 'g', '干货药材'], ['蒜', 10, 'g', '调味料']],
    steps: ['西芹撕去老筋，切斜段后焯水 30 秒。', '小火把腰果炒香备用。', '少油爆香蒜末，下西芹快炒，最后拌入腰果。'],
    tips: '坚果过敏者请避开；腰果最后放才够酥脆。'
  },
  {
    id: 'm27', name: '素炒三菇', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['鲜香', '低脂', '增强免疫'], kcal: 130, protein: 7, carbs: 12, fat: 6, time: 15, proteinType: 'veg',
    ingredients: [['香菇', 40, 'g', '蔬菜'], ['白玉菇', 60, 'g', '蔬菜'], ['平菇', 60, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料']],
    steps: ['三种菌菇洗净，香菇切片。', '菌菇焯水 1 分钟捞出。', '少油爆香蒜末，下菌菇大火翻炒 2 分钟，少许盐调味。'],
    tips: '菌菇自带鲜味，少盐也很好吃。'
  },
  {
    id: 'm31', name: '清炒山药木耳', course: 'main', slots: ['breakfast', 'lunch', 'dinner'], stages: ALL,
    tags: ['健脾', '爽脆', '低脂'], kcal: 180, protein: 5, carbs: 30, fat: 5, time: 15, proteinType: 'veg',
    ingredients: [['铁棍山药', 150, 'g', '蔬菜'], ['干木耳', 5, 'g', '干货药材'], ['彩椒', 40, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料']],
    steps: ['木耳提前泡发撕小朵，山药去皮切片，彩椒切块。', '山药和木耳分别焯水 1 分钟。', '少油爆香蒜末，下所有食材大火快炒，少许盐调味。'],
    tips: '口感清爽脆嫩，早餐或晚餐搭配粥类都合适。'
  },
  {
    id: 'm28', name: '香煎山药饼', course: 'main', slots: ['breakfast', 'lunch'], stages: ALL,
    tags: ['健脾', '温和', '手作'], kcal: 200, protein: 5, carbs: 40, fat: 2, time: 25, proteinType: 'veg',
    ingredients: [['铁棍山药', 160, 'g', '蔬菜'], ['糯米粉', 15, 'g', '谷物豆类'], ['食用油', 3, 'g', '调味料']],
    steps: ['山药蒸熟压成泥，加入糯米粉揉匀。', '分成小团压成小饼。', '平底锅刷薄油，小火煎至两面微黄。'],
    tips: '素食或不爱吃肉时，可以用它作为早餐主菜。'
  },
  {
    id: 'm29', name: '素烧豆腐青菜', course: 'main', slots: ['breakfast', 'lunch', 'dinner'], stages: ALL,
    tags: ['植物蛋白', '清淡', '易消化'], kcal: 190, protein: 14, carbs: 8, fat: 12, time: 15, proteinType: 'soy',
    ingredients: [['豆腐', 180, 'g', '豆制品'], ['小青菜', 80, 'g', '蔬菜'], ['生抽', 5, 'ml', '调味料']],
    steps: ['豆腐切块，小青菜洗净。', '少油把豆腐两面煎至微黄。', '加小半碗水和少许生抽焖 3 分钟，放入青菜煮软。'],
    tips: '早餐搭配粥类，就是一份温暖的素餐。'
  },
  {
    id: 'm30', name: '鸡丝拌菠菜', course: 'main', slots: ['breakfast', 'lunch'], stages: ALL,
    tags: ['高蛋白', '补铁', '清爽'], kcal: 180, protein: 20, carbs: 6, fat: 8, time: 20, proteinType: 'chicken',
    ingredients: [['鸡肉', 80, 'g', '肉禽蛋'], ['菠菜', 120, 'g', '蔬菜'], ['姜片', 2, '片', '调味料'], ['香油', 2, 'g', '调味料']],
    steps: ['鸡肉加姜片煮熟，放凉后撕成细丝。', '菠菜焯水 30 秒，挤干水分切段。', '鸡丝和菠菜拌匀，淋少许香油和盐。'],
    tips: '不吃鸡蛋时，这是一道温和的早餐蛋白质选择。'
  },

  {
    id: 'm32', name: '芦笋炒虾仁', course: 'main', slots: ['lunch', 'dinner'], stages: [2, 3, 4],
    tags: ['高蛋白', '补钙', '清爽'], kcal: 220, protein: 22, carbs: 8, fat: 11, time: 15, proteinType: 'shrimp',
    ingredients: [['虾仁', 100, 'g', '水产'], ['芦笋', 120, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料']],
    steps: ['虾仁去虾线，芦笋切段焯水 1 分钟。', '热锅少油炒虾仁至变色。', '加入芦笋和蒜末快炒，少许盐调味。'],
    tips: '虾仁和芦笋都易熟，大火快炒口感最好。'
  },
  {
    id: 'm33', name: '番茄龙利鱼', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['低脂', '优质蛋白', '开胃'], kcal: 210, protein: 24, carbs: 9, fat: 8, time: 20, proteinType: 'fish',
    ingredients: [['龙利鱼', 150, 'g', '水产'], ['番茄', 150, 'g', '蔬菜'], ['姜片', 2, '片', '调味料']],
    steps: ['龙利鱼解冻切块，用姜片腌 5 分钟。', '番茄切块炒软出汁。', '加小半碗水煮开，放入鱼块煮 5 分钟，少许盐调味。'],
    tips: '龙利鱼刺少肉嫩，适合不太会吃鱼的人。'
  },
  {
    id: 'm34', name: '土豆炖鸡块', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补蛋白', '家常', '有饱腹感'], kcal: 350, protein: 26, carbs: 24, fat: 17, time: 45, proteinType: 'chicken',
    ingredients: [['鸡肉', 180, 'g', '肉禽蛋'], ['土豆', 120, 'g', '蔬菜'], ['胡萝卜', 50, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['鸡肉切块焯水，土豆胡萝卜切块。', '少油炒香姜片和鸡块。', '加土豆、胡萝卜和热水，小火炖 25 分钟收汁。'],
    tips: '土豆吸饱汤汁很下饭，主食可相应减少。'
  },
  {
    id: 'm35', name: '萝卜炖牛肉', course: 'main', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['补铁', '温补', '软烂'], kcal: 340, protein: 26, carbs: 12, fat: 20, time: 90, proteinType: 'beef',
    ingredients: [['牛腩', 180, 'g', '肉禽蛋'], ['白萝卜', 150, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['牛腩切块焯水去浮沫。', '加姜片和热水，小火炖 60 分钟。', '放白萝卜再炖 20 分钟，少许盐调味。'],
    tips: '白萝卜能吸附油脂，汤喝起来更清爽。'
  },
  {
    id: 'm36', name: '蒜香蒸排骨', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补钙', '补蛋白', '鲜香'], kcal: 310, protein: 22, carbs: 6, fat: 22, time: 40, proteinType: 'pork',
    ingredients: [['猪排骨', 180, 'g', '肉禽蛋'], ['蒜', 10, 'g', '调味料'], ['淀粉', 5, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['排骨泡去血水，加蒜末、淀粉和少许盐抓匀。', '腌制 15 分钟后平铺盘中。', '水开后蒸 20 分钟，撒葱花出锅。'],
    tips: '蒸排骨比红烧少油，更适合月子期。'
  },
  {
    id: 'm37', name: '香菇牛肉饼', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补铁', '高蛋白', '软嫩'], kcal: 290, protein: 24, carbs: 10, fat: 17, time: 30, proteinType: 'beef',
    ingredients: [['牛肉末', 120, 'g', '肉禽蛋'], ['香菇', 50, 'g', '蔬菜'], ['淀粉', 5, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['香菇切碎，与牛肉末、淀粉、葱花拌匀。', '压成小饼放入盘中。', '水开后蒸 15 分钟即可。'],
    tips: '牛肉末选瘦一些的部位，口感更清爽。'
  },
  {
    id: 'm38', name: '清蒸鸡腿', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['优质蛋白', '清淡', '易消化'], kcal: 270, protein: 28, carbs: 2, fat: 16, time: 30, proteinType: 'chicken',
    ingredients: [['鸡腿', 180, 'g', '肉禽蛋'], ['姜丝', 8, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜'], ['生抽', 5, 'ml', '调味料']],
    steps: ['鸡腿去皮划刀，铺上姜丝。', '水开后蒸 18 分钟至熟透。', '淋少许生抽，撒葱花。'],
    tips: '去皮蒸制能减少油脂，蛋白质依然充足。'
  },
  {
    id: 'm39', name: '虾仁豆腐煲', course: 'main', slots: ['lunch', 'dinner'], stages: [1, 2, 3],
    tags: ['补钙', '高蛋白', '暖胃'], kcal: 250, protein: 24, carbs: 8, fat: 13, time: 25, proteinType: 'shrimp',
    ingredients: [['虾仁', 80, 'g', '水产'], ['豆腐', 180, 'g', '豆制品'], ['小葱', 5, 'g', '蔬菜'], ['姜片', 2, '片', '调味料']],
    steps: ['豆腐切块，虾仁去虾线。', '砂锅加少许油炒香姜片，放豆腐和小半碗水煮 5 分钟。', '放入虾仁煮 3 分钟，撒葱花调味。'],
    tips: '豆腐和虾仁都是补钙好食材，汤水也别浪费。'
  },
  {
    id: 'm40', name: '五彩鸡丁', course: 'main', slots: ['lunch', 'dinner'], stages: [2, 3, 4],
    tags: ['高蛋白', '开胃', '色彩丰富'], kcal: 280, protein: 27, carbs: 12, fat: 13, time: 20, proteinType: 'chicken',
    ingredients: [['鸡肉', 150, 'g', '肉禽蛋'], ['彩椒', 60, 'g', '蔬菜'], ['玉米粒', 40, 'g', '蔬菜'], ['胡萝卜', 30, 'g', '蔬菜']],
    steps: ['鸡肉切丁，用少许淀粉抓匀。', '热锅少油滑炒鸡丁至变色盛出。', '下彩椒、玉米、胡萝卜翻炒，倒回鸡丁炒匀调味。'],
    tips: '颜色丰富更容易唤起食欲，蔬菜可随季节替换。'
  },
  {
    id: 'm41', name: '清蒸鲳鱼', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['优质蛋白', 'DHA', '低脂'], kcal: 220, protein: 26, carbs: 2, fat: 11, time: 20, proteinType: 'fish',
    ingredients: [['鲳鱼', 180, 'g', '水产'], ['姜丝', 8, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜'], ['蒸鱼豉油', 5, 'ml', '调味料']],
    steps: ['鲳鱼处理干净，两面划刀铺姜丝。', '水开后大火蒸 8-10 分钟。', '倒掉汤汁，铺葱丝淋豉油和少量热油。'],
    tips: '鲳鱼肉厚刺少，蒸到筷子能轻松插入即可。'
  },

  // ================= 蔬菜 =================
  {
    id: 'v01', name: '清炒西兰花', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['维C', '膳食纤维', '清爽'], kcal: 90, protein: 5, carbs: 10, fat: 4, time: 12,
    ingredients: [['西兰花', 200, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料'], ['食用油', 4, 'g', '调味料']],
    steps: ['西兰花切小朵，用淡盐水浸泡 10 分钟。', '焯水 1 分钟后捞出。', '热锅少油爆香蒜末，下西兰花快炒，少许盐调味。'],
    tips: '先焯后炒能减少用油，颜色也更翠绿。'
  },
  {
    id: 'v02', name: '蒜蓉菠菜', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补铁', '纤维', '清淡'], kcal: 80, protein: 5, carbs: 8, fat: 4, time: 10,
    ingredients: [['菠菜', 200, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料'], ['食用油', 4, 'g', '调味料']],
    steps: ['菠菜洗净焯水 30 秒，挤干水分切段。', '热锅少油爆香蒜末。', '下菠菜快炒，少许盐调味出锅。'],
    tips: '焯水可去除草酸，吃起来不涩口。'
  },
  {
    id: 'v03', name: '上汤娃娃菜', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['清淡', '补水', '鲜甜'], kcal: 70, protein: 4, carbs: 8, fat: 2, time: 15,
    ingredients: [['娃娃菜', 200, 'g', '蔬菜'], ['枸杞', 3, 'g', '干货药材'], ['高汤', 100, 'ml', '其他']],
    steps: ['娃娃菜洗净切成长条。', '高汤煮开，放入娃娃菜煮 3 分钟。', '撒枸杞，少许盐调味即可。'],
    tips: '用鸡汤或排骨汤代替清水，蔬菜更鲜甜。'
  },
  {
    id: 'v04', name: '清炒时蔬', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['纤维', '应季', '清爽'], kcal: 75, protein: 4, carbs: 9, fat: 3, time: 10,
    ingredients: [['时令青菜', 200, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料'], ['食用油', 4, 'g', '调味料']],
    steps: ['青菜洗净沥干，蒜切片。', '热锅少油爆香蒜片。', '下青菜大火快炒，少许盐调味。'],
    tips: '叶菜类大火快炒，口感和营养都保留得更好。'
  },
  {
    id: 'v05', name: '香菇油菜', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补钙', '纤维', '鲜香'], kcal: 95, protein: 5, carbs: 11, fat: 4, time: 15,
    ingredients: [['油菜', 200, 'g', '蔬菜'], ['香菇', 50, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料']],
    steps: ['油菜和香菇洗净，香菇切片。', '油菜焯水后摆盘。', '少油炒香香菇和蒜，加少许水煮 2 分钟，浇在油菜上。'],
    tips: '油菜钙含量不错，搭配香菇更鲜美。'
  },
  {
    id: 'v06', name: '清炒芦笋', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['叶酸', '纤维', '清爽'], kcal: 85, protein: 5, carbs: 8, fat: 4, time: 12,
    ingredients: [['芦笋', 180, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料'], ['食用油', 4, 'g', '调味料']],
    steps: ['芦笋去老根，切斜段。', '焯水 1 分钟后过凉。', '热锅少油爆香蒜末，下芦笋快炒调味。'],
    tips: '芦笋尖最嫩，焯水时间不宜过长。'
  },
  {
    id: 'v07', name: '蒸南瓜', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['养胃', '香甜', '低脂'], kcal: 80, protein: 2, carbs: 18, fat: 0.5, time: 20,
    ingredients: [['南瓜', 220, 'g', '蔬菜']],
    steps: ['南瓜去皮切厚片。', '摆入盘中，水开后蒸 15 分钟。', '用筷子能轻松扎透即可。'],
    tips: '南瓜本身清甜，不加糖也好吃，还能代替部分主食。'
  },
  {
    id: 'v08', name: '胡萝卜炒木耳', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补铁', '明目', '爽脆'], kcal: 100, protein: 3, carbs: 15, fat: 4, time: 15,
    ingredients: [['胡萝卜', 120, 'g', '蔬菜'], ['干木耳', 5, 'g', '干货药材'], ['蒜', 10, 'g', '调味料']],
    steps: ['木耳提前泡发，撕小朵；胡萝卜切片。', '木耳焯水 1 分钟。', '少油爆香蒜末，下胡萝卜翻炒，加木耳炒熟调味。'],
    tips: '木耳泡发时间不宜超过 2 小时，现泡现用更安全。'
  },
  {
    id: 'v09', name: '清炒莴笋', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['通乳', '清爽', '低热量'], kcal: 70, protein: 3, carbs: 9, fat: 3, time: 12,
    ingredients: [['莴笋', 200, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料']],
    steps: ['莴笋去皮切片，可加少许盐腌 5 分钟出水。', '热锅少油爆香蒜末。', '下莴笋大火快炒 2 分钟，少许盐调味。'],
    tips: '莴笋清香爽脆，传统上也被认为有助于通乳。'
  },
  {
    id: 'v10', name: '蒜蓉丝瓜', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['清淡', '通络', '补水'], kcal: 75, protein: 3, carbs: 9, fat: 3, time: 12,
    ingredients: [['丝瓜', 200, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料']],
    steps: ['丝瓜去皮滚刀切块。', '热锅少油爆香蒜末。', '下丝瓜翻炒至变软出汁，少许盐调味。'],
    tips: '丝瓜易出水，炒制时间不要太长。'
  },
  {
    id: 'v11', name: '手撕包菜', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['开胃', '纤维', '爽脆'], kcal: 85, protein: 4, carbs: 11, fat: 4, time: 12,
    ingredients: [['包菜', 200, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料'], ['食用油', 4, 'g', '调味料']],
    steps: ['包菜用手撕成小片，洗净沥干。', '热锅少油爆香蒜末。', '下包菜大火快炒至断生，少许盐调味。'],
    tips: '手撕比刀切更容易入味，边缘也更好看。'
  },
  {
    id: 'v12', name: '番茄烩西葫芦', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['开胃', '低脂', '软嫩'], kcal: 85, protein: 4, carbs: 12, fat: 3, time: 15,
    ingredients: [['西葫芦', 180, 'g', '蔬菜'], ['番茄', 100, 'g', '蔬菜']],
    steps: ['西葫芦和番茄切块。', '少油炒软番茄出汁。', '下西葫芦翻炒至软，少许盐调味。'],
    tips: '番茄的酸甜能让清淡的月子餐更有食欲。'
  },

  {
    id: 'v13', name: '清炒秋葵', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['通便', '膳食纤维', '低脂'], kcal: 85, protein: 4, carbs: 11, fat: 3, time: 12,
    ingredients: [['秋葵', 180, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料']],
    steps: ['秋葵洗净去蒂，焯水 1 分钟后切段。', '热锅少油爆香蒜末。', '下秋葵快炒，少许盐调味。'],
    tips: '秋葵黏液富含可溶性纤维，对产后便秘很友好。'
  },
  {
    id: 'v14', name: '蒜蓉茼蒿', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['安神', '清香', '纤维'], kcal: 75, protein: 4, carbs: 8, fat: 3, time: 10,
    ingredients: [['茼蒿', 200, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料']],
    steps: ['茼蒿洗净沥干。', '热锅少油爆香蒜末。', '下茼蒿大火快炒至变软，少许盐调味。'],
    tips: '茼蒿有独特清香，传统上认为有助于安神。'
  },
  {
    id: 'v15', name: '五彩时蔬', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['膳食纤维', '维C', '清爽'], kcal: 100, protein: 4, carbs: 14, fat: 4, time: 15,
    ingredients: [['西兰花', 80, 'g', '蔬菜'], ['彩椒', 50, 'g', '蔬菜'], ['胡萝卜', 40, 'g', '蔬菜'], ['干木耳', 3, 'g', '干货药材']],
    steps: ['木耳泡发，所有蔬菜切小块。', '焯水 1 分钟后捞出。', '热锅少油快炒，少许盐调味。'],
    tips: '一次吃到多种蔬菜，颜色和营养都更丰富。'
  },
  {
    id: 'v16', name: '醋溜藕片', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['开胃', '爽脆', '低脂'], kcal: 90, protein: 3, carbs: 16, fat: 2, time: 12,
    ingredients: [['莲藕', 180, 'g', '蔬菜'], ['米醋', 5, 'ml', '调味料'], ['蒜', 10, 'g', '调味料']],
    steps: ['莲藕去皮切薄片，泡清水防氧化。', '焯水 1 分钟捞出。', '热锅少油爆香蒜末，下藕片快炒，烹入米醋调味。'],
    tips: '少量米醋提味，有助于改善产后胃口。'
  },
  {
    id: 'v17', name: '清炒荷兰豆', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['膳食纤维', '清甜', '低脂'], kcal: 90, protein: 5, carbs: 10, fat: 3, time: 12,
    ingredients: [['荷兰豆', 180, 'g', '蔬菜'], ['蒜', 10, 'g', '调味料']],
    steps: ['荷兰豆撕去两边老筋。', '焯水 1 分钟后捞出。', '热锅少油爆香蒜末，下荷兰豆快炒调味。'],
    tips: '荷兰豆一定要炒熟，口感才脆嫩安全。'
  },

  // ================= 汤羹 =================
  {
    id: 'p01', name: '鲫鱼豆腐汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['催乳', '优质蛋白', '补钙'], kcal: 290, protein: 28, carbs: 8, fat: 15, time: 35, proteinType: 'fish',
    ingredients: [['鲫鱼', 200, 'g', '水产'], ['豆腐', 150, 'g', '豆制品'], ['姜片', 4, '片', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['鲫鱼处理干净，用厨房纸吸干水分。', '少油煎至两面微黄，加姜片和开水。', '大火煮 10 分钟至汤色乳白，放豆腐再煮 8 分钟。'],
    tips: '煎鱼后加开水，汤色更容易煮成奶白色。'
  },
  {
    id: 'p02', name: '山药鸡汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补气', '健脾', '温和'], kcal: 300, protein: 26, carbs: 16, fat: 15, time: 60, proteinType: 'chicken',
    ingredients: [['鸡肉', 150, 'g', '肉禽蛋'], ['铁棍山药', 100, 'g', '蔬菜'], ['红枣', 3, '颗', '干货药材'], ['姜片', 3, '片', '调味料']],
    steps: ['鸡肉切块焯水去浮沫。', '加姜片和清水，小火炖 40 分钟。', '放入山药和红枣再炖 15 分钟，少许盐调味。'],
    tips: '鸡汤表面浮油可以撇掉一部分，喝起来更清爽。'
  },
  {
    id: 'p03', name: '冬瓜排骨汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['消肿', '清淡', '补钙'], kcal: 260, protein: 18, carbs: 9, fat: 16, time: 60, proteinType: 'pork',
    ingredients: [['猪排骨', 120, 'g', '肉禽蛋'], ['冬瓜', 200, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['排骨冷水下锅焯水，洗净备用。', '加姜片和清水炖 40 分钟。', '放入冬瓜块再煮 15 分钟，少许盐调味。'],
    tips: '产后容易水肿，冬瓜利水，很适合第一周食用。'
  },
  {
    id: 'p04', name: '紫菜蛋花汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补碘', '快手', '清淡'], kcal: 90, protein: 8, carbs: 3, fat: 5, time: 10, proteinType: 'egg',
    ingredients: [['紫菜', 5, 'g', '水产'], ['鸡蛋', 1, '个', '肉禽蛋'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['紫菜撕小片放入碗中，鸡蛋打散。', '锅中水烧开，转圈淋入蛋液。', '加紫菜煮开，少许盐调味，撒葱花。'],
    tips: '紫菜本身带咸味，盐要少放。'
  },
  {
    id: 'p05', name: '丝瓜蛋汤', course: 'soup', slots: ['lunch', 'dinner'], stages: [1, 2],
    tags: ['清淡', '通络', '易消化'], kcal: 110, protein: 8, carbs: 8, fat: 5, time: 12, proteinType: 'egg',
    ingredients: [['丝瓜', 150, 'g', '蔬菜'], ['鸡蛋', 1, '个', '肉禽蛋']],
    steps: ['丝瓜去皮切块，鸡蛋打散。', '水开后下丝瓜煮 3 分钟。', '淋入蛋液，煮开调味即可。'],
    tips: '第一周清淡饮食的优选汤品。'
  },
  {
    id: 'p06', name: '莲藕花生排骨汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补血', '润燥', '滋补'], kcal: 300, protein: 20, carbs: 18, fat: 18, time: 80, proteinType: 'pork',
    ingredients: [['猪排骨', 120, 'g', '肉禽蛋'], ['莲藕', 150, 'g', '蔬菜'], ['花生', 20, 'g', '干货药材'], ['姜片', 3, '片', '调味料']],
    steps: ['排骨焯水，莲藕去皮切块。', '所有食材加姜片和清水。', '小火炖 60 分钟至莲藕软糯，少许盐调味。'],
    tips: '莲藕选粉藕，炖汤口感更绵软。'
  },
  {
    id: 'p07', name: '猪蹄花生汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['催乳', '胶原蛋白', '滋补'], kcal: 380, protein: 26, carbs: 10, fat: 30, time: 90, proteinType: 'pork',
    ingredients: [['猪蹄', 200, 'g', '肉禽蛋'], ['花生', 30, 'g', '干货药材'], ['姜片', 4, '片', '调味料']],
    steps: ['猪蹄剁块，冷水下锅焯水去浮沫。', '加姜片、花生和足量清水。', '小火炖 70 分钟至软烂，撇去浮油后调味。'],
    tips: '汤面上的油脂建议撇掉再喝；每周 1-2 次即可。'
  },
  {
    id: 'p08', name: '黄花菜瘦肉汤', course: 'soup', slots: ['lunch', 'dinner'], stages: [2, 3],
    tags: ['催乳', '安神', '清甜'], kcal: 230, protein: 20, carbs: 9, fat: 12, time: 40, proteinType: 'pork',
    ingredients: [['猪瘦肉', 100, 'g', '肉禽蛋'], ['干黄花菜', 20, 'g', '干货药材'], ['姜片', 3, '片', '调味料']],
    steps: ['黄花菜泡发洗净，瘦肉切片。', '加姜片和清水煮开。', '放黄花菜小火煮 20 分钟，加肉片再煮 5 分钟。'],
    tips: '黄花菜安神助眠，适合夜间喂奶后容易疲惫的阶段。'
  },
  {
    id: 'p09', name: '红枣乌鸡汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补血', '补气', '滋补'], kcal: 280, protein: 26, carbs: 10, fat: 14, time: 80, proteinType: 'chicken',
    ingredients: [['乌鸡', 200, 'g', '肉禽蛋'], ['红枣', 5, '颗', '干货药材'], ['枸杞', 3, 'g', '干货药材'], ['姜片', 3, '片', '调味料']],
    steps: ['乌鸡切块焯水。', '加姜片、红枣和清水，小火炖 60 分钟。', '出锅前 5 分钟加枸杞，少许盐调味。'],
    tips: '第二周开始温和进补，乌鸡脂肪较低，很适合。'
  },
  {
    id: 'p10', name: '黑鱼豆腐汤', course: 'soup', slots: ['lunch', 'dinner'], stages: [1, 2, 3],
    tags: ['伤口愈合', '高蛋白', '补钙'], kcal: 280, protein: 30, carbs: 6, fat: 14, time: 30, proteinType: 'fish',
    ingredients: [['黑鱼', 180, 'g', '水产'], ['豆腐', 120, 'g', '豆制品'], ['姜片', 3, '片', '调味料']],
    steps: ['黑鱼切片，用姜片稍腌。', '锅中少油煎鱼骨，加开水煮 10 分钟。', '下豆腐煮 5 分钟，再放鱼片煮熟调味。'],
    tips: '黑鱼蛋白质丰富，传统上认为有助于伤口愈合。'
  },
  {
    id: 'p11', name: '玉米胡萝卜排骨汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补钙', '清甜', '家常'], kcal: 300, protein: 19, carbs: 20, fat: 16, time: 70, proteinType: 'pork',
    ingredients: [['猪排骨', 120, 'g', '肉禽蛋'], ['玉米', 100, 'g', '蔬菜'], ['胡萝卜', 80, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['排骨焯水，玉米胡萝卜切块。', '全部食材加姜片和清水。', '小火炖 50 分钟，少许盐调味。'],
    tips: '玉米和胡萝卜自带甜味，汤不用加糖。'
  },
  {
    id: 'p12', name: '菌菇鸡汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['增强免疫', '鲜香', '补蛋白'], kcal: 270, protein: 25, carbs: 10, fat: 14, time: 60, proteinType: 'chicken',
    ingredients: [['鸡肉', 150, 'g', '肉禽蛋'], ['香菇', 40, 'g', '蔬菜'], ['白玉菇', 40, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['鸡肉焯水，菌菇洗净。', '鸡肉加姜片和清水炖 40 分钟。', '放菌菇再煮 10 分钟，少许盐调味。'],
    tips: '菌菇本身很鲜，不需要额外加味精。'
  },
  {
    id: 'p13', name: '番茄牛尾汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['补铁', '滋补', '开胃'], kcal: 300, protein: 22, carbs: 10, fat: 21, time: 100, proteinType: 'beef',
    ingredients: [['牛尾', 150, 'g', '肉禽蛋'], ['番茄', 150, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['牛尾冷水下锅焯水。', '加姜片和清水小火炖 70 分钟。', '加入番茄块再炖 20 分钟，少许盐调味。'],
    tips: '第三周后用牛尾滋补，喝汤时撇去表面浮油。'
  },
  {
    id: 'p14', name: '木瓜鲫鱼汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['催乳', '高蛋白', '清甜'], kcal: 300, protein: 25, carbs: 14, fat: 15, time: 35, proteinType: 'fish',
    ingredients: [['鲫鱼', 180, 'g', '水产'], ['木瓜', 150, 'g', '水果'], ['姜片', 4, '片', '调味料']],
    steps: ['鲫鱼煎至两面微黄。', '加姜片和开水煮 10 分钟。', '放木瓜块再煮 10 分钟，少许盐调味。'],
    tips: '木瓜选半熟的，汤味更清甜；喝汤记得吃肉。'
  },
  {
    id: 'p15', name: '海带排骨汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['补碘', '补钙', '清爽'], kcal: 270, protein: 18, carbs: 8, fat: 18, time: 70, proteinType: 'pork',
    ingredients: [['猪排骨', 120, 'g', '肉禽蛋'], ['海带', 50, 'g', '水产'], ['姜片', 3, '片', '调味料']],
    steps: ['排骨焯水，海带泡发切块。', '加姜片和清水炖 45 分钟。', '放海带再煮 15 分钟，少许盐调味。'],
    tips: '海带含碘丰富，甲状腺功能异常者请遵医嘱食用。'
  },
  {
    id: 'p16', name: '五红汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补气养血', '传统食补', '暖身'], kcal: 220, protein: 6, carbs: 40, fat: 4, time: 40,
    ingredients: [['红枣', 5, '颗', '干货药材'], ['红豆', 20, 'g', '谷物豆类'], ['花生', 15, 'g', '干货药材'], ['枸杞', 3, 'g', '干货药材'], ['红糖', 5, 'g', '调味料']],
    steps: ['红豆、花生提前浸泡 2 小时。', '加红枣和清水煮 30 分钟。', '出锅前加枸杞和红糖，煮至融化即可。'],
    tips: '传统补血甜汤，红糖用量要少；血糖偏高时不加糖。'
  },

  {
    id: 'p17', name: '菌菇豆腐汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['植物蛋白', '鲜香', '低脂'], kcal: 130, protein: 9, carbs: 10, fat: 5, time: 20, proteinType: 'soy',
    ingredients: [['豆腐', 120, 'g', '豆制品'], ['香菇', 40, 'g', '蔬菜'], ['白玉菇', 40, 'g', '蔬菜'], ['姜片', 2, '片', '调味料']],
    steps: ['豆腐切块，菌菇洗净。', '加姜片和清水煮开。', '放入菌菇煮 8 分钟，再加豆腐煮 5 分钟，少许盐调味。'],
    tips: '清爽的植物蛋白汤，素食也能喝得满足。'
  },
  {
    id: 'p18', name: '番茄豆腐汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['开胃', '植物蛋白', '清淡'], kcal: 120, protein: 8, carbs: 11, fat: 5, time: 15, proteinType: 'soy',
    ingredients: [['番茄', 150, 'g', '蔬菜'], ['豆腐', 120, 'g', '豆制品'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['番茄切块，少油炒出汁水。', '加清水煮开，放入豆腐块。', '小火煮 6 分钟，少许盐调味，撒葱花。'],
    tips: '番茄汤底酸甜开胃，适合产后胃口淡的时候。'
  },
  {
    id: 'p19', name: '山药莲藕汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['健脾', '润燥', '温和'], kcal: 160, protein: 3, carbs: 35, fat: 1, time: 45, proteinType: 'veg',
    ingredients: [['铁棍山药', 100, 'g', '蔬菜'], ['莲藕', 100, 'g', '蔬菜'], ['红枣', 3, '颗', '干货药材']],
    steps: ['山药、莲藕去皮切块。', '加红枣和清水煮开。', '小火炖 30 分钟至食材软糯，可不加糖直接喝。'],
    tips: '清甜的素汤，搭配任何主菜都不抢味。'
  },

  {
    id: 'p20', name: '冬瓜木耳汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['消肿', '清淡', '爽口'], kcal: 80, protein: 2, carbs: 10, fat: 2, time: 20, proteinType: 'veg',
    ingredients: [['冬瓜', 200, 'g', '蔬菜'], ['干木耳', 5, 'g', '干货药材'], ['姜片', 2, '片', '调味料']],
    steps: ['冬瓜去皮切片，木耳泡发撕小朵。', '加姜片和清水煮开。', '放入冬瓜和木耳煮 10 分钟，少许盐调味。'],
    tips: '清爽利水，搭配清淡主菜很合适。'
  },

  {
    id: 'p21', name: '冬瓜虾仁汤', course: 'soup', slots: ['lunch', 'dinner'], stages: [1, 2, 3],
    tags: ['消肿', '补钙', '清淡'], kcal: 150, protein: 14, carbs: 6, fat: 7, time: 20, proteinType: 'shrimp',
    ingredients: [['冬瓜', 200, 'g', '蔬菜'], ['虾仁', 60, 'g', '水产'], ['姜片', 2, '片', '调味料']],
    steps: ['冬瓜去皮切片，虾仁去虾线。', '加姜片和清水煮开，放冬瓜煮 8 分钟。', '放入虾仁煮 3 分钟，少许盐调味。'],
    tips: '冬瓜利水，产后水肿明显时可以常喝。'
  },
  {
    id: 'p22', name: '番茄牛肉汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补铁', '开胃', '补蛋白'], kcal: 260, protein: 20, carbs: 10, fat: 14, time: 70, proteinType: 'beef',
    ingredients: [['牛腩', 120, 'g', '肉禽蛋'], ['番茄', 150, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['牛腩切块焯水。', '加姜片和热水炖 40 分钟。', '放入番茄再炖 20 分钟，少许盐调味。'],
    tips: '番茄炖得越久，汤的酸甜味越浓。'
  },
  {
    id: 'p23', name: '山药玉米汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['健脾', '清甜', '温和'], kcal: 180, protein: 6, carbs: 32, fat: 4, time: 40,
    ingredients: [['铁棍山药', 100, 'g', '蔬菜'], ['玉米', 100, 'g', '蔬菜'], ['胡萝卜', 50, 'g', '蔬菜']],
    steps: ['山药、胡萝卜切块，玉米切段。', '所有食材加清水煮开。', '转小火煮 25 分钟，少许盐调味。'],
    tips: '三种食材都带天然甜味，不放糖也很好喝。'
  },
  {
    id: 'p24', name: '萝卜丝鲫鱼汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['催乳', '高蛋白', '清甜'], kcal: 280, protein: 25, carbs: 8, fat: 14, time: 35, proteinType: 'fish',
    ingredients: [['鲫鱼', 180, 'g', '水产'], ['白萝卜', 120, 'g', '蔬菜'], ['姜片', 4, '片', '调味料']],
    steps: ['鲫鱼煎至两面微黄，加姜片和开水。', '大火煮 10 分钟至汤色乳白。', '放白萝卜丝再煮 10 分钟，少许盐调味。'],
    tips: '萝卜丝吸油，汤会更清甜不腻。'
  },
  {
    id: 'p25', name: '花生鸡爪汤', course: 'soup', slots: ['lunch', 'dinner'], stages: [2, 3],
    tags: ['催乳', '胶原', '滋补'], kcal: 300, protein: 20, carbs: 8, fat: 20, time: 80, proteinType: 'chicken',
    ingredients: [['鸡爪', 150, 'g', '肉禽蛋'], ['花生', 25, 'g', '干货药材'], ['姜片', 3, '片', '调味料']],
    steps: ['鸡爪剪去指甲焯水，花生提前浸泡。', '加姜片和清水小火炖 50 分钟。', '放入花生再炖 20 分钟，撇油后调味。'],
    tips: '汤面浮油撇掉，喝汤也要吃点肉和花生。'
  },
  {
    id: 'p26', name: '栗子鸡汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['温补', '健脾', '补气'], kcal: 300, protein: 24, carbs: 20, fat: 14, time: 70, proteinType: 'chicken',
    ingredients: [['鸡肉', 150, 'g', '肉禽蛋'], ['板栗', 60, 'g', '干货药材'], ['红枣', 3, '颗', '干货药材'], ['姜片', 3, '片', '调味料']],
    steps: ['鸡肉焯水，板栗去壳。', '加姜片、红枣和清水炖 40 分钟。', '放入板栗再炖 20 分钟，少许盐调味。'],
    tips: '板栗偏温补，容易上火时减少用量。'
  },
  {
    id: 'p27', name: '海带豆腐汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['补碘', '补钙', '清淡'], kcal: 140, protein: 10, carbs: 9, fat: 6, time: 20, proteinType: 'soy',
    ingredients: [['海带', 40, 'g', '水产'], ['豆腐', 120, 'g', '豆制品'], ['姜片', 2, '片', '调味料']],
    steps: ['海带泡发切丝，豆腐切块。', '加姜片和清水煮开，放海带煮 8 分钟。', '放入豆腐再煮 5 分钟，少许盐调味。'],
    tips: '海带含碘丰富，甲状腺功能异常者请遵医嘱。'
  },
  {
    id: 'p28', name: '丝瓜蛤蜊汤', course: 'soup', slots: ['lunch', 'dinner'], stages: [2, 3],
    tags: ['鲜甜', '补锌', '低脂'], kcal: 160, protein: 16, carbs: 7, fat: 7, time: 20, proteinType: 'shrimp',
    ingredients: [['蛤蜊', 150, 'g', '水产'], ['丝瓜', 150, 'g', '蔬菜'], ['姜片', 2, '片', '调味料']],
    steps: ['蛤蜊吐沙洗净，丝瓜去皮切块。', '加姜片和清水煮开，放蛤蜊煮至开口。', '放入丝瓜煮 3 分钟，少许盐调味。'],
    tips: '蛤蜊本身有咸味，盐要少放；海鲜过敏者避开。'
  },

  // ================= 加餐 =================
  {
    id: 'k01', name: '红枣桂圆茶', course: 'snack', slots: ['morningSnack', 'afternoonSnack', 'nightSnack'], stages: ALL,
    tags: ['暖身', '补气', '安神'], kcal: 90, protein: 1, carbs: 21, fat: 0.3, time: 15,
    ingredients: [['红枣', 3, '颗', '干货药材'], ['桂圆', 3, '颗', '干货药材'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['红枣去核，桂圆去壳。', '加 400ml 清水煮 10 分钟。', '关火前放入枸杞，温热饮用。'],
    tips: '恶露量多时先减少桂圆；晚上喝可去桂圆，避免太兴奋。'
  },
  {
    id: 'k02', name: '核桃黑芝麻糊', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: ALL,
    tags: ['补脑', '通便', '乌发'], kcal: 210, protein: 7, carbs: 12, fat: 15, time: 10,
    ingredients: [['核桃', 15, 'g', '干货药材'], ['黑芝麻', 15, 'g', '干货药材'], ['牛奶', 150, 'ml', '奶制品']],
    steps: ['核桃仁和黑芝麻小火炒香。', '放入料理机打碎。', '加温牛奶搅匀，小火煮至微稠即可。'],
    tips: '坚果热量较高，每天一小碗足够。'
  },
  {
    id: 'k03', name: '牛奶炖木瓜', course: 'snack', slots: ['afternoonSnack', 'nightSnack'], stages: S2,
    tags: ['催乳', '补钙', '清甜'], kcal: 160, protein: 7, carbs: 21, fat: 5, time: 20,
    ingredients: [['木瓜', 150, 'g', '水果'], ['牛奶', 200, 'ml', '奶制品']],
    steps: ['木瓜去皮去籽切块。', '放入炖盅，倒入牛奶。', '隔水炖 15 分钟，温热食用。'],
    tips: '牛奶不要炖到沸腾，营养保留更好。'
  },
  {
    id: 'k04', name: '银耳莲子羹', course: 'snack', slots: ['morningSnack', 'afternoonSnack', 'nightSnack'], stages: ALL,
    tags: ['润燥', '补水', '安神'], kcal: 120, protein: 3, carbs: 25, fat: 0.5, time: 60,
    ingredients: [['干银耳', 5, 'g', '干货药材'], ['莲子', 20, 'g', '干货药材'], ['红枣', 2, '颗', '干货药材']],
    steps: ['银耳提前泡发，去黄蒂撕小朵。', '加莲子、红枣和清水。', '小火炖 45 分钟至出胶，可不加糖或少许冰糖。'],
    tips: '银耳羹放凉后会变稠，温热食用更养胃。'
  },
  {
    id: 'k05', name: '蒸苹果', course: 'snack', slots: ['morningSnack', 'afternoonSnack', 'nightSnack'], stages: ALL,
    tags: ['护肠胃', '温和', '果香'], kcal: 100, protein: 0.5, carbs: 26, fat: 0.3, time: 20,
    ingredients: [['苹果', 200, 'g', '水果']],
    steps: ['苹果洗净去核，切块（可带皮）。', '放入碗中，水开后蒸 12 分钟。', '温热食用，连汤汁一起吃掉。'],
    tips: '产后肠胃敏感，水果蒸熟吃更温和。'
  },
  {
    id: 'k06', name: '酸奶坚果杯', course: 'snack', slots: ['afternoonSnack'], stages: S3,
    tags: ['益生菌', '补钙', '有饱腹感'], kcal: 200, protein: 8, carbs: 18, fat: 11, time: 5,
    ingredients: [['酸奶', 150, 'g', '奶制品'], ['核桃', 10, 'g', '干货药材'], ['蓝莓', 30, 'g', '水果']],
    steps: ['酸奶倒入杯中。', '铺上核桃碎和蓝莓。', '拌匀即可食用。'],
    tips: '酸奶提前从冰箱取出回温，避免冰凉刺激。'
  },
  {
    id: 'k07', name: '红豆沙小碗', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['补血', '利水', '香甜'], kcal: 180, protein: 7, carbs: 35, fat: 0.5, time: 50,
    ingredients: [['红豆', 50, 'g', '谷物豆类'], ['红糖', 3, 'g', '调味料']],
    steps: ['红豆提前浸泡 4 小时。', '加清水煮 40 分钟至软烂。', '用勺子压成泥，加少许红糖拌匀。'],
    tips: '红糖只是提味，少量即可。'
  },
  {
    id: 'k08', name: '山药红枣糕', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: ALL,
    tags: ['健脾', '温和', '手作'], kcal: 190, protein: 4, carbs: 42, fat: 1, time: 35,
    ingredients: [['铁棍山药', 120, 'g', '蔬菜'], ['红枣', 3, '颗', '干货药材'], ['糯米粉', 20, 'g', '谷物豆类']],
    steps: ['山药蒸熟压成泥，红枣去核切碎。', '与糯米粉混合揉成团。', '分成小块，水开后蒸 15 分钟。'],
    tips: '一次做多可冷冻，吃前蒸热；糯米不好消化，少量食用。'
  },
  {
    id: 'k09', name: '小米米糊', course: 'snack', slots: ['morningSnack', 'nightSnack'], stages: [1, 2],
    tags: ['养胃', '流食', '温和'], kcal: 150, protein: 4, carbs: 31, fat: 1.5, time: 20,
    ingredients: [['小米', 30, 'g', '谷物豆类'], ['燕麦', 10, 'g', '谷物豆类']],
    steps: ['小米和燕麦洗净，浸泡 20 分钟。', '放入破壁机，加 300ml 温水。', '选择米糊模式，打好后趁温热喝。'],
    tips: '产后第一周胃口不佳时，流食更容易入口。'
  },
  {
    id: 'k10', name: '香蕉燕麦杯', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['通便', '有饱腹感', '快手'], kcal: 230, protein: 6, carbs: 42, fat: 5, time: 8,
    ingredients: [['香蕉', 100, 'g', '水果'], ['即食燕麦', 20, 'g', '谷物豆类'], ['牛奶', 100, 'ml', '奶制品']],
    steps: ['香蕉压成泥。', '与燕麦、温牛奶混合。', '静置 3 分钟让燕麦吸水，拌匀食用。'],
    tips: '香蕉选熟透的，通便效果更好。'
  },
  {
    id: 'k11', name: '酒酿蛋花', course: 'snack', slots: ['afternoonSnack', 'nightSnack'], stages: S2,
    tags: ['催乳', '暖身', '含酒精'], kcal: 190, protein: 9, carbs: 26, fat: 5, time: 12,
    ingredients: [['醪糟', 80, 'g', '其他'], ['鸡蛋', 1, '个', '肉禽蛋'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['醪糟加 300ml 清水煮开。', '淋入打散的蛋液，煮成蛋花。', '撒枸杞即可，务必充分煮沸。'],
    tips: '传统催乳甜汤，但含微量酒精。母乳喂养建议煮沸挥发酒精或咨询医生，勾选“含酒精”忌口后会自动排除。'
  },
  {
    id: 'k12', name: '缤纷水果盘', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['维C', '清爽', '补水'], kcal: 110, protein: 2, carbs: 26, fat: 0.5, time: 8,
    ingredients: [['橙子', 100, 'g', '水果'], ['猕猴桃', 80, 'g', '水果'], ['蓝莓', 30, 'g', '水果']],
    steps: ['水果洗净，橙子去皮切块，猕猴桃去皮切片。', '摆盘，放至室温后食用。'],
    tips: '水果从冰箱取出后放置 20 分钟再吃，避免生冷刺激。'
  },
  {
    id: 'k13', name: '紫薯牛奶羹', course: 'snack', slots: ['morningSnack', 'nightSnack'], stages: ALL,
    tags: ['补钙', '通便', '香甜'], kcal: 210, protein: 8, carbs: 32, fat: 6, time: 20,
    ingredients: [['紫薯', 100, 'g', '蔬菜'], ['牛奶', 200, 'ml', '奶制品']],
    steps: ['紫薯去皮切块蒸熟。', '压成泥，加入温牛奶。', '搅拌均匀，小火加热至微温即可。'],
    tips: '紫薯富含花青素和膳食纤维，帮助产后排便。'
  },
  {
    id: 'k14', name: '花生红枣汤', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: ALL,
    tags: ['补血', '润燥', '温热'], kcal: 180, protein: 6, carbs: 24, fat: 7, time: 40,
    ingredients: [['花生', 25, 'g', '干货药材'], ['红枣', 4, '颗', '干货药材']],
    steps: ['花生提前浸泡 2 小时。', '与红枣一起加清水煮 30 分钟。', '连汤带料温热食用。'],
    tips: '花生红衣别丢，传统认为有助补血。'
  },
  {
    id: 'k15', name: '红枣蒸蛋', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: [1, 2],
    tags: ['补血', '高蛋白', '嫩滑'], kcal: 180, protein: 10, carbs: 12, fat: 10, time: 20,
    ingredients: [['鸡蛋', 1, '个', '肉禽蛋'], ['红枣', 3, '颗', '干货药材'], ['红糖', 2, 'g', '调味料']],
    steps: ['红枣去核切碎，加入打散的鸡蛋。', '加 100ml 温水和少许红糖搅匀，过筛。', '盖住碗口，水开后中小火蒸 10 分钟。'],
    tips: '甜口蒸蛋更有食欲，红糖少量即可。'
  },
  {
    id: 'k16', name: '蒸雪梨', course: 'snack', slots: ['morningSnack', 'afternoonSnack', 'nightSnack'], stages: ALL,
    tags: ['润燥', '润肺', '清甜'], kcal: 110, protein: 0.5, carbs: 28, fat: 0.3, time: 25,
    ingredients: [['雪梨', 200, 'g', '水果'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['雪梨洗净去核切块（可带皮）。', '放入碗中，撒枸杞。', '水开后蒸 15 分钟，温热食用。'],
    tips: '嗓子干、咳嗽时可以试试，但症状持续请就医。'
  },
  {
    id: 'k17', name: '南瓜牛奶羹', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['补钙', '养胃', '香甜'], kcal: 190, protein: 7, carbs: 27, fat: 6, time: 20,
    ingredients: [['南瓜', 150, 'g', '蔬菜'], ['牛奶', 200, 'ml', '奶制品']],
    steps: ['南瓜去皮蒸熟，压成泥。', '加入温牛奶搅拌均匀。', '小火加热至微温即可，不要煮沸。'],
    tips: '乳糖不耐受可以把牛奶换成无乳糖牛奶。'
  },
  {
    id: 'k18', name: '黑米豆浆', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['补血', '植物蛋白', '香浓'], kcal: 180, protein: 8, carbs: 26, fat: 5, time: 25,
    ingredients: [['黑米', 20, 'g', '谷物豆类'], ['黄豆', 30, 'g', '谷物豆类']],
    steps: ['黑米和黄豆提前浸泡 4 小时。', '放入豆浆机，加 400ml 清水。', '打成熟豆浆后趁温热喝，可不过滤。'],
    tips: '豆类容易胀气，第一次喝先少量试试。'
  },
  {
    id: 'k19', name: '紫米糕', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['补血', '手作', '有饱腹感'], kcal: 210, protein: 5, carbs: 45, fat: 1.5, time: 40,
    ingredients: [['紫米', 40, 'g', '谷物豆类'], ['糯米粉', 20, 'g', '谷物豆类'], ['红枣', 2, '颗', '干货药材']],
    steps: ['紫米蒸熟，加入糯米粉和少许温水揉匀。', '拌入红枣碎，压入模具。', '水开后蒸 20 分钟，放温后切块。'],
    tips: '糯米制品不好消化，一次吃一小块即可。'
  },
  {
    id: 'k20', name: '桂圆红枣银耳羹', course: 'snack', slots: ['morningSnack', 'afternoonSnack', 'nightSnack'], stages: S2,
    tags: ['安神', '润燥', '补气'], kcal: 140, protein: 2, carbs: 32, fat: 0.4, time: 60,
    ingredients: [['干银耳', 5, 'g', '干货药材'], ['红枣', 3, '颗', '干货药材'], ['桂圆', 3, '颗', '干货药材']],
    steps: ['银耳泡发撕小朵，红枣去核。', '加红枣和清水炖 40 分钟至出胶。', '放入桂圆再煮 10 分钟，可不加糖。'],
    tips: '晚上容易燥热或恶露多时，少放桂圆。'
  },

  // ================= 主食（v4 扩充） =================
  {
    id: 's21', name: '南瓜小米发糕', course: 'staple', slots: ['breakfast'], stages: ALL,
    tags: ['养胃', '香甜', '手作'], kcal: 235, protein: 6, carbs: 47, fat: 3, time: 50,
    ingredients: [['小米粉', 50, 'g', '谷物豆类'], ['面粉', 30, 'g', '谷物豆类'], ['南瓜', 100, 'g', '蔬菜'], ['酵母', 2, 'g', '调味料']],
    steps: ['南瓜去皮蒸熟，压成细腻的南瓜泥。', '小米粉、面粉和酵母混合，加入南瓜泥和适量温水，拌成浓稠面糊。', '盖上湿布发酵 30 分钟，倒入抹了薄油的模具。', '水开后大火蒸 20 分钟，关火焖 5 分钟再取出切块。'],
    tips: '发糕比馒头更松软，产后第一周也能吃；一次多做些冷冻，吃前蒸热。'
  },
  {
    id: 's22', name: '全麦鸡蛋三明治', course: 'staple', slots: ['breakfast'], stages: S2,
    tags: ['快手', '高蛋白', '补钙'], kcal: 320, protein: 18, carbs: 34, fat: 13, time: 10, method: '煎',
    ingredients: [['全麦面包', 80, 'g', '谷物豆类'], ['鸡蛋', 2, '个', '肉禽蛋'], ['生菜', 40, 'g', '蔬菜'], ['番茄', 60, 'g', '蔬菜'], ['食用油', 3, 'g', '调味料']],
    steps: ['平底锅刷薄油，把鸡蛋煎成两个荷包蛋。', '全麦面包放入锅中烘热，或用电饭煲蒸 2 分钟至柔软。', '依次铺上生菜、番茄片和煎蛋，对半切开即可。'],
    tips: '全麦面包选配料表干净的；怕凉可以先把蔬菜用温水过一下。'
  },
  {
    id: 's23', name: '牛肉燕麦粥', course: 'staple', slots: ['breakfast'], stages: S2,
    tags: ['补铁', '高蛋白', '有饱腹感'], kcal: 330, protein: 20, carbs: 40, fat: 9, time: 30,
    ingredients: [['即食燕麦', 45, 'g', '谷物豆类'], ['牛肉末', 40, 'g', '肉禽蛋'], ['胡萝卜', 40, 'g', '蔬菜'], ['姜丝', 3, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['牛肉末加姜丝焯水，撇去浮沫后捞出。', '锅中加 500ml 清水，放入燕麦和胡萝卜丁煮 10 分钟。', '加入牛肉末再煮 5 分钟，撒葱花，少许盐调味。'],
    tips: '燕麦吸水快，煮的时候勤搅拌，避免糊底。'
  },
  {
    id: 's24', name: '香菇鸡肉粥', course: 'staple', slots: ['breakfast'], stages: ALL,
    tags: ['养胃', '补蛋白', '鲜香'], kcal: 300, protein: 18, carbs: 43, fat: 6, time: 35,
    ingredients: [['大米', 40, 'g', '谷物豆类'], ['鸡肉', 50, 'g', '肉禽蛋'], ['香菇', 30, 'g', '蔬菜'], ['姜丝', 3, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['大米淘洗后加 600ml 清水煮开，转小火煮 20 分钟。', '鸡肉切小丁，香菇切薄片。', '把鸡肉和香菇放入粥中再煮 10 分钟，加姜丝和少许盐，撒葱花。'],
    tips: '香菇自带鲜味，不用额外加鸡精；鸡肉切小一点更容易消化。'
  },
  {
    id: 's25', name: '青菜瘦肉粥', course: 'staple', slots: ['breakfast'], stages: ALL,
    tags: ['易消化', '补铁', '清淡'], kcal: 270, protein: 15, carbs: 40, fat: 5, time: 35,
    ingredients: [['大米', 40, 'g', '谷物豆类'], ['猪瘦肉', 40, 'g', '肉禽蛋'], ['小青菜', 60, 'g', '蔬菜'], ['姜丝', 3, 'g', '调味料']],
    steps: ['大米加水煮成软粥。', '猪瘦肉切细丝，用姜丝和少许淀粉抓匀。', '粥煮至软烂后下肉丝煮 3 分钟，最后放青菜碎煮 1 分钟。'],
    tips: '肉丝先用淀粉抓一下更嫩；青菜最后放，颜色和营养都更好。'
  },
  {
    id: 's26', name: '虾仁小馄饨', course: 'staple', slots: ['breakfast'], stages: S2,
    tags: ['高蛋白', '补钙', '鲜甜'], kcal: 325, protein: 18, carbs: 36, fat: 12, time: 25,
    ingredients: [['馄饨皮', 10, '张', '谷物豆类'], ['虾仁', 60, 'g', '水产'], ['猪肉末', 30, 'g', '肉禽蛋'], ['小青菜', 40, 'g', '蔬菜'], ['姜末', 3, 'g', '调味料']],
    steps: ['虾仁去虾线剁碎，与猪肉末、姜末和少许盐拌匀。', '用馄饨皮包好，捏紧收口。', '水开后下馄饨，浮起后加半碗冷水，再次沸腾后放青菜煮 1 分钟。'],
    tips: '一次多包一些平铺冷冻，早餐不用现包。'
  },
  {
    id: 's27', name: '红枣玉米发糕', course: 'staple', slots: ['breakfast'], stages: ALL,
    tags: ['补血', '养胃', '手作'], kcal: 245, protein: 6, carbs: 50, fat: 2.5, time: 50,
    ingredients: [['玉米面', 50, 'g', '谷物豆类'], ['面粉', 30, 'g', '谷物豆类'], ['红枣', 4, '颗', '干货药材'], ['酵母', 2, 'g', '调味料']],
    steps: ['玉米面、面粉和酵母混合，加约 120ml 温水拌成面糊。', '红枣去核切碎，拌入面糊，发酵 30 分钟。', '倒入模具，大火蒸 20 分钟，焖 5 分钟后切块。'],
    tips: '玉米面比例高会略粗，喜欢细腻口感可以把玉米面减到 30g。'
  },
  {
    id: 's28', name: '鲜虾云吞面', course: 'staple', slots: ['breakfast'], stages: [1, 2, 3],
    tags: ['高蛋白', '补钙', '暖胃'], kcal: 380, protein: 22, carbs: 50, fat: 9, time: 20,
    ingredients: [['细面条', 60, 'g', '谷物豆类'], ['虾仁', 50, 'g', '水产'], ['馄饨皮', 6, '张', '谷物豆类'], ['小青菜', 50, 'g', '蔬菜'], ['鸡汤', 300, 'ml', '其他']],
    steps: ['虾仁切碎，用少许盐拌匀，包成小馄饨。', '鸡汤烧开，下面条煮至软烂，再下馄饨煮至浮起。', '放入小青菜烫熟，连汤盛出。'],
    tips: '可以提前包好馄饨冷冻，早上 10 分钟就能吃上。'
  },
  {
    id: 's29', name: '芝麻酱拌面', course: 'staple', slots: ['breakfast'], stages: S2,
    tags: ['补钙', '快手', '香浓'], kcal: 360, protein: 12, carbs: 52, fat: 12, time: 15,
    ingredients: [['细面条', 80, 'g', '谷物豆类'], ['芝麻酱', 15, 'g', '干货药材'], ['小青菜', 60, 'g', '蔬菜'], ['生抽', 5, 'g', '调味料'], ['香油', 3, 'g', '调味料']],
    steps: ['芝麻酱用温开水一点点澥开，加生抽和香油调匀。', '面条煮至软烂，小青菜烫熟。', '面条沥干，淋上芝麻酱汁拌匀，放上青菜。'],
    tips: '芝麻酱钙含量高，但热量也高，15g 左右刚好；可搭配一个水煮蛋。'
  },
  {
    id: 's30', name: '番茄鸡蛋面', course: 'staple', slots: ['breakfast'], stages: ALL,
    tags: ['开胃', '易消化', '家常'], kcal: 350, protein: 16, carbs: 52, fat: 9, time: 15,
    ingredients: [['细面条', 80, 'g', '谷物豆类'], ['鸡蛋', 1, '个', '肉禽蛋'], ['番茄', 120, 'g', '蔬菜'], ['小青菜', 50, 'g', '蔬菜'], ['食用油', 4, 'g', '调味料']],
    steps: ['番茄切小块，鸡蛋打散。', '热锅少油炒散鸡蛋盛出，下番茄炒出汁水。', '加 500ml 清水烧开，下面条煮软，放青菜和鸡蛋，少许盐调味。'],
    tips: '番茄炒出沙再加水，汤底更浓郁开胃。'
  },
  {
    id: 's31', name: '红薯糙米饭', course: 'staple', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['通便', '膳食纤维', '有饱腹感'], kcal: 320, protein: 7, carbs: 67, fat: 2, time: 40,
    ingredients: [['大米', 50, 'g', '谷物豆类'], ['糙米', 30, 'g', '谷物豆类'], ['红薯', 80, 'g', '蔬菜']],
    steps: ['糙米提前浸泡 2 小时，红薯去皮切块。', '与大米混合放入电饭煲，加水至正常刻度。', '煮熟后焖 10 分钟，轻轻拌匀。'],
    tips: '红薯会出水，煮饭时比平时少放一点水；容易胀气时红薯减半。'
  },
  {
    id: 's32', name: '紫菜饭团', course: 'staple', slots: ['breakfast', 'lunch'], stages: S3,
    tags: ['补碘', '快手', '方便'], kcal: 300, protein: 9, carbs: 55, fat: 5, time: 20, method: '拌',
    ingredients: [['大米', 70, 'g', '谷物豆类'], ['紫菜', 3, 'g', '水产'], ['鸡蛋', 1, '个', '肉禽蛋'], ['胡萝卜', 30, 'g', '蔬菜'], ['黑芝麻', 3, 'g', '干货药材']],
    steps: ['大米煮成软硬适中的米饭，放至温热。', '鸡蛋摊成蛋皮切丝，胡萝卜焯水切碎。', '米饭拌入黑芝麻和少许盐，包入蛋丝和胡萝卜，捏成饭团，外面裹紫菜。'],
    tips: '饭团适合带娃没空吃饭时垫肚子，搭配一杯温豆浆更完整。'
  },
  {
    id: 's33', name: '板栗鸡肉焖饭', course: 'staple', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['温补', '补蛋白', '香甜'], kcal: 430, protein: 22, carbs: 60, fat: 10, time: 45, method: '焖',
    ingredients: [['大米', 70, 'g', '谷物豆类'], ['鸡肉', 80, 'g', '肉禽蛋'], ['板栗', 50, 'g', '干货药材'], ['胡萝卜', 40, 'g', '蔬菜'], ['姜片', 2, '片', '调味料']],
    steps: ['鸡肉切小块焯水，板栗去壳，胡萝卜切丁。', '锅中少油炒香姜片和鸡肉，加入板栗、胡萝卜翻炒。', '与淘洗好的大米一起放入电饭煲，加水焖熟，拌匀后盛出。'],
    tips: '板栗偏温补，容易上火时减少用量；鸡肉换成鸡腿肉更嫩。'
  },
  {
    id: 's34', name: '豌豆虾仁焖饭', course: 'staple', slots: ['lunch', 'dinner'], stages: [2, 3, 4],
    tags: ['高蛋白', '补钙', '鲜香'], kcal: 400, protein: 20, carbs: 58, fat: 8, time: 45, method: '焖',
    ingredients: [['大米', 70, 'g', '谷物豆类'], ['虾仁', 60, 'g', '水产'], ['豌豆', 40, 'g', '蔬菜'], ['玉米粒', 30, 'g', '蔬菜'], ['胡萝卜', 30, 'g', '蔬菜']],
    steps: ['虾仁去虾线，用少许姜末腌 5 分钟。', '豌豆、玉米粒和胡萝卜丁略炒。', '与大米一起入电饭煲焖熟，最后 5 分钟铺上虾仁，焖至变色拌匀。'],
    tips: '虾仁最后放，口感更嫩；对海鲜过敏可换成鸡肉丁。'
  },
  {
    id: 's35', name: '鹰嘴豆杂粮饭', course: 'staple', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['植物蛋白', '控糖', '有饱腹感'], kcal: 340, protein: 12, carbs: 60, fat: 4, time: 50,
    ingredients: [['大米', 50, 'g', '谷物豆类'], ['藜麦', 20, 'g', '谷物豆类'], ['鹰嘴豆', 30, 'g', '谷物豆类'], ['小米', 20, 'g', '谷物豆类']],
    steps: ['鹰嘴豆提前浸泡 6 小时，藜麦淘洗去皂苷。', '所有谷物混合放入电饭煲，加水至正常刻度。', '煮熟后焖 10 分钟，用饭勺翻松。'],
    tips: '鹰嘴豆有嚼劲，第一次吃先少量；豆类容易胀气，慢慢增加比例。'
  },
  {
    id: 's36', name: '山药牛肉粥', course: 'staple', slots: ['breakfast'], stages: S2,
    tags: ['健脾', '补铁', '暖胃'], kcal: 310, protein: 18, carbs: 42, fat: 6, time: 40,
    ingredients: [['大米', 40, 'g', '谷物豆类'], ['牛肉末', 40, 'g', '肉禽蛋'], ['铁棍山药', 60, 'g', '蔬菜'], ['姜丝', 3, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['大米加水煮开，转小火煮 15 分钟。', '山药去皮切小丁，牛肉末焯水。', '把山药和牛肉放入粥中再煮 15 分钟，加姜丝和少许盐，撒葱花。'],
    tips: '山药切丁后泡清水防氧化；牛肉末焯水可以去腥和多余油脂。'
  },

  // ================= 主菜（v4 扩充） =================
  {
    id: 'm42', name: '蒜蓉粉丝蒸虾', course: 'main', slots: ['lunch', 'dinner'], stages: [2, 3, 4],
    tags: ['高蛋白', '补钙', '低脂'], kcal: 230, protein: 24, carbs: 14, fat: 8, time: 25, proteinType: 'shrimp',
    ingredients: [['鲜虾', 200, 'g', '水产'], ['粉丝', 30, 'g', '谷物豆类'], ['蒜', 4, '瓣', '调味料'], ['生抽', 5, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['粉丝用温水泡软，铺在盘底。', '鲜虾开背去虾线，摆在粉丝上。', '蒜末用少许油炒香，铺在虾上，淋生抽。', '水开后大火蒸 8 分钟，撒葱花即可。'],
    tips: '蒸虾时间不要太长，虾肉变白卷曲就熟了；对海鲜过敏者避开。'
  },
  {
    id: 'm43', name: '白灼虾', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['高蛋白', '低脂', '鲜甜'], kcal: 150, protein: 26, carbs: 1, fat: 3, time: 15, proteinType: 'shrimp', method: '灼',
    ingredients: [['鲜虾', 200, 'g', '水产'], ['姜片', 3, '片', '调味料'], ['小葱', 5, 'g', '蔬菜'], ['生抽', 5, 'g', '调味料']],
    steps: ['鲜虾剪去虾须，挑去虾线。', '锅中水加姜片和葱段烧开，放入鲜虾煮 2-3 分钟。', '虾身变红卷曲后捞出，蘸少许生抽食用。'],
    tips: '白灼能最大程度保留虾的鲜甜和蛋白质，蘸料清淡一点更好。'
  },
  {
    id: 'm44', name: '虾仁炒西兰花', course: 'main', slots: ['lunch', 'dinner'], stages: [1, 2, 3],
    tags: ['高蛋白', '补钙', '清爽'], kcal: 190, protein: 18, carbs: 8, fat: 9, time: 15, proteinType: 'shrimp',
    ingredients: [['虾仁', 100, 'g', '水产'], ['西兰花', 150, 'g', '蔬菜'], ['蒜', 2, '瓣', '调味料'], ['食用油', 4, 'g', '调味料']],
    steps: ['西兰花掰小朵，用淡盐水浸泡后焯水 1 分钟。', '虾仁去虾线，用姜片腌 5 分钟。', '热锅少油炒香蒜末，下虾仁炒至变色，再放西兰花翻炒，少许盐调味。'],
    tips: '西兰花焯水后过一下凉水，颜色更翠绿，口感也更脆。'
  },
  {
    id: 'm45', name: '虾仁玉米粒', course: 'main', slots: ['lunch', 'dinner'], stages: [2, 3, 4],
    tags: ['鲜甜', '低脂', '补钙'], kcal: 200, protein: 16, carbs: 16, fat: 8, time: 15, proteinType: 'shrimp',
    ingredients: [['虾仁', 100, 'g', '水产'], ['玉米粒', 100, 'g', '蔬菜'], ['胡萝卜', 40, 'g', '蔬菜'], ['豌豆', 30, 'g', '蔬菜'], ['食用油', 4, 'g', '调味料']],
    steps: ['虾仁去虾线，胡萝卜切小丁，豌豆和玉米粒洗净。', '热锅少油，下胡萝卜、豌豆和玉米粒翻炒 3 分钟。', '加入虾仁炒至变色，少许盐调味即可。'],
    tips: '颜色丰富的一道菜，没胃口时也能多吃两口；虾仁不要久炒。'
  },
  {
    id: 'm46', name: '三文鱼豆腐饼', course: 'main', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['补钙', '优质蛋白', '补脑'], kcal: 260, protein: 22, carbs: 8, fat: 16, time: 25, proteinType: 'fish', method: '煎',
    ingredients: [['三文鱼', 100, 'g', '水产'], ['豆腐', 80, 'g', '豆制品'], ['鸡蛋', 1, '个', '肉禽蛋'], ['淀粉', 10, 'g', '谷物豆类'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['三文鱼去皮去刺，剁成泥；豆腐压碎。', '与蛋液、淀粉、葱花和少许盐拌匀。', '平底锅刷薄油，舀入鱼泥压成小饼，小火煎至两面金黄。'],
    tips: '三文鱼油脂丰富，煎的时候少放油；一定要确认没有鱼刺。'
  },
  {
    id: 'm47', name: '香煎龙利鱼柳', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['高蛋白', '低脂', '无刺'], kcal: 200, protein: 26, carbs: 4, fat: 9, time: 20, proteinType: 'fish', method: '煎',
    ingredients: [['龙利鱼', 150, 'g', '水产'], ['淀粉', 8, 'g', '谷物豆类'], ['鸡蛋', 1, '个', '肉禽蛋'], ['食用油', 4, 'g', '调味料'], ['生抽', 3, 'g', '调味料']],
    steps: ['龙利鱼解冻后吸干水分，切成长条，用少许生抽腌 5 分钟。', '鱼柳先蘸蛋液，再裹一层薄淀粉。', '平底锅刷薄油，小火煎至两面金黄、内部熟透。'],
    tips: '龙利鱼几乎无刺，适合怕挑刺的妈妈；煎至用筷子能轻松戳透即可。'
  },
  {
    id: 'm48', name: '洋葱炒牛肉', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补铁', '高蛋白', '开胃'], kcal: 260, protein: 22, carbs: 10, fat: 14, time: 20, proteinType: 'beef',
    ingredients: [['牛里脊', 120, 'g', '肉禽蛋'], ['洋葱', 100, 'g', '蔬菜'], ['彩椒', 50, 'g', '蔬菜'], ['食用油', 5, 'g', '调味料'], ['生抽', 5, 'g', '调味料']],
    steps: ['牛里脊逆纹切薄片，用少许生抽和淀粉抓匀腌 10 分钟。', '洋葱和彩椒切块。', '热锅少油，下牛肉快速滑炒至变色盛出；再炒洋葱彩椒，倒回牛肉炒匀。'],
    tips: '牛肉逆着纹理切才嫩；全程大火快炒，避免肉质变老。'
  },
  {
    id: 'm49', name: '芹菜炒牛肉', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补铁', '膳食纤维', '清香'], kcal: 240, protein: 21, carbs: 8, fat: 13, time: 20, proteinType: 'beef',
    ingredients: [['牛里脊', 120, 'g', '肉禽蛋'], ['西芹', 120, 'g', '蔬菜'], ['胡萝卜', 30, 'g', '蔬菜'], ['食用油', 4, 'g', '调味料'], ['生抽', 5, 'g', '调味料']],
    steps: ['牛肉切薄片，用生抽和少许淀粉腌 10 分钟。', '西芹去筋切段，胡萝卜切片，焯水 1 分钟。', '热锅少油滑炒牛肉至变色，加入西芹和胡萝卜翻炒 2 分钟即可。'],
    tips: '西芹纤维较粗，切斜段并焯水后更好消化。'
  },
  {
    id: 'm50', name: '芦笋炒鸡柳', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['高蛋白', '低脂', '清爽'], kcal: 210, protein: 24, carbs: 6, fat: 10, time: 20, proteinType: 'chicken',
    ingredients: [['鸡胸肉', 120, 'g', '肉禽蛋'], ['芦笋', 120, 'g', '蔬菜'], ['彩椒', 40, 'g', '蔬菜'], ['食用油', 4, 'g', '调味料']],
    steps: ['鸡胸肉切条，用少许淀粉和盐抓匀。', '芦笋去老根切段，彩椒切条。', '热锅少油，下鸡柳炒至变白，加入芦笋和彩椒翻炒 3 分钟，少许盐调味。'],
    tips: '鸡胸肉容易柴，腌的时候加一点淀粉或蛋清能锁住水分。'
  },
  {
    id: 'm51', name: '莲藕炒鸡丁', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补蛋白', '健脾', '有嚼感'], kcal: 240, protein: 20, carbs: 16, fat: 11, time: 25, proteinType: 'chicken',
    ingredients: [['鸡腿', 120, 'g', '肉禽蛋'], ['莲藕', 100, 'g', '蔬菜'], ['胡萝卜', 40, 'g', '蔬菜'], ['食用油', 4, 'g', '调味料']],
    steps: ['鸡腿去骨切丁，用少许生抽和淀粉腌 10 分钟。', '莲藕和胡萝卜切丁，莲藕焯水 1 分钟。', '热锅少油炒鸡丁至变色，加入莲藕和胡萝卜丁翻炒 3 分钟，调味出锅。'],
    tips: '鸡腿肉比鸡胸更嫩；莲藕焯水后炒出来更爽脆。'
  },
  {
    id: 'm52', name: '鸡丝拌黄瓜', course: 'main', slots: ['breakfast', 'lunch', 'dinner'], stages: S3,
    tags: ['清爽', '高蛋白', '低脂'], kcal: 170, protein: 20, carbs: 5, fat: 8, time: 15, proteinType: 'chicken', method: '拌',
    ingredients: [['鸡胸肉', 100, 'g', '肉禽蛋'], ['黄瓜', 100, 'g', '蔬菜'], ['蒜', 2, '瓣', '调味料'], ['香油', 3, 'g', '调味料'], ['米醋', 5, 'g', '调味料']],
    steps: ['鸡胸肉冷水下锅，加姜片煮熟，放凉后撕成细丝。', '黄瓜切丝，蒜切末。', '鸡丝和黄瓜丝加蒜末、米醋、香油和少许盐拌匀。'],
    tips: '煮鸡胸的汤别倒，可以拿来煮青菜或面条，味道很鲜。'
  },
  {
    id: 'm53', name: '珍珠糯米丸子', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补蛋白', '软糯', '手作'], kcal: 330, protein: 17, carbs: 42, fat: 11, time: 45, proteinType: 'pork', method: '蒸',
    ingredients: [['猪肉末', 100, 'g', '肉禽蛋'], ['糯米', 40, 'g', '谷物豆类'], ['莲藕', 30, 'g', '蔬菜'], ['胡萝卜', 20, 'g', '蔬菜'], ['姜末', 3, 'g', '调味料']],
    steps: ['糯米提前浸泡 4 小时，沥干备用。', '猪肉末加莲藕碎、胡萝卜碎、姜末和少许盐，顺一个方向搅上劲。', '搓成小丸子，滚上一层糯米，摆入盘中。', '水开后蒸 20 分钟至糯米透明熟透。'],
    tips: '糯米不易消化，一次吃三四个即可；可以一次多做些冷冻。'
  },
  {
    id: 'm54', name: '白菜肉卷', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补蛋白', '清淡', '有蔬菜'], kcal: 230, protein: 18, carbs: 8, fat: 14, time: 40, proteinType: 'pork', method: '蒸',
    ingredients: [['猪肉末', 100, 'g', '肉禽蛋'], ['娃娃菜', 150, 'g', '蔬菜'], ['香菇', 30, 'g', '蔬菜'], ['胡萝卜', 30, 'g', '蔬菜'], ['淀粉', 5, 'g', '谷物豆类']],
    steps: ['娃娃菜叶整片焯软，沥干水分。', '肉末加香菇碎、胡萝卜碎、淀粉和少许盐拌匀。', '把肉馅放在菜叶上卷起，摆入盘中。', '水开后蒸 15 分钟，蒸出的汤汁勾薄芡淋回即可。'],
    tips: '菜叶焯软才好卷；一次多做一些，第二天蒸热照样好吃。'
  },
  {
    id: 'm55', name: '香菇肉末蒸豆腐', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补钙', '高蛋白', '嫩滑'], kcal: 240, protein: 20, carbs: 9, fat: 14, time: 30, proteinType: 'pork', method: '蒸',
    ingredients: [['豆腐', 150, 'g', '豆制品'], ['猪肉末', 60, 'g', '肉禽蛋'], ['香菇', 30, 'g', '蔬菜'], ['小葱', 5, 'g', '蔬菜'], ['生抽', 5, 'g', '调味料']],
    steps: ['豆腐切厚片摆入盘中。', '肉末加香菇碎和少许生抽拌匀，铺在豆腐上。', '水开后蒸 15 分钟，撒葱花，淋少许热油或香油。'],
    tips: '豆腐选嫩豆腐口感更滑；肉末铺薄一点更容易蒸熟。'
  },
  {
    id: 'm56', name: '木耳炒肉片', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补铁', '通便', '家常'], kcal: 230, protein: 18, carbs: 8, fat: 14, time: 20, proteinType: 'pork',
    ingredients: [['猪瘦肉', 100, 'g', '肉禽蛋'], ['干木耳', 5, 'g', '干货药材'], ['彩椒', 40, 'g', '蔬菜'], ['食用油', 5, 'g', '调味料']],
    steps: ['木耳提前泡发，撕成小朵，焯水 1 分钟。', '猪瘦肉切片，用少许生抽和淀粉腌 10 分钟。', '热锅少油炒肉片至变色，加入木耳和彩椒翻炒 2 分钟，调味出锅。'],
    tips: '木耳泡发不要超过 2 小时，现泡现用更安全。'
  },
  {
    id: 'm57', name: '丝瓜炒肉片', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['清热', '补蛋白', '清甜'], kcal: 210, protein: 17, carbs: 7, fat: 12, time: 20, proteinType: 'pork',
    ingredients: [['猪瘦肉', 100, 'g', '肉禽蛋'], ['丝瓜', 150, 'g', '蔬菜'], ['蒜', 2, '瓣', '调味料'], ['食用油', 4, 'g', '调味料']],
    steps: ['猪瘦肉切片，用少许淀粉和盐抓匀。', '丝瓜去皮切滚刀块。', '热锅少油炒香蒜末，下肉片炒至变色，加入丝瓜炒软，少许盐调味。'],
    tips: '丝瓜容易出水，炒到刚变软就好，汤水拌饭很鲜。'
  },
  {
    id: 'm58', name: '西葫芦炒蛋', course: 'main', slots: ['breakfast', 'lunch', 'dinner'], stages: ALL,
    tags: ['家常', '高蛋白', '清淡'], kcal: 190, protein: 14, carbs: 7, fat: 12, time: 12, proteinType: 'egg',
    ingredients: [['鸡蛋', 2, '个', '肉禽蛋'], ['西葫芦', 150, 'g', '蔬菜'], ['食用油', 5, 'g', '调味料']],
    steps: ['鸡蛋打散，西葫芦切片。', '热锅少油炒散鸡蛋盛出。', '下西葫芦炒软，倒回鸡蛋，少许盐调味。'],
    tips: '西葫芦不要炒太久，保持一点脆感更好吃。'
  },
  {
    id: 'm59', name: '虾皮蒸蛋', course: 'main', slots: ['breakfast', 'lunch'], stages: [1, 2, 3],
    tags: ['补钙', '高蛋白', '嫩滑'], kcal: 170, protein: 15, carbs: 2, fat: 11, time: 15, proteinType: 'egg', method: '蒸',
    ingredients: [['鸡蛋', 2, '个', '肉禽蛋'], ['虾皮', 5, 'g', '水产'], ['温水', 120, 'ml', '其他'], ['香油', 2, 'g', '调味料']],
    steps: ['虾皮用温水冲洗两遍，去除多余盐分。', '鸡蛋加温水打散，过筛去浮沫。', '蛋液倒入碗中，撒上虾皮，盖盘蒸 10 分钟，出锅淋香油。'],
    tips: '虾皮含盐高，记得先冲洗；对海鲜过敏者不要加。'
  },
  {
    id: 'm60', name: '洋葱炒蛋', course: 'main', slots: ['breakfast', 'lunch'], stages: ALL,
    tags: ['开胃', '高蛋白', '家常'], kcal: 200, protein: 13, carbs: 8, fat: 13, time: 12, proteinType: 'egg',
    ingredients: [['鸡蛋', 2, '个', '肉禽蛋'], ['洋葱', 100, 'g', '蔬菜'], ['食用油', 5, 'g', '调味料']],
    steps: ['洋葱切丝，鸡蛋打散。', '热锅少油炒散鸡蛋盛出。', '下洋葱炒至透明变软，倒回鸡蛋翻炒均匀，少许盐调味。'],
    tips: '洋葱炒软后甜味明显，怕辛辣可以多炒一会儿。'
  },
  {
    id: 'm61', name: '豆腐蒸蛋', course: 'main', slots: ['breakfast', 'lunch', 'dinner'], stages: ALL,
    tags: ['补钙', '高蛋白', '嫩滑'], kcal: 190, protein: 17, carbs: 5, fat: 12, time: 20, proteinType: 'egg', method: '蒸',
    ingredients: [['鸡蛋', 2, '个', '肉禽蛋'], ['豆腐', 100, 'g', '豆制品'], ['温水', 80, 'ml', '其他'], ['香油', 2, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['豆腐压成泥，鸡蛋加温水打散。', '豆腐泥与蛋液混合，过筛倒入碗中。', '盖盘水开后中小火蒸 12 分钟，出锅淋香油、撒葱花。'],
    tips: '豆腐和鸡蛋都是优质蛋白，口感嫩滑，产后第一周也很好入口。'
  },
  {
    id: 'm62', name: '腐竹烧木耳', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['植物蛋白', '补铁', '家常'], kcal: 220, protein: 16, carbs: 14, fat: 11, time: 30, proteinType: 'soy',
    ingredients: [['腐竹', 40, 'g', '豆制品'], ['干木耳', 5, 'g', '干货药材'], ['胡萝卜', 50, 'g', '蔬菜'], ['生抽', 5, 'g', '调味料'], ['食用油', 5, 'g', '调味料']],
    steps: ['腐竹提前用温水泡软，切段；木耳泡发撕小朵。', '胡萝卜切片，木耳焯水 1 分钟。', '热锅少油炒胡萝卜，加入腐竹和木耳，加生抽和少量水烧 5 分钟收汁。'],
    tips: '腐竹泡到中心变软即可，泡太久容易碎；豆制品容易胀气，适量食用。'
  },
  {
    id: 'm63', name: '香煎豆腐', course: 'main', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补钙', '植物蛋白', '外酥里嫩'], kcal: 230, protein: 15, carbs: 7, fat: 16, time: 20, proteinType: 'soy', method: '煎',
    ingredients: [['豆腐', 200, 'g', '豆制品'], ['淀粉', 10, 'g', '谷物豆类'], ['食用油', 6, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜'], ['生抽', 5, 'g', '调味料']],
    steps: ['豆腐切成厚片，用厨房纸吸干表面水分。', '两面薄薄拍一层淀粉。', '平底锅少油，中小火煎至两面金黄，淋少许生抽，撒葱花。'],
    tips: '豆腐吸干水分再煎，不容易粘锅也更省油。'
  },
  {
    id: 'm64', name: '凉拌豆腐皮', course: 'main', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['植物蛋白', '清爽', '快手'], kcal: 180, protein: 15, carbs: 7, fat: 11, time: 10, proteinType: 'soy', method: '拌',
    ingredients: [['豆腐皮', 100, 'g', '豆制品'], ['黄瓜', 80, 'g', '蔬菜'], ['胡萝卜', 30, 'g', '蔬菜'], ['香油', 3, 'g', '调味料'], ['米醋', 5, 'g', '调味料']],
    steps: ['豆腐皮切丝，用开水焯 1 分钟，捞出沥干。', '黄瓜和胡萝卜切丝，胡萝卜焯水。', '所有食材加米醋、香油和少许盐拌匀。'],
    tips: '豆腐皮是浓缩的豆制品，蛋白质高但热量也不低，一小盘刚好。'
  },
  {
    id: 'm65', name: '杏鲍菇炒彩椒', course: 'main', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['素食', '低脂', '鲜香'], kcal: 140, protein: 5, carbs: 14, fat: 7, time: 15, proteinType: 'veg',
    ingredients: [['杏鲍菇', 150, 'g', '蔬菜'], ['彩椒', 80, 'g', '蔬菜'], ['洋葱', 50, 'g', '蔬菜'], ['食用油', 5, 'g', '调味料']],
    steps: ['杏鲍菇用手撕成条，彩椒和洋葱切丝。', '热锅少油，下杏鲍菇煸炒至变软出水。', '加入彩椒和洋葱翻炒 2 分钟，少许盐调味。'],
    tips: '杏鲍菇撕成条比刀切更容易入味，口感也更有嚼劲。'
  },

  // ================= 蔬菜（v4 扩充） =================
  {
    id: 'v18', name: '白灼菜心', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补钙', '清淡', '爽口'], kcal: 70, protein: 3, carbs: 8, fat: 3, time: 10, method: '灼',
    ingredients: [['菜心', 200, 'g', '蔬菜'], ['蒜', 2, '瓣', '调味料'], ['生抽', 5, 'g', '调味料'], ['食用油', 3, 'g', '调味料']],
    steps: ['菜心洗净，根部较粗的剖开。', '水开后加少许盐和油，放入菜心焯 1 分钟。', '捞出摆盘，淋少许生抽，撒上蒜末，浇一点热油。'],
    tips: '焯水时加几滴油，菜心颜色更翠绿；根部先入水会更均匀。'
  },
  {
    id: 'v19', name: '蒜蓉油麦菜', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['通便', '清爽', '快手'], kcal: 80, protein: 2, carbs: 6, fat: 5, time: 10,
    ingredients: [['油麦菜', 200, 'g', '蔬菜'], ['蒜', 3, '瓣', '调味料'], ['食用油', 4, 'g', '调味料']],
    steps: ['油麦菜洗净切段，蒜切末。', '热锅少油炒香蒜末。', '下油麦菜大火快炒至变软，少许盐调味。'],
    tips: '油麦菜很容易熟，大火快炒 1 分钟即可，久炒会发黄。'
  },
  {
    id: 'v20', name: '清炒豆苗', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['维C', '清爽', '低脂'], kcal: 70, protein: 4, carbs: 7, fat: 3, time: 10,
    ingredients: [['豆苗', 200, 'g', '蔬菜'], ['蒜', 2, '瓣', '调味料'], ['食用油', 3, 'g', '调味料']],
    steps: ['豆苗洗净沥干，蒜切片。', '热锅少油炒香蒜片。', '下豆苗快速翻炒至断生，少许盐调味。'],
    tips: '豆苗很嫩，洗净后一定要沥干，避免下锅溅油。'
  },
  {
    id: 'v21', name: '清炒苋菜', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补铁', '补钙', '时令'], kcal: 80, protein: 4, carbs: 7, fat: 4, time: 10,
    ingredients: [['苋菜', 200, 'g', '蔬菜'], ['蒜', 2, '瓣', '调味料'], ['食用油', 4, 'g', '调味料']],
    steps: ['苋菜择洗干净，蒜切末。', '热锅少油炒香蒜末。', '下苋菜翻炒至软塌出汁，少许盐调味。'],
    tips: '红苋菜汁水会把米饭染红，拌饭很好看；铁含量在绿叶菜里较突出。'
  },
  {
    id: 'v22', name: '蒜蓉空心菜', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['通便', '清爽', '快手'], kcal: 80, protein: 3, carbs: 7, fat: 5, time: 10,
    ingredients: [['空心菜', 200, 'g', '蔬菜'], ['蒜', 3, '瓣', '调味料'], ['食用油', 4, 'g', '调味料']],
    steps: ['空心菜洗净切段，菜梗和菜叶分开。', '热锅少油炒香蒜末，先下菜梗炒 1 分钟。', '再下菜叶大火快炒，少许盐调味。'],
    tips: '菜梗先炒、菜叶后放，成熟度更一致。'
  },
  {
    id: 'v23', name: '清炒芥蓝', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补钙', '爽脆', '低脂'], kcal: 80, protein: 4, carbs: 8, fat: 3, time: 12,
    ingredients: [['芥蓝', 200, 'g', '蔬菜'], ['蒜', 2, '瓣', '调味料'], ['食用油', 3, 'g', '调味料']],
    steps: ['芥蓝削去老皮，切段，粗梗剖开。', '水开后焯 1 分钟，捞出沥干。', '热锅少油炒香蒜末，下芥蓝翻炒 1 分钟，少许盐调味。'],
    tips: '芥蓝略带苦味，焯水后苦味会减轻，搭配蒜蓉更香。'
  },
  {
    id: 'v24', name: '荷塘小炒', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['健脾', '爽脆', '配色好看'], kcal: 110, protein: 3, carbs: 18, fat: 3, time: 15,
    ingredients: [['莲藕', 100, 'g', '蔬菜'], ['干木耳', 4, 'g', '干货药材'], ['荷兰豆', 60, 'g', '蔬菜'], ['胡萝卜', 40, 'g', '蔬菜'], ['食用油', 4, 'g', '调味料']],
    steps: ['莲藕和胡萝卜切片，木耳泡发撕小朵，荷兰豆去筋。', '所有食材焯水 1 分钟，捞出沥干。', '热锅少油，下全部食材翻炒 2 分钟，少许盐调味。'],
    tips: '先焯后炒能缩短时间，蔬菜颜色也更漂亮。'
  },
  {
    id: 'v25', name: '南瓜蒸百合', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['润燥', '养胃', '清甜'], kcal: 100, protein: 3, carbs: 21, fat: 0.5, time: 30, method: '蒸',
    ingredients: [['南瓜', 180, 'g', '蔬菜'], ['百合', 40, 'g', '蔬菜'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['南瓜去皮切厚片，百合掰开洗净。', '南瓜摆盘，百合放在上面，撒枸杞。', '水开后蒸 15 分钟至南瓜软糯。'],
    tips: '南瓜和百合都自带清甜，不用加糖；百合偏凉润，脾胃虚寒时少量。'
  },
  {
    id: 'v26', name: '蒜蓉蒸茄子', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['通便', '低脂', '软糯'], kcal: 90, protein: 3, carbs: 12, fat: 4, time: 20, method: '蒸',
    ingredients: [['茄子', 200, 'g', '蔬菜'], ['蒜', 4, '瓣', '调味料'], ['生抽', 5, 'g', '调味料'], ['香油', 2, 'g', '调味料']],
    steps: ['茄子切长条，摆入盘中。', '水开后蒸 12 分钟至软。', '蒜末用少许热油炒香，加生抽调成酱汁，淋在茄子上。'],
    tips: '蒸茄子比油炸省油很多，软糯入味，适合产后控制油脂。'
  },
  {
    id: 'v27', name: '凉拌黄瓜', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['清爽', '补水', '快手'], kcal: 50, protein: 1.5, carbs: 6, fat: 2.5, time: 10, method: '拌',
    ingredients: [['黄瓜', 200, 'g', '蔬菜'], ['蒜', 2, '瓣', '调味料'], ['米醋', 6, 'g', '调味料'], ['香油', 2, 'g', '调味料']],
    steps: ['黄瓜洗净拍碎，切小段。', '蒜切末。', '加米醋、香油和少许盐拌匀，静置 5 分钟更入味。'],
    tips: '黄瓜性凉，从冰箱拿出来先放至室温，或用温水略冲一下。'
  },
  {
    id: 'v28', name: '凉拌木耳', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补铁', '通便', '爽口'], kcal: 70, protein: 2, carbs: 9, fat: 3, time: 15, method: '拌',
    ingredients: [['干木耳', 8, 'g', '干货药材'], ['彩椒', 40, 'g', '蔬菜'], ['蒜', 2, '瓣', '调味料'], ['米醋', 6, 'g', '调味料'], ['香油', 2, 'g', '调味料']],
    steps: ['木耳泡发撕小朵，焯水 2 分钟，捞出过凉。', '彩椒切丝，蒜切末。', '所有食材加米醋、香油和少许盐拌匀。'],
    tips: '木耳泡发不超过 2 小时，焯熟再凉拌，不要生吃。'
  },
  {
    id: 'v29', name: '蒜蓉豇豆', course: 'veg', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['通便', '家常', '有嚼感'], kcal: 90, protein: 4, carbs: 10, fat: 4, time: 20,
    ingredients: [['豇豆', 200, 'g', '蔬菜'], ['蒜', 3, '瓣', '调味料'], ['食用油', 4, 'g', '调味料']],
    steps: ['豇豆去两头，切段，洗净沥干。', '热锅少油炒香蒜末，下豇豆翻炒。', '加少量水焖 3 分钟，确认完全熟透后加盐调味。'],
    tips: '豇豆必须彻底炒熟，避免生豆角引起恶心腹泻等不适。'
  },
  {
    id: 'v30', name: '番茄炒菜花', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['维C', '清爽', '家常'], kcal: 90, protein: 3, carbs: 10, fat: 4, time: 15,
    ingredients: [['菜花', 180, 'g', '蔬菜'], ['番茄', 120, 'g', '蔬菜'], ['食用油', 4, 'g', '调味料']],
    steps: ['菜花掰小朵，焯水 1 分钟；番茄切块。', '热锅少油，下番茄炒出汁。', '加入菜花翻炒 2 分钟，少许盐调味。'],
    tips: '番茄的酸味能盖住菜花的生味，没胃口时很开胃。'
  },
  {
    id: 'v31', name: '清炒紫甘蓝', course: 'veg', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['花青素', '爽脆', '低脂'], kcal: 70, protein: 2, carbs: 9, fat: 3, time: 10,
    ingredients: [['紫甘蓝', 180, 'g', '蔬菜'], ['蒜', 2, '瓣', '调味料'], ['米醋', 5, 'g', '调味料'], ['食用油', 3, 'g', '调味料']],
    steps: ['紫甘蓝切细丝，蒜切片。', '热锅少油炒香蒜片。', '下紫甘蓝大火快炒，出锅前淋一点米醋，少许盐调味。'],
    tips: '加一点醋能帮助保持紫色，炒的时间越短越脆。'
  },
  {
    id: 'v32', name: '清炒生菜', course: 'veg', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['清爽', '低脂', '快手'], kcal: 60, protein: 2, carbs: 5, fat: 4, time: 8,
    ingredients: [['生菜', 200, 'g', '蔬菜'], ['蒜', 2, '瓣', '调味料'], ['食用油', 3, 'g', '调味料']],
    steps: ['生菜洗净掰大块，沥干水分。', '热锅少油炒香蒜末。', '下生菜大火快炒 30 秒至变软，少许盐调味。'],
    tips: '生菜水分多，洗完沥干再炒，避免变成一锅水。'
  },

  // ================= 汤羹（v4 扩充） =================
  {
    id: 'p29', name: '虾皮紫菜汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补钙', '补碘', '快手'], kcal: 60, protein: 5, carbs: 4, fat: 3, time: 10, proteinType: 'egg', method: '煮',
    ingredients: [['虾皮', 8, 'g', '水产'], ['紫菜', 3, 'g', '水产'], ['鸡蛋', 1, '个', '肉禽蛋'], ['香油', 2, 'g', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['虾皮冲洗两遍，紫菜撕小片。', '锅中加 400ml 清水烧开，放入虾皮煮 2 分钟。', '淋入蛋液煮成蛋花，放入紫菜，关火淋香油、撒葱花。'],
    tips: '虾皮和紫菜都带咸味，基本不用额外加盐。'
  },
  {
    id: 'p30', name: '番茄鸡蛋汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['开胃', '高蛋白', '家常'], kcal: 110, protein: 8, carbs: 6, fat: 6, time: 15, proteinType: 'egg', method: '煮',
    ingredients: [['番茄', 150, 'g', '蔬菜'], ['鸡蛋', 1, '个', '肉禽蛋'], ['小葱', 5, 'g', '蔬菜'], ['香油', 2, 'g', '调味料']],
    steps: ['番茄切小块，鸡蛋打散。', '锅中少油炒番茄至出汁，加 500ml 清水烧开。', '淋入蛋液煮成蛋花，加少许盐，淋香油撒葱花。'],
    tips: '番茄先炒再煮，汤色红亮、味道更浓。'
  },
  {
    id: 'p31', name: '青菜豆腐汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补钙', '清淡', '易消化'], kcal: 100, protein: 8, carbs: 6, fat: 5, time: 15, proteinType: 'soy', method: '煮',
    ingredients: [['豆腐', 120, 'g', '豆制品'], ['小青菜', 100, 'g', '蔬菜'], ['姜片', 2, '片', '调味料'], ['香油', 2, 'g', '调味料']],
    steps: ['豆腐切小块，小青菜洗净。', '锅中加 500ml 清水和姜片烧开，放豆腐煮 5 分钟。', '放入青菜煮 1 分钟，少许盐调味，淋香油。'],
    tips: '豆腐先煮能让汤更白；青菜最后放，保持翠绿。'
  },
  {
    id: 'p32', name: '萝卜羊肉汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['温补', '暖身', '补铁'], kcal: 260, protein: 22, carbs: 8, fat: 15, time: 70, proteinType: 'mutton',
    ingredients: [['羊肉', 120, 'g', '肉禽蛋'], ['白萝卜', 150, 'g', '蔬菜'], ['姜片', 3, '片', '调味料'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['羊肉切块冷水下锅焯水，撇去浮沫。', '加姜片和热水，小火炖 40 分钟。', '放入白萝卜块再炖 20 分钟，加枸杞和少许盐。'],
    tips: '羊肉偏温补，体质偏热或容易上火时少吃；汤面浮油记得撇掉。'
  },
  {
    id: 'p33', name: '虫草花鸡汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['滋补', '增强免疫', '鲜香'], kcal: 250, protein: 22, carbs: 8, fat: 13, time: 70, proteinType: 'chicken',
    ingredients: [['鸡肉', 150, 'g', '肉禽蛋'], ['虫草花', 15, 'g', '干货药材'], ['红枣', 3, '颗', '干货药材'], ['姜片', 3, '片', '调味料']],
    steps: ['鸡肉焯水，虫草花冲洗干净，红枣去核。', '所有食材加姜片和清水，大火煮开转小火炖 50 分钟。', '出锅前加少许盐调味。'],
    tips: '虫草花不是药材，是菌菇类食材，口感脆嫩；汤和肉都要吃。'
  },
  {
    id: 'p34', name: '茶树菇排骨汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['健脾', '补蛋白', '鲜香'], kcal: 280, protein: 20, carbs: 10, fat: 17, time: 80, proteinType: 'pork',
    ingredients: [['猪排骨', 150, 'g', '肉禽蛋'], ['茶树菇', 20, 'g', '干货药材'], ['胡萝卜', 60, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['排骨焯水，茶树菇提前泡发洗净。', '排骨加姜片和热水炖 40 分钟。', '放入茶树菇和胡萝卜再炖 25 分钟，少许盐调味。'],
    tips: '茶树菇的香味很浓，泡发的水沉淀后可以一起炖，别浪费。'
  },
  {
    id: 'p35', name: '黄豆排骨汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补钙', '植物蛋白', '香浓'], kcal: 300, protein: 20, carbs: 12, fat: 18, time: 80, proteinType: 'pork',
    ingredients: [['猪排骨', 150, 'g', '肉禽蛋'], ['黄豆', 30, 'g', '谷物豆类'], ['姜片', 3, '片', '调味料'], ['小葱', 5, 'g', '蔬菜']],
    steps: ['黄豆提前浸泡 4 小时，排骨焯水。', '排骨、黄豆和姜片加足量热水，小火炖 60 分钟。', '出锅前加少许盐，撒葱花。'],
    tips: '黄豆容易胀气，第一次喝先少量；汤和豆子一起吃营养更完整。'
  },
  {
    id: 'p36', name: '海带牛肉汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['补铁', '补碘', '鲜香'], kcal: 240, protein: 22, carbs: 8, fat: 12, time: 70, proteinType: 'beef',
    ingredients: [['牛腩', 120, 'g', '肉禽蛋'], ['海带', 50, 'g', '水产'], ['姜片', 3, '片', '调味料']],
    steps: ['牛腩切块焯水，海带洗净切条。', '牛腩加姜片和热水炖 40 分钟。', '放入海带再炖 20 分钟，少许盐调味。'],
    tips: '海带含碘丰富，甲状腺功能异常者请遵医嘱；汤面浮油撇掉更清爽。'
  },
  {
    id: 'p37', name: '丝瓜瘦肉汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['清热', '补蛋白', '清甜'], kcal: 150, protein: 14, carbs: 6, fat: 7, time: 20, proteinType: 'pork', method: '煮',
    ingredients: [['猪瘦肉', 80, 'g', '肉禽蛋'], ['丝瓜', 150, 'g', '蔬菜'], ['姜片', 2, '片', '调味料']],
    steps: ['猪瘦肉切薄片，用少许淀粉抓匀；丝瓜去皮切块。', '锅中加姜片和清水烧开，下肉片煮 2 分钟。', '放入丝瓜煮 3 分钟，少许盐调味。'],
    tips: '丝瓜清甜，肉片嫩滑，是夏天月子餐里很清爽的一道汤。'
  },
  {
    id: 'p38', name: '菠菜猪肝汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补铁', '补血', '快手'], kcal: 150, protein: 14, carbs: 5, fat: 7, time: 15, proteinType: 'pork', method: '煮',
    ingredients: [['猪肝', 50, 'g', '肉禽蛋'], ['菠菜', 100, 'g', '蔬菜'], ['姜丝', 3, 'g', '调味料'], ['香油', 2, 'g', '调味料']],
    steps: ['猪肝切薄片，用清水浸泡 20 分钟去血水，焯水后捞出。', '锅中加姜丝和清水烧开，放猪肝煮 2 分钟。', '菠菜焯水后放入汤中，少许盐调味，淋香油。'],
    tips: '猪肝每周吃 1-2 次即可；菠菜先焯水去除草酸。'
  },
  {
    id: 'p39', name: '番茄金针菇牛肉汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S3,
    tags: ['补铁', '开胃', '鲜香'], kcal: 210, protein: 20, carbs: 10, fat: 10, time: 30, proteinType: 'beef',
    ingredients: [['牛里脊', 100, 'g', '肉禽蛋'], ['番茄', 150, 'g', '蔬菜'], ['金针菇', 80, 'g', '蔬菜'], ['姜片', 2, '片', '调味料']],
    steps: ['牛里脊切薄片，用少许淀粉抓匀；番茄切块，金针菇去根。', '锅中少油炒番茄出汁，加姜片和 600ml 清水烧开。', '放入金针菇煮 3 分钟，再下牛肉片煮至变色，少许盐调味。'],
    tips: '牛肉片最后放，煮到刚变色就关火，口感最嫩。'
  },
  {
    id: 'p40', name: '虾仁豆腐汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['补钙', '高蛋白', '清淡'], kcal: 150, protein: 16, carbs: 5, fat: 7, time: 20, proteinType: 'shrimp', method: '煮',
    ingredients: [['虾仁', 80, 'g', '水产'], ['豆腐', 120, 'g', '豆制品'], ['小青菜', 60, 'g', '蔬菜'], ['姜片', 2, '片', '调味料']],
    steps: ['虾仁去虾线，豆腐切小块。', '锅中加姜片和清水烧开，放豆腐煮 5 分钟。', '加入虾仁煮 2 分钟，放青菜煮 1 分钟，少许盐调味。'],
    tips: '虾仁和豆腐都是优质蛋白，汤清味鲜，适合晚餐。'
  },
  {
    id: 'p41', name: '莲藕红枣汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['补血', '润燥', '清甜'], kcal: 120, protein: 3, carbs: 26, fat: 0.5, time: 40, proteinType: 'veg',
    ingredients: [['莲藕', 150, 'g', '蔬菜'], ['红枣', 4, '颗', '干货药材'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['莲藕去皮切块，红枣去核。', '加 600ml 清水煮开，转小火炖 25 分钟。', '放入枸杞再煮 5 分钟，可不加糖直接喝。'],
    tips: '莲藕选粉藕更适合炖汤，口感绵软；恶露量多时红枣适量。'
  },
  {
    id: 'p42', name: '银耳雪梨汤', course: 'soup', slots: ['lunch', 'dinner'], stages: ALL,
    tags: ['润燥', '补水', '清甜'], kcal: 90, protein: 1, carbs: 22, fat: 0.2, time: 45, proteinType: 'veg',
    ingredients: [['干银耳', 6, 'g', '干货药材'], ['雪梨', 150, 'g', '水果'], ['枸杞', 3, 'g', '干货药材'], ['冰糖', 3, 'g', '调味料']],
    steps: ['银耳泡发撕小朵，雪梨去皮切块。', '银耳加 600ml 清水小火炖 30 分钟至出胶。', '放入雪梨和冰糖再煮 10 分钟，撒枸杞。'],
    tips: '嗓子干、空气干燥时可以常喝；血糖偏高时不加冰糖。'
  },
  {
    id: 'p43', name: '栗子莲藕排骨汤', course: 'soup', slots: ['lunch', 'dinner'], stages: S2,
    tags: ['温补', '健脾', '香浓'], kcal: 300, protein: 20, carbs: 20, fat: 17, time: 75, proteinType: 'pork',
    ingredients: [['猪排骨', 150, 'g', '肉禽蛋'], ['板栗', 50, 'g', '干货药材'], ['莲藕', 100, 'g', '蔬菜'], ['姜片', 3, '片', '调味料']],
    steps: ['排骨焯水，板栗去壳，莲藕切块。', '排骨加姜片和热水炖 40 分钟。', '放入板栗和莲藕再炖 25 分钟，少许盐调味。'],
    tips: '板栗和莲藕都偏粉糯，汤会带自然甜味；喝汤记得吃肉。'
  },

  // ================= 加餐（v4 扩充） =================
  {
    id: 'k21', name: '藕粉桂花羹', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: ALL,
    tags: ['养胃', '润燥', '快手'], kcal: 120, protein: 1, carbs: 27, fat: 0.3, time: 10, method: '冲调',
    ingredients: [['藕粉', 25, 'g', '干货药材'], ['桂花', 2, 'g', '调味料'], ['温水', 200, 'ml', '其他']],
    steps: ['藕粉先用少量凉水化开，搅匀无颗粒。', '冲入刚烧开的沸水，一边冲一边快速搅拌至透明浓稠。', '撒上桂花，温热食用。'],
    tips: '一定要用沸水才能冲熟；血糖偏高时不加糖，桂花的香气就足够了。'
  },
  {
    id: 'k22', name: '赤小豆薏米水', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['消肿', '利水', '清淡'], kcal: 60, protein: 2, carbs: 11, fat: 0.3, time: 50,
    ingredients: [['赤小豆', 25, 'g', '谷物豆类'], ['薏米', 20, 'g', '谷物豆类']],
    steps: ['赤小豆和薏米提前浸泡 3 小时。', '加 600ml 清水煮开，转小火煮 40 分钟。', '滤出汤水，温热饮用，豆子也可以吃掉。'],
    tips: '偏利水渗湿，产后水肿明显时可以喝；恶露量多或体质偏寒时少量。'
  },
  {
    id: 'k23', name: '红枣枸杞豆浆', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: ALL,
    tags: ['补血', '植物蛋白', '香浓'], kcal: 160, protein: 7, carbs: 24, fat: 4, time: 25,
    ingredients: [['黄豆', 30, 'g', '谷物豆类'], ['红枣', 3, '颗', '干货药材'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['黄豆提前浸泡 4 小时，红枣去核。', '所有食材放入豆浆机，加 400ml 清水。', '选择豆浆模式，打好后趁温热喝。'],
    tips: '豆浆一定要彻底煮熟；豆类容易胀气，第一次喝先少量。'
  },
  {
    id: 'k24', name: '花生核桃露', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: ALL,
    tags: ['补脑', '润燥', '香浓'], kcal: 220, protein: 7, carbs: 14, fat: 16, time: 15,
    ingredients: [['花生', 20, 'g', '干货药材'], ['核桃', 15, 'g', '干货药材'], ['牛奶', 150, 'ml', '奶制品']],
    steps: ['花生和核桃小火炒香，放凉后搓去外皮。', '放入料理机，加牛奶打成细腻的浆。', '倒入锅中小火加热至微温，边加热边搅拌。'],
    tips: '坚果热量较高，一小杯就够；对坚果过敏者不要尝试。'
  },
  {
    id: 'k25', name: '紫薯燕麦饼', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S3,
    tags: ['通便', '有饱腹感', '手作'], kcal: 200, protein: 6, carbs: 36, fat: 4, time: 20, method: '煎',
    ingredients: [['紫薯', 120, 'g', '蔬菜'], ['即食燕麦', 25, 'g', '谷物豆类'], ['鸡蛋', 1, '个', '肉禽蛋'], ['面粉', 10, 'g', '谷物豆类']],
    steps: ['紫薯蒸熟压成泥，加入燕麦、鸡蛋和面粉拌匀。', '手上沾水，把紫薯泥压成小饼。', '平底锅刷薄油，小火煎至两面微黄。'],
    tips: '紫薯本身有甜味，不用加糖；燕麦让口感更有嚼劲。'
  },
  {
    id: 'k26', name: '香蕉燕麦饼', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['通便', '快手', '香甜'], kcal: 190, protein: 6, carbs: 35, fat: 4, time: 15, method: '煎',
    ingredients: [['香蕉', 100, 'g', '水果'], ['即食燕麦', 25, 'g', '谷物豆类'], ['鸡蛋', 1, '个', '肉禽蛋']],
    steps: ['香蕉压成泥，加入燕麦和鸡蛋拌匀。', '静置 5 分钟让燕麦吸水。', '平底锅刷薄油，舀入面糊摊成小饼，小火煎至两面金黄。'],
    tips: '熟透的香蕉甜度高，完全不用加糖；当早餐主食也很合适。'
  },
  {
    id: 'k27', name: '南瓜蒸糕', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: ALL,
    tags: ['养胃', '香甜', '手作'], kcal: 180, protein: 5, carbs: 38, fat: 1.5, time: 35, method: '蒸',
    ingredients: [['南瓜', 120, 'g', '蔬菜'], ['面粉', 40, 'g', '谷物豆类'], ['糯米粉', 15, 'g', '谷物豆类'], ['红枣', 2, '颗', '干货药材']],
    steps: ['南瓜蒸熟压泥，红枣去核切碎。', '加入面粉和糯米粉拌成稠糊，拌入红枣碎。', '倒入模具，水开后蒸 20 分钟，放温后切块。'],
    tips: '加了糯米粉口感更软糯，但不好消化，一次吃一两块即可。'
  },
  {
    id: 'k28', name: '红枣玉米饼', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['补血', '香甜', '手作'], kcal: 210, protein: 5, carbs: 42, fat: 3, time: 20, method: '煎',
    ingredients: [['玉米面', 40, 'g', '谷物豆类'], ['面粉', 20, 'g', '谷物豆类'], ['红枣', 3, '颗', '干货药材'], ['鸡蛋', 1, '个', '肉禽蛋']],
    steps: ['红枣去核切碎，与玉米面、面粉、鸡蛋混合。', '加适量温水拌成能流动的面糊。', '平底锅刷薄油，舀入面糊摊成小饼，小火煎至两面金黄。'],
    tips: '玉米面偏粗，加一点面粉口感更松软；配一杯温牛奶就是完整加餐。'
  },
  {
    id: 'k29', name: '牛奶炖蛋', course: 'snack', slots: ['morningSnack', 'nightSnack'], stages: ALL,
    tags: ['补钙', '高蛋白', '嫩滑'], kcal: 190, protein: 11, carbs: 14, fat: 10, time: 20, method: '蒸',
    ingredients: [['鸡蛋', 1, '个', '肉禽蛋'], ['牛奶', 150, 'ml', '奶制品'], ['红枣', 2, '颗', '干货药材']],
    steps: ['鸡蛋打散，加入温牛奶搅匀，过筛去浮沫。', '红枣去核切碎，撒在蛋液上。', '盖盘，水开后中小火蒸 12 分钟，焖 2 分钟。'],
    tips: '牛奶不要煮沸，温热即可；乳糖不耐受可换无乳糖牛奶。'
  },
  {
    id: 'k30', name: '木瓜银耳羹', course: 'snack', slots: ['afternoonSnack', 'nightSnack'], stages: S2,
    tags: ['润燥', '清甜', '补水'], kcal: 100, protein: 2, carbs: 22, fat: 0.3, time: 45,
    ingredients: [['干银耳', 5, 'g', '干货药材'], ['木瓜', 120, 'g', '水果'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['银耳泡发撕小朵，木瓜去皮去籽切块。', '银耳加 600ml 清水小火炖 30 分钟至出胶。', '放入木瓜再煮 10 分钟，撒枸杞。'],
    tips: '木瓜的清甜和银耳的胶质很搭；不加糖也很好喝。'
  },
  {
    id: 'k31', name: '蒸橙子', course: 'snack', slots: ['morningSnack', 'afternoonSnack', 'nightSnack'], stages: ALL,
    tags: ['润燥', '维C', '清甜'], kcal: 80, protein: 1, carbs: 19, fat: 0.2, time: 15, method: '蒸',
    ingredients: [['橙子', 200, 'g', '水果'], ['枸杞', 2, 'g', '干货药材']],
    steps: ['橙子洗净，顶部切开一小块，果肉上划几刀。', '放上枸杞，盖上橙子盖。', '水开后蒸 10 分钟，连果肉带汁一起吃掉。'],
    tips: '嗓子干痒时可以试试；如果咳嗽持续或发热，请及时就医。'
  },
  {
    id: 'k32', name: '核桃红枣糕', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['补脑', '补血', '手作'], kcal: 220, protein: 5, carbs: 36, fat: 7, time: 35, method: '蒸',
    ingredients: [['红枣', 5, '颗', '干货药材'], ['核桃', 15, 'g', '干货药材'], ['面粉', 35, 'g', '谷物豆类'], ['鸡蛋', 1, '个', '肉禽蛋']],
    steps: ['红枣去核切碎，核桃掰成小碎。', '鸡蛋打散，加入面粉、红枣和核桃拌匀，加少量温水调成稠糊。', '倒入模具，水开后蒸 20 分钟，放温切块。'],
    tips: '红枣和核桃都自带甜香，不用加糖；坚果过敏者去掉核桃。'
  },
  {
    id: 'k33', name: '紫薯银耳羹', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['通便', '润燥', '花青素'], kcal: 130, protein: 2, carbs: 29, fat: 0.4, time: 50,
    ingredients: [['紫薯', 100, 'g', '蔬菜'], ['干银耳', 5, 'g', '干货药材'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['银耳泡发撕小朵，紫薯去皮切小丁。', '银耳加 600ml 清水小火炖 30 分钟。', '加入紫薯再煮 15 分钟，撒枸杞。'],
    tips: '紫薯煮久会掉色，汤变成淡淡的紫色是正常的。'
  },
  {
    id: 'k34', name: '山药牛奶糊', course: 'snack', slots: ['morningSnack', 'nightSnack'], stages: ALL,
    tags: ['健脾', '补钙', '温润'], kcal: 180, protein: 6, carbs: 30, fat: 5, time: 15,
    ingredients: [['铁棍山药', 100, 'g', '蔬菜'], ['牛奶', 200, 'ml', '奶制品']],
    steps: ['山药去皮切块蒸熟。', '与温牛奶一起放入料理机打成细腻的糊。', '倒回锅中小火加热至微温即可。'],
    tips: '山药蒸熟再打，口感更顺滑；乳糖不耐受换成无乳糖牛奶。'
  },
  {
    id: 'k35', name: '红枣陈皮茶', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: ALL,
    tags: ['理气', '暖身', '解腻'], kcal: 60, protein: 0.5, carbs: 14, fat: 0.1, time: 15, method: '煮饮',
    ingredients: [['红枣', 3, '颗', '干货药材'], ['陈皮', 3, 'g', '干货药材'], ['枸杞', 3, 'g', '干货药材']],
    steps: ['红枣去核切小块，陈皮用温水泡软。', '加 400ml 清水煮 10 分钟。', '关火前放枸杞，温热饮用。'],
    tips: '吃油腻了或者胃口闷时来一杯；陈皮用量不要太多，否则会发苦。'
  },
  {
    id: 'k36', name: '花生黑豆浆', course: 'snack', slots: ['morningSnack', 'afternoonSnack'], stages: S2,
    tags: ['植物蛋白', '补血', '香浓'], kcal: 170, protein: 8, carbs: 20, fat: 7, time: 25,
    ingredients: [['黑豆', 30, 'g', '谷物豆类'], ['花生', 15, 'g', '干货药材'], ['黑芝麻', 5, 'g', '干货药材']],
    steps: ['黑豆和花生提前浸泡 4 小时。', '与黑芝麻一起放入豆浆机，加 400ml 清水。', '打成豆浆后充分煮熟，趁温热喝。'],
    tips: '黑豆和黑芝麻搭配，香气浓；豆类容易胀气，少量慢喝。'
  }
];

function imageForRecipe(r) {
  if (r.id && DISH_IMAGES[r.id]) return `images/dishes/${r.id}.jpg`;
  const n = r.name;
  if (r.course === 'staple') {
    if (/面|馄饨|云吞/.test(n)) return 'images/noodle.jpg';
    if (/饭/.test(n)) return 'images/rice.jpg';
    if (/饺|包|馒头|发糕|糕|饼/.test(n)) return 'images/bun.jpg?v=2';
    return 'images/staple.jpg';
  }
  if (r.course === 'veg') return 'images/veg.jpg';
  if (r.course === 'soup') return 'images/soup.jpg';
  if (r.course === 'snack') {
    if (/茶|豆浆/.test(n)) return 'images/drink.jpg';
    if (/蒸蛋|炖蛋/.test(n)) return 'images/egg.jpg';
    if (/果盘|水果|蒸橙/.test(n)) return 'images/fruit.jpg';
    return 'images/dessert.jpg';
  }
  if (r.course === 'main') {
    if (/虾/.test(n)) return 'images/shrimp.jpg?v=2';
    if (/鸡/.test(n)) return 'images/chicken.jpg';
    if (/牛|羊/.test(n)) return 'images/beef.jpg';
    if (/鸭/.test(n)) return 'images/duck.jpg';
    if (/鱼|蟹|贝|蛤蜊|海参/.test(n)) return 'images/main.jpg';
    if (/豆腐|豆干|腐竹|豆腐皮/.test(n)) return 'images/tofu.jpg';
    if (/蛋/.test(n)) return 'images/egg.jpg';
    if (/猪|排骨|腰|肉末|肉饼|肉片|肉卷|瘦肉|蹄|丸子/.test(n)) return 'images/pork.jpg';
    return 'images/chicken.jpg';
  }
  return 'images/main.jpg';
}

const { decorateRecipe, inferCategory, methodFor } = require('data/recipe-utils');

function howToCookRecipe(entry) {
  const { id, name, course, category, path, ingredients, amountText, steps, tips, kcal, difficulty, photoUrl } = entry;
  const repository = 'https://github.com/Anduin2017/HowToCook';
  const revision = HOWTOCOOK.revision;
  const upstream = `${repository}/blob/${revision}`;
  const source = {
    name: 'HowToCook',
    author: 'Anduin2017 与 HowToCook 贡献者',
    url: `${upstream}/${path.split('/').map(encodeURIComponent).join('/')}`,
    license: 'Unlicense',
    licenseUrl: `${upstream}/LICENSE`,
    revision,
    ...(photoUrl ? { photoUrl } : {})
  };
  return {
    id, name, course, category, source, amountText, steps, tips, kcal, difficulty,
    catalogOnly: true,
    postpartumReviewed: false,
    tags: [category],
    slots: [],
    stages: [],
    ingredients: ingredients.map((name) => [name, null, '', inferCategory(name)]),
    image: imageForRecipe(entry),
    method: methodFor(name, course),
    searchText: [name, category, source.name, ...ingredients, amountText].join(' '),
    protein: null,
    carbs: null,
    fat: null,
    nutrients: null,
    time: null,
    cautions: [],
    substitutes: [],
    vegetarian: null
  };
}

const RECIPES = RAW.map((r) =>
  decorateRecipe({
    ...r,
    image: imageForRecipe(r),
    proteinType: r.proteinType || 'none'
  })
);

for (const entry of HOWTOCOOK.recipes) RECIPES.push(howToCookRecipe(entry));

const RECIPE_MAP = new Map(RECIPES.map((r) => [r.id, r]));

module.exports = { RECIPES, RECIPE_MAP, imageForRecipe };

},
"data/articles": function(module, exports, require) {
'use strict';

const ARTICLES = [
  {
    id: 'a1',
    title: '月子餐的四个阶段：排、修、补、调',
    summary: '产后 42 天不是一味大补，而是先排、再修、后补、最后调。看懂阶段，才知道每一周该吃什么。',
    minutes: 4,
    tag: '阶段饮食',
    sections: [
      {
        h: '第 1 周：排恶露、消水肿',
        p: [
          '产后第一周的重点是让身体平稳过渡：饮食清淡、少油少盐、软烂易消化，保证优质蛋白帮助伤口愈合。',
          '主食可以选择小米粥、软米饭、烂面条，搭配蒸蛋、鱼汤、瘦肉和焯水蔬菜。暂时不需要浓汤大补，也不建议大量红糖水。'
        ]
      },
      {
        h: '第 2 周：修组织、补气血',
        p: [
          '伤口和子宫进入修复期，可以增加铁和优质蛋白：猪肝、牛肉、乌鸡、排骨、菠菜、红枣都是常见选择。',
          '开始温和催乳，但不要一次喝太多油腻浓汤。汤和肉一起吃，营养才完整。'
        ]
      },
      {
        h: '第 3-4 周：滋补催乳、增强体力',
        p: [
          '在均衡饮食的基础上适度增加汤品和蛋白质，如鲫鱼豆腐汤、猪蹄花生汤、山药鸡汤。喝汤前撇去浮油。',
          '主食粗细搭配，每天蔬菜 300-500 克、水果 200-300 克，预防便秘。'
        ]
      },
      {
        h: '第 5 周起：恢复元气、均衡塑形',
        p: [
          '逐步回归日常饮食，减少精制糖和油炸食物，用杂粮饭替代部分白米饭，配合温和活动。',
          '哺乳期不要盲目节食，热量过低会影响奶量和恢复。'
        ]
      }
    ]
  },
  {
    id: 'a2',
    title: '产后第一周怎么吃：排恶露、消水肿、护伤口',
    summary: '第一周肠胃功能还在恢复，吃对比吃多更重要。少油、少盐、软烂、温热是四个关键词。',
    minutes: 3,
    tag: '产后第 1 周',
    sections: [
      {
        h: '优先选择易消化的主食',
        p: ['小米粥、山药粥、软米饭、烂面条、小馄饨都比较友好。第一周粗粮比例不要太高，避免胀气。']
      },
      {
        h: '蛋白质要够，但做法要轻',
        p: ['蒸蛋、清蒸鱼、鲫鱼豆腐汤、瘦肉粥、鸡肉汤都是不错的选择。剖腹产排气后可先从流食、半流食过渡到软食。']
      },
      {
        h: '关于水肿',
        p: ['冬瓜、丝瓜、红豆、鲫鱼等食材有利水作用。同时注意不要吃得太咸，腌制食品、浓汤宝和外卖重口味都容易加重水肿。']
      },
      {
        h: '这些先别急',
        list: [
          '大量红糖水：可能增加恶露量，少量调味即可',
          '浓油厚汤：容易堵奶、增加肠胃负担',
          '生冷食物和冰饮：可能刺激肠胃',
          '辛辣、酒精：哺乳期尤其需要避开'
        ]
      }
    ]
  },
  {
    id: 'a3',
    title: '科学催乳：汤水、频率、情绪和睡眠',
    summary: '奶量不是靠一碗汤决定的。真正有效的催乳，是足够的水分、频繁有效的吸吮，以及放松的身体状态。',
    minutes: 4,
    tag: '哺乳',
    sections: [
      {
        h: '先保证“吸吮频率”',
        p: ['乳汁分泌遵循供需规律。每天 8-12 次有效亲喂或吸奶，比喝多少汤更重要。夜里也要保持一定频率。']
      },
      {
        h: '汤水要喝，但别只喝汤',
        p: ['鲫鱼豆腐汤、乌鸡汤、猪蹄花生汤、黄花菜瘦肉汤都是常见的催乳汤品。喝汤的同时要吃肉和豆制品，蛋白质才够。']
      },
      {
        h: '每天喝够水',
        p: ['哺乳期每天总水分建议 2000-2500 毫升，包括汤、牛奶和水。尿液颜色偏黄提示需要补水。']
      },
      {
        h: '情绪和睡眠同样重要',
        p: ['紧张、疼痛、疲劳都会影响催乳反射。给自己留出休息时间，家人分担家务，比“猛喝汤”更有效。']
      },
      {
        h: '什么时候需要就医',
        p: ['如果出现乳房红肿热痛、发热、硬块不消退，可能是乳腺炎，应尽快就医，不要只靠饮食调理。']
      }
    ]
  },
  {
    id: 'a4',
    title: '产后便秘与水肿，饮食怎么调',
    summary: '产后活动少、伤口疼、喝水少，便秘和水肿都很常见。调整主食、蔬菜和饮水，通常能明显改善。',
    minutes: 3,
    tag: '常见困扰',
    sections: [
      {
        h: '便秘：先增加“可溶性纤维”',
        p: ['燕麦、秋葵、南瓜、苹果、火龙果、木耳、银耳都不错。主食里加入约三分之一的糙米、小米或藜麦。'],
        h: '别忽略水和油脂',
        p: ['纤维需要水分才能发挥作用。每天 2000 毫升左右的饮水，加上少量坚果或芝麻，能帮助肠道蠕动。'],
        h: '水肿：少盐比多喝水更关键',
        p: ['水肿不是“水喝多了”，而是钠摄入过高、循环恢复慢。减少咸菜、加工肉、重口味汤料，多吃冬瓜、丝瓜、红豆、鲫鱼。'],
        h: '温和活动',
        p: ['顺产后可以在身体允许时缓慢走动，剖腹产按医生建议逐步下床。久躺不动会加重便秘和水肿。']
      }
    ]
  },
  {
    id: 'a5',
    title: '哺乳期忌口与食物过敏排查',
    summary: '大多数食物不需要盲目忌口，但酒精、过量咖啡因和明确的过敏原需要认真对待。',
    minutes: 3,
    tag: '安全饮食',
    sections: [
      {
        h: '真正需要避开的',
        list: [
          '酒精：会进入乳汁，哺乳期建议避免；醪糟类食物应充分煮沸或不吃',
          '过量咖啡因：每天咖啡因不超过约 200 毫克，约等于一杯中杯咖啡',
          '明确过敏的食物：如果吃完后宝宝出现皮疹、腹泻、明显哭闹，记录并就医评估',
          '生食和未煮熟的肉类、海鲜：存在感染风险'
        ]
      },
      {
        h: '不需要一刀切',
        p: ['葱姜蒜、少量香辛料、常见的蔬菜水果通常不需要忌口。长期过度忌口反而可能导致营养不均衡。']
      },
      {
        h: '怎么排查',
        p: ['一次只引入一种可疑食物，记录进食时间与宝宝反应，观察 24-72 小时。不要同时停掉多种食物，否则很难判断原因。']
      },
      {
        h: '关于“回奶食物”',
        p: ['韭菜、麦芽、山楂等被认为可能影响奶量，但证据有限。如果发现奶量明显变化，可以先暂停再观察，不必过度紧张。']
      }
    ]
  },
  {
    id: 'a6',
    title: '红糖、米酒、老母鸡：三个常见误区',
    summary: '很多月子餐传统并非完全错误，但“越多越好”往往是问题所在。',
    minutes: 3,
    tag: '饮食误区',
    sections: [
      {
        h: '红糖水不是喝得越多越好',
        p: ['红糖本质上还是糖。产后适量用于调味可以，但大量饮用会增加糖分摄入和恶露量。血糖偏高者更要控制。']
      },
      {
        h: '米酒、醪糟要谨慎',
        p: ['酒精会进入母乳。即使煮沸，也需要充分加热让酒精挥发。哺乳期最稳妥的做法是不吃含酒精的菜品。']
      },
      {
        h: '老母鸡未必比公鸡“更催乳”',
        p: ['老母鸡脂肪较高，汤容易油腻。真正影响奶量的是吸吮频率、水分和整体营养。选择去皮鸡肉、鱼、瘦肉、豆制品更均衡。']
      },
      {
        h: '浓汤不等于营养',
        p: ['白色浓汤主要来自脂肪乳化。喝汤时撇去浮油，并且把肉一起吃，才是更完整的蛋白质来源。']
      }
    ]
  },
  {
    id: 'a7',
    title: '产后体重管理与温和活动',
    summary: '月子期不建议节食减重。先恢复、再调整，通常比快速掉秤更安全。',
    minutes: 3,
    tag: '恢复与体重',
    sections: [
      {
        h: '先接受“不会立刻恢复”',
        p: ['子宫、血容量、水肿和脂肪储备都需要时间变化。42 天内的体重波动很正常，不必每天盯着秤。']
      },
      {
        h: '哺乳期需要足够热量',
        p: ['纯母乳喂养每天大约额外需要 300-500 千卡。热量过低可能影响奶量和疲劳恢复。']
      },
      {
        h: '温和活动',
        p: ['顺产后可以按身体感受缓慢散步；剖腹产要等伤口稳定、医生允许后再增加活动。避免过早做高强度腹部训练。']
      },
      {
        h: '记录比焦虑有用',
        p: ['每周固定时间称一次体重，配合饮水、睡眠、饮食记录，更容易看出真实趋势。短期波动不代表失败。']
      }
    ]
  }
];

const ARTICLE_MAP = new Map(ARTICLES.map((a) => [a.id, a]));

module.exports = { ARTICLES, ARTICLE_MAP };

},
"planner": function(module, exports, require) {
'use strict';

const { RECIPES, RECIPE_MAP } = require('data/recipes');
const { SLOTS, DEFAULT_SLOTS, restrictionTerms, stageInfo } = require('data/meta');

const DAY_MS = 86400000;
const CATEGORY_ORDER = ['谷物豆类', '肉禽蛋', '水产', '豆制品', '蔬菜', '水果', '奶制品', '干货药材', '调味料', '其他'];

const SLOT_MAP = new Map(SLOTS.map((s) => [s.key, s]));

function toUTC(dateStr) {
  return new Date(`${dateStr}T00:00:00Z`);
}

function fmtDate(d) {
  return d.toISOString().slice(0, 10);
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function isValidDate(str) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(str || ''))) return false;
  const d = toUTC(str);
  return !Number.isNaN(d.getTime()) && fmtDate(d) === str;
}

function addDays(dateStr, n) {
  return fmtDate(new Date(toUTC(dateStr).getTime() + n * DAY_MS));
}

function diffDays(from, to) {
  return Math.round((toUTC(to).getTime() - toUTC(from).getTime()) / DAY_MS);
}

function weekdayLabel(dateStr) {
  return ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][toUTC(dateStr).getUTCDay()];
}

function postpartumDay(deliveryDate, date) {
  if (!isValidDate(deliveryDate)) return 1;
  return Math.max(1, diffDays(deliveryDate, date) + 1);
}

function stageForDate(deliveryDate, date) {
  const day = postpartumDay(deliveryDate, date);
  if (day <= 7) return 1;
  if (day <= 14) return 2;
  if (day <= 28) return 3;
  return 4;
}

function stagePayload(deliveryDate, date) {
  const day = postpartumDay(deliveryDate, date);
  const info = stageInfo(stageForDate(deliveryDate, date));
  return { ...info, postpartumDay: day, progress: Math.min(1, day / 42) };
}

function buildExclusions(profile) {
  const keys = Array.isArray(profile.restrictions) ? profile.restrictions.slice() : [];
  const terms = restrictionTerms(keys);
  // 母乳喂养额外排除含酒精菜品，更稳妥。
  if (profile.feeding === '纯母乳' || profile.feeding === '混合喂养') {
    if (!terms.includes('醪糟')) terms.push('醪糟');
  }
  return { keys, terms };
}

function isExcluded(recipe, terms) {
  if (!terms.length) return false;
  return terms.some((t) => recipe.searchText.includes(t));
}

function enabledSlots(profile) {
  const list = Array.isArray(profile.slots) && profile.slots.length ? profile.slots : DEFAULT_SLOTS;
  return SLOTS.map((s) => s.key).filter((k) => list.includes(k));
}

function recipePool(course, slot, stage, terms) {
  // 忌口优先：任何情况下都不会放宽忌口条件；下架菜品不参与新搭配。
  const allowed = RECIPES.filter(
    (r) => !r.catalogOnly && r.available !== false && r.course === course && !isExcluded(r, terms)
  );
  if (!allowed.length) return [];
  const tiers = [
    allowed.filter((r) => r.slots.includes(slot) && r.stages.includes(stage)),
    allowed.filter((r) => r.slots.includes(slot)),
    allowed.filter((r) => r.stages.includes(stage)),
    allowed
  ];
  return tiers.find((t) => t.length) || [];
}

function randInt(n) {
  return Math.floor(Math.random() * n);
}

function pickRecipe(pool, ctx) {
  let candidates = pool.filter((r) => r.id !== ctx.currentId);
  if (!candidates.length) candidates = pool;

  if (ctx.avoidProteins && ctx.avoidProteins.size) {
    const varied = candidates.filter((r) => !ctx.avoidProteins.has(r.proteinType));
    if (varied.length) candidates = varied;
  }

  if (ctx.cooldown > 0) {
    const fresh = candidates.filter((r) => {
      const last = ctx.lastUsed[r.id];
      return last === undefined || ctx.dayIndex - last >= ctx.cooldown;
    });
    if (fresh.length) candidates = fresh;
  }

  if (ctx.avoidIds && ctx.avoidIds.size) {
    const notUsed = candidates.filter((r) => !ctx.avoidIds.has(r.id));
    if (notUsed.length) candidates = notUsed;
  }

  // 轻度偏好：使用次数越少权重越高。
  const usage = ctx.usage || {};
  let best = candidates;
  if (candidates.length > 3) {
    const min = Math.min(...candidates.map((r) => usage[r.id] || 0));
    const light = candidates.filter((r) => (usage[r.id] || 0) <= min + 1);
    if (light.length) best = light;
  }
  return best[randInt(best.length)];
}

function generatePlan(profile, startDate, days) {
  const { terms } = buildExclusions(profile);
  const slots = enabledSlots(profile);
  const items = {};
  const lastUsed = {};
  const usage = {};
  const total = Math.max(1, Math.min(28, Number(days) || 7));

  for (let d = 0; d < total; d += 1) {
    const date = addDays(startDate, d);
    const stage = stageForDate(profile.deliveryDate, date);
    const dayItems = {};
    const dayProteins = new Set();
    const dayIds = new Set();

    for (const slot of slots) {
      const slotDef = SLOT_MAP.get(slot);
      if (!slotDef) continue;
      const order = slotDef.courses.slice().sort((a, b) => {
        const rank = { main: 0, soup: 1, staple: 2, veg: 3, snack: 4 };
        return (rank[a] ?? 9) - (rank[b] ?? 9);
      });
      const meal = {};

      for (const course of order) {
        const pool = recipePool(course, slot, stage, terms);
        if (!pool.length) continue;
        const cooldown = { main: 3, soup: 3, veg: 2, snack: 2, staple: 0 }[course] ?? 0;
        const avoidProteins = course === 'main' ? dayProteins : null;
        const recipe = pickRecipe(pool, {
          dayIndex: d,
          cooldown,
          lastUsed,
          usage,
          avoidProteins,
          avoidIds: dayIds
        });
        meal[course] = recipe.id;
        lastUsed[recipe.id] = d;
        usage[recipe.id] = (usage[recipe.id] || 0) + 1;
        dayIds.add(recipe.id);
        if (recipe.proteinType && recipe.proteinType !== 'none' && recipe.proteinType !== 'veg') {
          dayProteins.add(recipe.proteinType);
        }
      }
      dayItems[slot] = meal;
    }
    items[date] = dayItems;
  }

  return {
    startDate,
    days: total,
    items,
    createdAt: new Date().toISOString()
  };
}

function resolveMeal(slot, meal) {
  const slotDef = SLOT_MAP.get(slot);
  if (!slotDef) return null;
  const dishes = [];
  for (const course of slotDef.courses) {
    const id = meal[course];
    const recipe = id ? RECIPE_MAP.get(id) : null;
    if (recipe) dishes.push({ course, recipe: publicRecipe(recipe) });
  }
  if (!dishes.length) return null;
  return {
    slot,
    label: slotDef.label,
    time: slotDef.time,
    dishes,
    kcal: dishes.reduce((s, d) => s + d.recipe.kcal, 0),
    protein: Math.round(dishes.reduce((s, d) => s + d.recipe.protein, 0) * 10) / 10
  };
}

function pregnancyGuidance(recipe) {
  const foods = [recipe.name, ...(recipe.ingredients || []).map(([name]) => name)].join(' ');
  const instructions = [recipe.name, ...(recipe.steps || [])].join(' ');
  const reasons = [];
  if (/料酒|黄酒|米酒|白酒|啤酒|红酒|葡萄酒|清酒|醪糟|酒酿|干白|干红|绍兴酒|朗姆酒|白兰地|威士忌/.test(foods)) reasons.push('含酒精原料，孕期建议改用无酒精配方。');
  if (/鲨鱼|剑鱼|旗鱼|大眼金枪鱼|马林鱼|大西洋马鲛/.test(foods)) reasons.push('涉及高汞鱼类，孕期建议避开。');
  if (/刺身|生鱼片|生腌|生食生蚝|溏心蛋|未巴氏杀菌|未经巴氏杀菌/.test(`${foods} ${recipe.name}`)) reasons.push('涉及生食、半熟或未巴氏杀菌食材，按原做法应避免。');
  if (/猪肝|鸡肝|鸭肝|鹅肝|牛肝(?!菌)|羊肝|肝酱/.test(foods)) reasons.push('动物肝脏含较多预成型维生素 A，孕期建议避开这类菜品。');
  if (reasons.length) return { status: 'avoid', reasons };
  if (!recipe.custom && !recipe.admin && !recipe.catalogOnly &&
      ((recipe.id === 's10' && foods === '软米饭 大米') || (recipe.id === 'v07' && foods === '蒸南瓜 南瓜'))) {
    return { status: 'option', reasons: ['按配方充分煮熟或蒸熟，可作为孕期日常搭配参考。'] };
  }
  if (recipe.custom || recipe.admin) return { status: 'review', reasons: ['请核对完整食材与做法后再选择。'] };
  if (/鸡蛋|鸭蛋|蛋黄|蛋清|鹌鹑蛋|牛肉|羊肉|猪肉|鸡肉|鸡腿|虾|蟹|鱼|贝|生蚝|牛奶|奶酪|芝士/.test(foods) || /半熟|五分熟|七分熟/.test(instructions)) {
    return { status: 'conditional', reasons: ['肉、鱼虾和蛋需彻底熟透，乳制品应选巴氏杀菌产品，鱼类需核对品种。'] };
  }
  return { status: 'review', reasons: ['尚未核对完整配方、熟度和个人饮食要求。'] };
}

function publicRecipe(r) {
  return {
    id: r.id,
    name: r.name,
    course: r.course,
    slots: r.slots,
    stages: r.stages,
    tags: r.tags,
    kcal: r.kcal,
    protein: r.protein,
    carbs: r.carbs,
    fat: r.fat,
    time: r.time,
    image: r.image,
    ingredients: r.ingredients,
    steps: r.steps,
    tips: r.tips,
    method: r.method,
    difficulty: r.difficulty,
    nutrients: r.nutrients,
    cautions: r.cautions,
    substitutes: r.substitutes,
    vegetarian: Boolean(r.vegetarian),
    price: Number(r.price) || 0,
    available: r.available !== false,
    custom: Boolean(r.custom),
    catalogOnly: Boolean(r.catalogOnly),
    pregnancy: pregnancyGuidance(r),
    source: r.source,
    amountText: r.amountText
  };
}

function resolveDay(plan, date) {
  const dayItems = plan?.items?.[date];
  if (!dayItems) return null;
  const meals = [];
  let kcal = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;

  for (const slotDef of SLOTS) {
    const meal = dayItems[slotDef.key];
    if (!meal) continue;
    const resolved = resolveMeal(slotDef.key, meal);
    if (!resolved) continue;
    meals.push(resolved);
    kcal += resolved.kcal;
    protein += resolved.dishes.reduce((s, d) => s + d.recipe.protein, 0);
    carbs += resolved.dishes.reduce((s, d) => s + d.recipe.carbs, 0);
    fat += resolved.dishes.reduce((s, d) => s + d.recipe.fat, 0);
  }

  return {
    date,
    meals,
    nutrition: {
      kcal: Math.round(kcal),
      protein: Math.round(protein * 10) / 10,
      carbs: Math.round(carbs * 10) / 10,
      fat: Math.round(fat * 10) / 10
    }
  };
}

function daySummary(plan, date, eaten, skipped = {}) {
  const day = resolveDay(plan, date);
  if (!day) return null;
  const eatenSlots = Array.isArray(eaten?.[date]) ? eaten[date] : [];
  const skippedSlots = Array.isArray(skipped?.[date]) ? skipped[date] : [];
  const slotKeys = day.meals.map((m) => m.slot);
  const handled = (s) => eatenSlots.includes(s) || skippedSlots.includes(s);
  return {
    date,
    weekday: weekdayLabel(date),
    dayOfMonth: Number(date.slice(8, 10)),
    kcal: day.nutrition.kcal,
    mealCount: slotKeys.length,
    eatenCount: slotKeys.filter((s) => eatenSlots.includes(s)).length,
    skippedCount: slotKeys.filter((s) => skippedSlots.includes(s)).length,
    complete: slotKeys.length > 0 && slotKeys.every(handled)
  };
}

function planDays(plan) {
  if (!plan) return [];
  return Array.from({ length: plan.days }, (_, i) => addDays(plan.startDate, i));
}

function planOverview(plan, eaten, skipped = {}) {
  if (!plan) return null;
  return {
    startDate: plan.startDate,
    days: plan.days,
    createdAt: plan.createdAt,
    dayList: planDays(plan).map((d) => daySummary(plan, d, eaten, skipped)).filter(Boolean)
  };
}

function swapDish(plan, profile, date, slot, course, eaten, skipped) {
  if (!plan || !plan.items?.[date]) return { error: '该日期没有餐单' };
  const slotDef = SLOT_MAP.get(slot);
  if (!slotDef || !slotDef.courses.includes(course)) return { error: '餐次或品类不正确' };
  const meal = plan.items[date][slot];
  if (!meal || !meal[course]) return { error: '这一餐还没有安排' };

  const { terms } = buildExclusions(profile);
  const stage = stageForDate(profile.deliveryDate, date);
  const pool = recipePool(course, slot, stage, terms);
  if (pool.length <= 1) return { error: '忌口条件下暂时没有可以替换的菜品' };

  const startIndex = diffDays(plan.startDate, date);
  const avoidIds = new Set();
  const dayItems = plan.items[date];
  for (const s of Object.values(dayItems)) {
    for (const id of Object.values(s)) avoidIds.add(id);
  }
  const lastUsed = {};
  const usage = {};
  for (let i = 0; i < plan.days; i += 1) {
    const d = addDays(plan.startDate, i);
    if (i > startIndex || startIndex - i > 4) continue;
    const items = plan.items[d];
    if (!items) continue;
    for (const s of Object.values(items)) {
      for (const id of Object.values(s)) {
        lastUsed[id] = i;
        usage[id] = (usage[id] || 0) + 1;
      }
    }
  }

  const currentId = meal[course];
  const recipe = pickRecipe(pool, {
    dayIndex: startIndex,
    cooldown: course === 'staple' ? 0 : 2,
    lastUsed,
    usage,
    avoidIds,
    currentId
  });

  meal[course] = recipe.id;
  if (eaten?.[date]) {
    eaten[date] = eaten[date].filter((s) => s !== slot);
  }
  if (skipped?.[date]) {
    skipped[date] = skipped[date].filter((s) => s !== slot);
  }
  return { day: resolveDay(plan, date), recipeId: recipe.id };
}

/**
 * 手动把某道菜放进餐单的指定餐次。
 * 会校验餐次、品类与忌口，成功时清除该餐的打卡/跳过状态。
 */
function applyRecipe(plan, profile, date, slot, course, recipeId, eaten, skipped) {
  if (!plan || !plan.items?.[date]) return { error: '该日期没有餐单' };
  const slotDef = SLOT_MAP.get(slot);
  if (!slotDef || !slotDef.courses.includes(course)) return { error: '餐次或品类不正确' };
  const recipe = RECIPE_MAP.get(recipeId);
  if (!recipe || recipe.course !== course) return { error: '食谱与餐次品类不匹配' };
  if (recipe.catalogOnly) return { error: '这道菜仅在普通菜单展示，暂未纳入产后餐单' };
  const { terms } = buildExclusions(profile);
  if (isExcluded(recipe, terms)) return { error: '这道菜含有你设置的忌口食材，已为你拦截' };

  const meal = plan.items[date][slot];
  if (!meal) return { error: '这一餐还没有安排' };
  meal[course] = recipe.id;
  if (eaten?.[date]) eaten[date] = eaten[date].filter((s) => s !== slot);
  if (skipped?.[date]) skipped[date] = skipped[date].filter((s) => s !== slot);
  return { day: resolveDay(plan, date), recipeId: recipe.id };
}

function formatAmount(amount, unit) {
  if (unit === 'g' && amount >= 1000) return `${Math.round((amount / 1000) * 10) / 10} kg`;
  if (unit === 'ml' && amount >= 1000) return `${Math.round((amount / 1000) * 10) / 10} L`;
  const rounded = Math.round(amount * 10) / 10;
  return `${rounded} ${unit}`;
}

function aggregateGrocery(plan, startDate, days, checks) {
  if (!plan) return { days: 0, groups: [], total: 0, checked: 0 };
  const wanted = Array.from({ length: Math.max(1, Math.min(28, Number(days) || plan.days)) }, (_, i) =>
    addDays(startDate, i)
  ).filter((d) => plan.items?.[d]);

  const map = new Map();
  for (const date of wanted) {
    for (const meal of Object.values(plan.items[date])) {
      for (const id of Object.values(meal)) {
        const recipe = RECIPE_MAP.get(id);
        if (!recipe) continue;
        for (const [name, amount, unit, category] of recipe.ingredients) {
          if (name === '温水' || name === '清水') continue;
          const key = `${category}|${name}|${unit}`;
          if (!map.has(key)) map.set(key, { key, name, unit, category, amount: 0 });
          map.get(key).amount += Number(amount) || 0;
        }
      }
    }
  }

  const groups = CATEGORY_ORDER.map((category) => {
    const list = [...map.values()]
      .filter((i) => i.category === category)
      .sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN'));
    if (!list.length) return null;
    return {
      category,
      items: list.map((i) => ({
        ...i,
        amountText: formatAmount(i.amount, i.unit),
        checked: Boolean(checks?.[i.key])
      }))
    };
  }).filter(Boolean);

  const all = groups.flatMap((g) => g.items);
  return {
    startDate,
    days: wanted.length,
    groups,
    total: all.length,
    checked: all.filter((i) => i.checked).length
  };
}

function computeStats(user, today) {
  const plan = user.plan;
  const favoriteCount = Array.isArray(user.favorites) ? user.favorites.length : 0;
  const cookedCount = Array.isArray(user.cooked) ? user.cooked.length : 0;
  if (!plan) {
    return {
      planDays: 0,
      favoriteCount,
      cookedCount,
      eatenMeals: 0,
      skippedMeals: 0,
      totalMeals: 0,
      completionRate: 0,
      streak: 0,
      plannedToday: false,
      recordDays: Object.keys(user.logs || {}).length
    };
  }
  const dates = planDays(plan);
  let totalMeals = 0;
  let eatenMeals = 0;
  let skippedMeals = 0;
  let passedMeals = 0;
  let passedHandled = 0;

  for (const date of dates) {
    const day = resolveDay(plan, date);
    if (!day) continue;
    const eaten = new Set(user.eaten?.[date] || []);
    const skipped = new Set(user.skipped?.[date] || []);
    for (const meal of day.meals) {
      totalMeals += 1;
      if (eaten.has(meal.slot)) eatenMeals += 1;
      else if (skipped.has(meal.slot)) skippedMeals += 1;
      if (date <= today) {
        passedMeals += 1;
        if (eaten.has(meal.slot) || skipped.has(meal.slot)) passedHandled += 1;
      }
    }
  }

  // 连续打卡：从今天（或昨天）往前数，所有餐次都已吃或跳过的天数。
  let streak = 0;
  let cursor = dates.includes(today) ? today : addDays(today, -1);
  const dateSet = new Set(dates);
  while (dateSet.has(cursor)) {
    const day = resolveDay(plan, cursor);
    if (!day || !day.meals.length) break;
    const eaten = new Set(user.eaten?.[cursor] || []);
    const skipped = new Set(user.skipped?.[cursor] || []);
    if (day.meals.every((m) => eaten.has(m.slot) || skipped.has(m.slot))) {
      streak += 1;
      cursor = addDays(cursor, -1);
    } else {
      break;
    }
  }

  return {
    planDays: plan.days,
    favoriteCount,
    cookedCount,
    eatenMeals,
    skippedMeals,
    totalMeals,
    completionRate: passedMeals ? Math.round((passedHandled / passedMeals) * 100) : 0,
    streak,
    plannedToday: dateSet.has(today),
    recordDays: Object.keys(user.logs || {}).length
  };
}

module.exports = {
  todayStr,
  addDays,
  diffDays,
  isValidDate,
  weekdayLabel,
  postpartumDay,
  stageForDate,
  stagePayload,
  buildExclusions,
  isExcluded,
  enabledSlots,
  generatePlan,
  resolveDay,
  planOverview,
  swapDish,
  applyRecipe,
  aggregateGrocery,
  computeStats,
  publicRecipe,
  planDays
};

},
"dish-images-index.json": function(module) { module.exports = {"k01":{"offset":0,"length":69418},"k02":{"offset":69418,"length":56193},"k03":{"offset":125611,"length":32290},"k04":{"offset":157901,"length":76421},"k05":{"offset":234322,"length":61179},"k06":{"offset":295501,"length":79052},"k07":{"offset":374553,"length":62601},"k08":{"offset":437154,"length":15670},"k09":{"offset":452824,"length":31165},"k10":{"offset":483989,"length":26529},"k11":{"offset":510518,"length":52298},"k12":{"offset":562816,"length":163263},"k13":{"offset":726079,"length":48824},"k14":{"offset":774903,"length":64076},"k15":{"offset":838979,"length":60256},"k16":{"offset":899235,"length":49643},"k17":{"offset":948878,"length":74642},"k18":{"offset":1023520,"length":86276},"k19":{"offset":1109796,"length":31655},"k20":{"offset":1141451,"length":49171},"k21":{"offset":1190622,"length":25616},"k22":{"offset":1216238,"length":61237},"k23":{"offset":1277475,"length":32835},"k24":{"offset":1310310,"length":32304},"k25":{"offset":1342614,"length":123964},"k26":{"offset":1466578,"length":109849},"k27":{"offset":1576427,"length":46420},"k28":{"offset":1622847,"length":60302},"k29":{"offset":1683149,"length":37973},"k30":{"offset":1721122,"length":69739},"k31":{"offset":1790861,"length":48511},"k32":{"offset":1839372,"length":68188},"k33":{"offset":1907560,"length":72330},"k34":{"offset":1979890,"length":21619},"k35":{"offset":2001509,"length":117871},"k36":{"offset":2119380,"length":16912},"m01":{"offset":2136292,"length":37599},"m02":{"offset":2173891,"length":41434},"m03":{"offset":2215325,"length":70322},"m04":{"offset":2285647,"length":91199},"m05":{"offset":2376846,"length":90640},"m06":{"offset":2467486,"length":159306},"m07":{"offset":2626792,"length":71789},"m08":{"offset":2698581,"length":91798},"m09":{"offset":2790379,"length":61900},"m10":{"offset":2852279,"length":85624},"m11":{"offset":2937903,"length":123698},"m12":{"offset":3061601,"length":74493},"m13":{"offset":3136094,"length":74113},"m14":{"offset":3210207,"length":92051},"m15":{"offset":3302258,"length":76824},"m16":{"offset":3379082,"length":56960},"m17":{"offset":3436042,"length":66511},"m18":{"offset":3502553,"length":109214},"m19":{"offset":3611767,"length":84391},"m20":{"offset":3696158,"length":94857},"m21":{"offset":3791015,"length":85980},"m22":{"offset":3876995,"length":122750},"m23":{"offset":3999745,"length":85584},"m24":{"offset":4085329,"length":133931},"m25":{"offset":4219260,"length":87316},"m26":{"offset":4306576,"length":62161},"m27":{"offset":4368737,"length":92655},"m28":{"offset":4461392,"length":148476},"m29":{"offset":4609868,"length":83661},"m30":{"offset":4693529,"length":85482},"m31":{"offset":4779011,"length":59081},"m32":{"offset":4838092,"length":74619},"m33":{"offset":4912711,"length":74602},"m34":{"offset":4987313,"length":81488},"m35":{"offset":5068801,"length":88132},"m36":{"offset":5156933,"length":135903},"m37":{"offset":5292836,"length":116749},"m38":{"offset":5409585,"length":81248},"m39":{"offset":5490833,"length":67821},"m40":{"offset":5558654,"length":77165},"m41":{"offset":5635819,"length":78085},"m42":{"offset":5713904,"length":92937},"m43":{"offset":5806841,"length":68213},"m44":{"offset":5875054,"length":66353},"m45":{"offset":5941407,"length":80459},"m46":{"offset":6021866,"length":109292},"m47":{"offset":6131158,"length":90008},"m48":{"offset":6221166,"length":79302},"m49":{"offset":6300468,"length":91440},"m50":{"offset":6391908,"length":75196},"m51":{"offset":6467104,"length":86730},"m52":{"offset":6553834,"length":143618},"m53":{"offset":6697452,"length":104804},"m54":{"offset":6802256,"length":72793},"m55":{"offset":6875049,"length":54189},"m56":{"offset":6929238,"length":69233},"m57":{"offset":6998471,"length":54039},"m58":{"offset":7052510,"length":95787},"m59":{"offset":7148297,"length":65026},"m60":{"offset":7213323,"length":85238},"m61":{"offset":7298561,"length":81202},"m62":{"offset":7379763,"length":77233},"m63":{"offset":7456996,"length":98272},"m64":{"offset":7555268,"length":73885},"m65":{"offset":7629153,"length":70346},"p01":{"offset":7699499,"length":43130},"p02":{"offset":7742629,"length":46971},"p03":{"offset":7789600,"length":47153},"p04":{"offset":7836753,"length":82322},"p05":{"offset":7919075,"length":48481},"p06":{"offset":7967556,"length":64924},"p07":{"offset":8032480,"length":52482},"p08":{"offset":8084962,"length":55462},"p09":{"offset":8140424,"length":73689},"p10":{"offset":8214113,"length":65912},"p11":{"offset":8280025,"length":75121},"p12":{"offset":8355146,"length":62940},"p13":{"offset":8418086,"length":64885},"p14":{"offset":8482971,"length":68429},"p15":{"offset":8551400,"length":59034},"p16":{"offset":8610434,"length":59777},"p17":{"offset":8670211,"length":80750},"p18":{"offset":8750961,"length":60325},"p19":{"offset":8811286,"length":34450},"p20":{"offset":8845736,"length":56005},"p21":{"offset":8901741,"length":51273},"p22":{"offset":8953014,"length":65531},"p23":{"offset":9018545,"length":86083},"p24":{"offset":9104628,"length":69041},"p25":{"offset":9173669,"length":71618},"p26":{"offset":9245287,"length":65584},"p27":{"offset":9310871,"length":76031},"p28":{"offset":9386902,"length":79631},"p29":{"offset":9466533,"length":63339},"p30":{"offset":9529872,"length":82323},"p31":{"offset":9612195,"length":61357},"p32":{"offset":9673552,"length":42708},"p33":{"offset":9716260,"length":81951},"p34":{"offset":9798211,"length":68603},"p35":{"offset":9866814,"length":19964},"p36":{"offset":9886778,"length":78922},"p37":{"offset":9965700,"length":90919},"p38":{"offset":10056619,"length":69303},"p39":{"offset":10125922,"length":70805},"p40":{"offset":10196727,"length":75655},"p41":{"offset":10272382,"length":47664},"p42":{"offset":10320046,"length":57726},"p43":{"offset":10377772,"length":78331},"s01":{"offset":10456103,"length":53956},"s02":{"offset":10510059,"length":45459},"s03":{"offset":10555518,"length":16656},"s04":{"offset":10572174,"length":35476},"s05":{"offset":10607650,"length":68942},"s06":{"offset":10676592,"length":69031},"s07":{"offset":10745623,"length":89457},"s08":{"offset":10835080,"length":71546},"s09":{"offset":10906626,"length":83798},"s10":{"offset":10990424,"length":55316},"s11":{"offset":11045740,"length":88596},"s12":{"offset":11134336,"length":45680},"s13":{"offset":11180016,"length":77879},"s14":{"offset":11257895,"length":18130},"s15":{"offset":11276025,"length":47965},"s16":{"offset":11323990,"length":50197},"s17":{"offset":11374187,"length":75290},"s18":{"offset":11449477,"length":63902},"s19":{"offset":11513379,"length":53012},"s20":{"offset":11566391,"length":40661},"s21":{"offset":11607052,"length":43158},"s22":{"offset":11650210,"length":63740},"s23":{"offset":11713950,"length":99486},"s24":{"offset":11813436,"length":61929},"s25":{"offset":11875365,"length":46278},"s26":{"offset":11921643,"length":62119},"s27":{"offset":11983762,"length":61413},"s28":{"offset":12045175,"length":62552},"s29":{"offset":12107727,"length":101454},"s30":{"offset":12209181,"length":78737},"s31":{"offset":12287918,"length":86698},"s32":{"offset":12374616,"length":97368},"s33":{"offset":12471984,"length":165430},"s34":{"offset":12637414,"length":99525},"s35":{"offset":12736939,"length":29586},"s36":{"offset":12766525,"length":75291},"v01":{"offset":12841816,"length":83338},"v02":{"offset":12925154,"length":92273},"v03":{"offset":13017427,"length":82160},"v04":{"offset":13099587,"length":86748},"v05":{"offset":13186335,"length":84647},"v06":{"offset":13270982,"length":96458},"v07":{"offset":13367440,"length":59721},"v08":{"offset":13427161,"length":130507},"v09":{"offset":13557668,"length":72701},"v10":{"offset":13630369,"length":105608},"v11":{"offset":13735977,"length":52276},"v12":{"offset":13788253,"length":85193},"v13":{"offset":13873446,"length":74170},"v14":{"offset":13947616,"length":90025},"v15":{"offset":14037641,"length":79500},"v16":{"offset":14117141,"length":56142},"v17":{"offset":14173283,"length":61719},"v18":{"offset":14235002,"length":77611},"v19":{"offset":14312613,"length":113697},"v20":{"offset":14426310,"length":48323},"v21":{"offset":14474633,"length":76425},"v22":{"offset":14551058,"length":84266},"v23":{"offset":14635324,"length":82387},"v24":{"offset":14717711,"length":75355},"v25":{"offset":14793066,"length":66132},"v26":{"offset":14859198,"length":92227},"v27":{"offset":14951425,"length":119463},"v28":{"offset":15070888,"length":64522},"v29":{"offset":15135410,"length":73434},"v30":{"offset":15208844,"length":136628},"v31":{"offset":15345472,"length":93643},"v32":{"offset":15439115,"length":70869},"htc-e2a148eb6cf115e2":{"offset":15509984,"length":132701},"htc-6417780c575ca5ed":{"offset":15642685,"length":107327},"htc-4dbabae176214aaa":{"offset":15750012,"length":87216},"htc-711ab5d8b4ee07be":{"offset":15837228,"length":101128},"htc-547705f2774cf0ed":{"offset":15938356,"length":111263},"htc-61ffbcb05ceb03ee":{"offset":16049619,"length":106204},"htc-95caf6ad1a8ca8c1":{"offset":16155823,"length":90253},"htc-93eb7c2440893496":{"offset":16246076,"length":125950},"htc-d22fb95d6bedbc3d":{"offset":16372026,"length":188731},"htc-2ce6f52e55265187":{"offset":16560757,"length":95238},"htc-4a879c3b12a8a4ef":{"offset":16655995,"length":100689},"htc-65787a402898eee6":{"offset":16756684,"length":75059},"htc-9c598d5ae0973cc3":{"offset":16831743,"length":84517},"htc-bd0928f82e92505f":{"offset":16916260,"length":142086},"htc-c9b72f0464b37584":{"offset":17058346,"length":34391},"htc-f8c41af7879a19d5":{"offset":17092737,"length":105391},"htc-4211c36ff61d4f89":{"offset":17198128,"length":145473},"htc-2aba0e13c9d6470c":{"offset":17343601,"length":192349},"htc-aef1ffb7e9d0cccd":{"offset":17535950,"length":26369},"htc-c1d599a83ce0a500":{"offset":17562319,"length":79159},"htc-6674e52ce5acad24":{"offset":17641478,"length":46221},"htc-e1c93933b3fdd167":{"offset":17687699,"length":38717},"htc-e53cc385a1a0a9b7":{"offset":17726416,"length":154747},"htc-0f2b773be2e0b8a3":{"offset":17881163,"length":47879},"htc-73b34579ff0e4a67":{"offset":17929042,"length":96471},"htc-8c3af213e85c417e":{"offset":18025513,"length":63798},"htc-dd9b76b4698c9484":{"offset":18089311,"length":113148},"htc-85c01e8fd94ff747":{"offset":18202459,"length":73971},"htc-5112cfeefccc6edf":{"offset":18276430,"length":47633},"htc-ebf90ccaf451ad5f":{"offset":18324063,"length":35883},"htc-0fdf098192030592":{"offset":18359946,"length":112651},"htc-bc33bad07d07b35e":{"offset":18472597,"length":66297},"htc-91bc15e9352de9ea":{"offset":18538894,"length":45667},"htc-545e3a3e64c935de":{"offset":18584561,"length":44783},"htc-0175adf06f5fdd01":{"offset":18629344,"length":153866},"htc-43027c68c0009576":{"offset":18783210,"length":13261},"htc-460b515020dec166":{"offset":18796471,"length":78773},"htc-d18a2e8594150f59":{"offset":18875244,"length":87465},"htc-378f9d2c3a565ff2":{"offset":18962709,"length":93585},"htc-91c84c26992872ca":{"offset":19056294,"length":42658},"htc-b261aa97c4abb8ab":{"offset":19098952,"length":59029},"htc-30eafb2f0a661bd1":{"offset":19157981,"length":53841},"htc-677f373658d27bf3":{"offset":19211822,"length":68422},"htc-11368a20c31b46c4":{"offset":19280244,"length":69351},"htc-cb3741f4d29d165f":{"offset":19349595,"length":31846},"htc-4633664c062d3650":{"offset":19381441,"length":104621},"htc-d20888ebc3bf92ff":{"offset":19486062,"length":115690},"htc-4f64350b4de56e6b":{"offset":19601752,"length":51510},"htc-efd96f40d1be05ac":{"offset":19653262,"length":48560},"htc-cd64270612fa1da8":{"offset":19701822,"length":32632},"htc-40e28313bc713fcc":{"offset":19734454,"length":99714},"htc-d9904098db67b351":{"offset":19834168,"length":120646},"htc-ad28ce802c922811":{"offset":19954814,"length":136420},"htc-dc93ff485c88a7a2":{"offset":20091234,"length":103344},"htc-5a753afd111fed65":{"offset":20194578,"length":16299},"htc-e21f5bfb5fe6ef44":{"offset":20210877,"length":110962},"htc-fce469feac21f46a":{"offset":20321839,"length":60327},"htc-dacc0e7e690a15f0":{"offset":20382166,"length":91434},"htc-3edbafd077f73ff3":{"offset":20473600,"length":106377},"htc-c9c1689e47ff765c":{"offset":20579977,"length":27088},"htc-0a5faf76b239b093":{"offset":20607065,"length":39958},"htc-f727a804d3184577":{"offset":20647023,"length":124316},"htc-3eaf0a4511855c63":{"offset":20771339,"length":105039},"htc-824114aa00bd36da":{"offset":20876378,"length":110913},"htc-801600c707bb7f6a":{"offset":20987291,"length":26832},"htc-c8feda2006c4d215":{"offset":21014123,"length":98009},"htc-ec5179fc88ee1bd5":{"offset":21112132,"length":104721},"htc-e4f312a87ba6fab8":{"offset":21216853,"length":60588},"htc-ca670c5a113ea88e":{"offset":21277441,"length":70902},"htc-96dd22806c801283":{"offset":21348343,"length":90717},"htc-2616a5a03457ab9f":{"offset":21439060,"length":55503},"htc-1473dff6924a687c":{"offset":21494563,"length":128683},"htc-b14f5054692bfa3e":{"offset":21623246,"length":97143},"htc-4217ebd7f1e5c453":{"offset":21720389,"length":62254},"htc-0d138afee09924fb":{"offset":21782643,"length":70815},"htc-abe023d49637389d":{"offset":21853458,"length":144163},"htc-575da7e2ff66eabf":{"offset":21997621,"length":115441},"htc-c57bcc7e9419062d":{"offset":22113062,"length":117609},"htc-6a4a7145b1369b5d":{"offset":22230671,"length":169460},"htc-bb86c640c665f7c5":{"offset":22400131,"length":101612},"htc-6401f4adb586cfaa":{"offset":22501743,"length":77357},"htc-ddc763f709d2b5b6":{"offset":22579100,"length":27374},"htc-dccabcb0d4a405aa":{"offset":22606474,"length":74793},"htc-6e1381b6647edbee":{"offset":22681267,"length":127593},"htc-77665869d6f51479":{"offset":22808860,"length":55255},"htc-39425dec38664a3b":{"offset":22864115,"length":48966},"htc-18f5ac325209fad4":{"offset":22913081,"length":72866},"htc-0eb9f4426ab5d8da":{"offset":22985947,"length":66135},"htc-dba23a8f0c47ddb1":{"offset":23052082,"length":118257},"htc-a086e2764c0abd41":{"offset":23170339,"length":81139},"htc-c40321c423784be7":{"offset":23251478,"length":200202},"htc-c61aa113077b5cef":{"offset":23451680,"length":141574},"htc-77632e4f909da58f":{"offset":23593254,"length":89876},"htc-1157639fe340eb72":{"offset":23683130,"length":96497},"htc-48dd3251882e1522":{"offset":23779627,"length":24222},"htc-a7f8fdd45ba301f7":{"offset":23803849,"length":136816},"htc-90f04c224709ac2c":{"offset":23940665,"length":58671},"htc-6f41690d80c8a8b2":{"offset":23999336,"length":169123},"htc-945e60912113bba4":{"offset":24168459,"length":65317},"htc-280e1f88f772ec3c":{"offset":24233776,"length":143081},"htc-34fadc2fa767931c":{"offset":24376857,"length":87439},"htc-aaa0f1f21191196b":{"offset":24464296,"length":95955},"htc-249efab791e10293":{"offset":24560251,"length":110154},"htc-f3bcbbe6cbfb3505":{"offset":24670405,"length":61217},"htc-a2902089367ef836":{"offset":24731622,"length":148817},"htc-683225505a87b9d9":{"offset":24880439,"length":127001},"htc-4f1a2679eb840431":{"offset":25007440,"length":103122},"htc-36958538b5b1ee45":{"offset":25110562,"length":113631},"htc-bfaaef2163ddf728":{"offset":25224193,"length":113687},"htc-c68aaa42a6ac9d71":{"offset":25337880,"length":101441},"htc-e38c861fa4b779d7":{"offset":25439321,"length":87073},"htc-f20a63e1bd7e9c71":{"offset":25526394,"length":72184},"htc-e960ac6812f3005c":{"offset":25598578,"length":53759},"htc-f3e472bcc3e687e5":{"offset":25652337,"length":94420},"htc-ad951394e7a99fe2":{"offset":25746757,"length":215103},"htc-01b1d98676a5b225":{"offset":25961860,"length":208053},"htc-68ca6633c10d07d9":{"offset":26169913,"length":50418},"htc-3c05ffd63abd9ea2":{"offset":26220331,"length":63203},"htc-e511d3a4430aac99":{"offset":26283534,"length":38888},"htc-bb2673fc51ecaad3":{"offset":26322422,"length":103694},"htc-38f5fbfaae4052a8":{"offset":26426116,"length":156395},"htc-949bd05cd61f985d":{"offset":26582511,"length":70003},"htc-12b1c244a100ef85":{"offset":26652514,"length":61984},"htc-38acd3af9efb50f4":{"offset":26714498,"length":68154},"htc-814045db735286f0":{"offset":26782652,"length":96832},"htc-83c2759e7cb25a73":{"offset":26879484,"length":56723},"htc-ec9f0780bddb3fb4":{"offset":26936207,"length":28010},"htc-1d64ef29c97b798f":{"offset":26964217,"length":57055},"htc-1a5309d32c90a9a3":{"offset":27021272,"length":114975},"htc-b80fc917b705e95b":{"offset":27136247,"length":71575},"htc-2eb4a45a2e3ddd82":{"offset":27207822,"length":104530},"htc-571da379bc04a550":{"offset":27312352,"length":76679},"htc-632366b21003bc03":{"offset":27389031,"length":75292},"htc-f64edf0ff4660fb1":{"offset":27464323,"length":122612},"htc-bfc763083371290e":{"offset":27586935,"length":79691},"htc-414dff648871bbab":{"offset":27666626,"length":139369},"htc-392047faad04360f":{"offset":27805995,"length":91279},"htc-a994a8dc42ec743f":{"offset":27897274,"length":47230},"htc-f5276d1d68214bc8":{"offset":27944504,"length":70023},"htc-44c3bb871ebac63b":{"offset":28014527,"length":88714},"htc-9e09ccc87f3f13a4":{"offset":28103241,"length":79141},"htc-0492c4583aa9e288":{"offset":28182382,"length":137493},"htc-65d4c06a5b4800be":{"offset":28319875,"length":94367},"htc-00350cbfad203a1d":{"offset":28414242,"length":92878},"htc-e9ddad293a47544b":{"offset":28507120,"length":107501},"htc-49e4e1e85bbfe8f8":{"offset":28614621,"length":83771},"htc-c638d9f85df8f09c":{"offset":28698392,"length":104308},"htc-9835d25396e15856":{"offset":28802700,"length":30625},"htc-c5e2191c72cc18cf":{"offset":28833325,"length":29062},"htc-c3250cf8bae4fdf3":{"offset":28862387,"length":159255},"htc-a05b627440bbbb05":{"offset":29021642,"length":128532},"htc-e9b1f03369e37ab3":{"offset":29150174,"length":84995},"htc-9d5b2964d96ab532":{"offset":29235169,"length":145000},"htc-fc120554b9fc57fb":{"offset":29380169,"length":85946},"htc-1a65efb5c3b641c0":{"offset":29466115,"length":117441},"htc-0250e6ee464f70c8":{"offset":29583556,"length":77605},"htc-a5e465c958471c82":{"offset":29661161,"length":93472},"htc-9a9db7b859276bb5":{"offset":29754633,"length":113336},"htc-cf8cf91d51ff6fae":{"offset":29867969,"length":71803},"htc-4378c05c5f7be12d":{"offset":29939772,"length":116055},"htc-dea3a1be2e77f36a":{"offset":30055827,"length":70474},"htc-902ce562e2268ddc":{"offset":30126301,"length":177439},"htc-11b4b5d7abe0bafa":{"offset":30303740,"length":84130},"htc-adad77ab51fa2d94":{"offset":30387870,"length":67931},"htc-6573f2eb3d7f337c":{"offset":30455801,"length":116812},"htc-c8756846df80e0f4":{"offset":30572613,"length":30582},"htc-d051be3bc11e466c":{"offset":30603195,"length":67418},"htc-afde2c6a34186f7e":{"offset":30670613,"length":47898},"htc-47b0d27fb06bcb51":{"offset":30718511,"length":92906},"htc-a294a849e9a5f7fe":{"offset":30811417,"length":122768},"htc-20f6144a04ec886a":{"offset":30934185,"length":106446},"htc-35b2e221aa1e478b":{"offset":31040631,"length":72572},"htc-a1b0c1fdfc06567c":{"offset":31113203,"length":94976},"htc-322c053e9c0d5664":{"offset":31208179,"length":133934},"htc-a4b59bbb98523c61":{"offset":31342113,"length":83447},"htc-2a19546cdca86a1a":{"offset":31425560,"length":59387},"htc-4d2ca8f35f3b92a5":{"offset":31484947,"length":43238},"htc-d50d59c1ca77bcd1":{"offset":31528185,"length":87715},"htc-ecae5220671c39af":{"offset":31615900,"length":99602},"htc-afbed08955789550":{"offset":31715502,"length":81240}}
; },
"howtocook-recipes.json": function(module) { module.exports = {"revision":"58c1b9af7900a9489c340bca39ef94a9a62314b1","recipes":[{"id":"htc-b69537e9b0c4b779","name":"咖喱炒蟹","course":"main","category":"水产","path":"dishes/aquatic/咖喱炒蟹.md","ingredients":["青蟹（别称：肉蟹）","咖喱块（推介乐惠蟹黄咖喱）","洋葱","椰浆","鸡蛋","生粉（别称：淀粉）","大蒜"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n- 肉蟹 1 只（大约 300g） * 份数\n- 咖喱块 15g（一小块）*份数\n- 椰浆 100ml*份数\n- 鸡蛋 1 个 *份数\n- 洋葱 200g *份数\n- 大蒜 5 瓣 *份数","steps":["肉蟹掀盖后对半砍开，蟹钳用刀背轻轻拍裂，切口和蟹钳蘸一下生粉，不要太多。撒 5g 生粉到蟹盖中，盖住蟹黄，备用","洋葱切成洋葱碎，备用","大蒜切碎，备用","烧一壶开水，备用","起锅烧油，倒入约 20ml 食用油，等待 10 秒让油温升高","将螃蟹切口朝下，轻轻放入锅中，煎 20 秒，这一步主要是封住蟹黄，蟹肉。然后翻面，每面煎 10 秒。煎完将螃蟹取出备用","将螃蟹盖放入锅中，使用勺子舀起锅中热油泼到蟹盖中，煎封住蟹盖中的蟹黄，煎 20 秒后取出备用","不用刷锅，再倒入 10ml 食用油，大火让油温升高至轻微冒烟，将大蒜末，洋葱碎倒入，炒 10 秒钟","将咖喱块放入锅中炒化（10 秒），放入煎好的螃蟹，翻炒均匀","倒入开水 300ml，焖煮 3 分钟。","焖煮完后，倒入椰浆和蛋清，关火，关火后不断翻炒，一直到酱汁变浓稠。","出锅"],"tips":"- 做法参考：十几年澳门厨房佬教学挂汁的咖喱蟹怎么做","kcal":815.0,"difficulty":"★★★★"},{"id":"htc-b9a1d9770073562a","name":"响油鳝丝","course":"main","category":"水产","path":"dishes/aquatic/响油鳝丝.md","ingredients":["鳝丝","大蒜","姜末","料酒","生抽","蚝油","老抽","食用盐","白糖","胡椒粉","淀粉","蒜末","葱花","猪油"],"amountText":"每次制作前需要确定计划做几份。一份够 2 个人吃。\n\n每份：\n\n- 鳝丝 400 g\n- 大蒜 40 g\n- 姜末 20 g\n- 料酒 13 g\n- 生抽 3 g\n- 蚝油 2 g\n- 老抽 2 g\n- 食用盐 2 g\n- 白糖 6-15 g\n- 胡椒粉 3.5-8 g\n- 淀粉 10 g\n- 水 50 g\n- 蒜末 40 g\n- 葱花 15 g\n- 猪油 20 g","steps":["将鳝鱼切成三段后切成细丝","加入 0.5 g 胡椒粉、3 g 料酒搅拌均匀，再加入 5 g 香油腌制","热油滑锅","加入植物油，烧到 6 成热","加入一半蒜末和全部姜末，翻炒几下","加入鳝丝，中火爆炒 30 秒","边缘淋入 10 g 料酒，翻炒几下","加入生抽，炒匀","加入蚝油、老抽，翻炒几下","加入食用盐、白糖、3 g 胡椒粉，炒匀","淀粉和水混合为水淀粉，倒入锅中，收汁至浓稠","装盘，撒上蒜蓉、葱花","另起锅烧热，加入猪油，烧至七成热，浇在鳝丝上"],"tips":"- 不能将鳝鱼的血洗得太干净，否则鳝鱼很容易发黑发臭\n- 鳝鱼可以让摊主帮忙宰杀\n- 可以多加一些胡椒粉和白糖，有利于去腥增香\n- 参考资料：“响油鳝丝”的家常做法，味道很赞，先收藏了 - YouTube","kcal":556.0,"difficulty":"★★★"},{"id":"htc-e2a148eb6cf115e2","name":"小龙虾","course":"main","category":"水产","path":"dishes/aquatic/小龙虾/小龙虾.md","ingredients":["小龙虾","油","香叶","八角","桂皮","青花椒","花椒","子弹头辣椒","葱姜蒜","郫县豆瓣","黄豆酱","啤酒","生抽","盐"],"amountText":"以下是两斤小龙虾的量，按比例调整就好。\n\n- 小龙虾 = 2 斤\n- 油 = 70 毫升（这是平时炒菜 3 倍量）\n- 香叶 = 两片\n- 八角 = 一个\n- 桂皮 = 3 克\n- 青花椒 = 10 克\n- 花椒 = 10 克\n- 子弹头辣椒 = 5 克\n- 葱 = 一根大葱\n- 姜 = 30 克\n- 蒜 = 7 瓣大蒜\n- 郫县豆瓣 = 30 克\n- 黄豆酱 = 30 克\n- 啤酒 = 500 毫升\n- 生抽 = 30 毫升\n- 盐 = 10 克","steps":["小龙虾刷干净去虾线，葱切 2cm 葱段，姜蒜切末。","烧油，油微热, 下香叶、八角、桂皮、青花椒、花椒、子弹头辣椒。","香料出香气之后下锅葱姜蒜","葱姜蒜爆香后，加入郫县豆瓣、黄豆酱，炒出红油。","下小龙虾，翻炒至变色。","加入啤酒，等啤酒烧开后加入生抽，盐。","将小龙虾完全煮熟后出锅。"],"tips":"饭店应该都是油炸一遍，家庭油炸的话，太浪费了，所以在这个菜谱里用油比炒菜油多一些煎一下，实测同样好吃。\n\n去虾线后的虾肉比不去虾线的虾肉口感差一些，并且小龙虾去虾线对新手是一个挑战，能接受虾线的情况下不去虾线也可以。","kcal":571.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E5%B0%8F%E9%BE%99%E8%99%BE/%E6%88%90%E5%93%81.jpg"},{"id":"htc-6417780c575ca5ed","name":"干煎阿根廷红虾","course":"main","category":"水产","path":"dishes/aquatic/干煎阿根廷红虾/干煎阿根廷红虾.md","ingredients":["阿根廷红虾（选用了速冻虾）","海盐（研磨装）","黑胡椒（研磨装）","白葡萄酒","生抽","香菜","柠檬","洋葱","生姜","大蒜"],"amountText":"- 阿根廷红虾 2-3 只\n- 海盐 5g\n- 黑胡椒（研磨装）\n- 白葡萄酒 20ml\n- 生抽 1ml\n- 香菜 3 片\n- 柠檬 1 片\n- 洋葱 10g\n- 生姜 10g\n- 大蒜 10g","steps":["阿根廷红虾解冻，最好是提前 1 天从速冻取出放到冷藏里自然解冻，能更好保持风味和口感。可买已经开背去虾线的，节省了不少时间","解冻好的红虾洗净擦干备用，注意这里一定要沥干水分，赶时间可以用厨房用纸吸干水分","生姜切片，洋葱切小方块，香菜洗干净后，叶茎分离，把香菜叶切碎，大蒜压碎切成小块碎末","大火热锅，热锅后倒入两调羹橄榄油，等油温升高后，放入生姜片，洋葱块和香菜茎煸炒","约 1 分钟后取出生姜，洋葱和香菜茎，弃用","调中大火，放入红虾开始煎，注意所有虾需要单面都完整接触平底锅，煎约 2 分钟，同时给每只虾刷上一层油","待底面虾壳有微微焦黄时翻面，并撒入大蒜碎末，轻微晃动平底锅使得受热均匀","约 1 分钟后添加 20ml 白葡萄酒","再煎 1 分钟后调中小火，均匀撒上一层盐和黑胡椒","给每只虾滴上一滴生抽","撒上香菜叶，装盘","切好柠檬片，摆放到盘边即可"],"tips":"- 柠檬可提升虾的口感，但偏酸，可以根据喜好添加，也可以不用\n- 趁热吃","kcal":309.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E5%B9%B2%E7%85%8E%E9%98%BF%E6%A0%B9%E5%BB%B7%E7%BA%A2%E8%99%BE/%E5%B9%B2%E7%85%8E%E9%98%BF%E6%A0%B9%E5%BB%B7%E7%BA%A2%E8%99%BE.jpg"},{"id":"htc-cc2c4f786f63e19d","name":"微波葱姜黑鳕鱼","course":"main","category":"水产","path":"dishes/aquatic/微波葱姜黑鳕鱼.md","ingredients":["原料：","黑鳕鱼，带皮","调味料：","青葱","姜","料酒","酱油","芝麻油","花生油","工具：","密封袋"],"amountText":"每 2 份：\n\n- 黑鳕鱼，带皮，2 片，450g（本菜谱主角，所有调料可根据鳕鱼的实际重量进行比例调整）\n- 青葱，葱白，25g。\n- 青葱，葱绿，10g。\n- 姜，13g。\n- 料酒，5mL。\n- 酱油，25mL。\n- 芝麻油，2mL。\n- 花生油，50mL。","steps":["鱼片分别放入密封袋，鱼皮向下放在盘子中。","取葱白切丝 25g，姜去皮后切丝，10g，混合在一起后分成两半，分别放在袋内鱼片上。","每个袋子倒入 2.5mL 料酒。","封好密封袋，放入微波炉中，中火（800 瓦）微波至*不透明且容易散开*时（约 3.5-5 分钟），从袋中取出鱼片。","去除青葱和姜。","取酱油 25mL，芝麻油 2mL，混合均匀后平均淋在两片鱼片上。","取葱绿切细丝 10g，姜去皮后切丝 3g，混合后分成两份撒在鱼片上。","取花生油 50mL，在小锅中加热至 190℃。","将热油淋到放油葱绿的鱼片上，立刻上桌。"],"tips":"使用海鲈鱼、罗非鱼、大比目鱼或者龙脷鱼\n\n| 鱼类     | 是否切片 | 重量 | 微波时间  |\n|----------|----------|------|-----------|\n| 海鲈鱼   | 整条     | 450g | 6.5 分钟  |\n| 罗非鱼   | 整条     | 800g | 6 分钟    |\n| 大比目鱼 | 切片     | 170g | 2.25 分钟 |\n| 龙脷鱼   | 切片     | 170g | 1.5 分钟  |\n\n其他变化\n\n- 如果想让香气更为浓郁，在微波前可将葱姜与料酒均匀涂抹在鱼片的两侧，再进行微波加热。","kcal":749.0,"difficulty":"★★★"},{"id":"htc-eb849be42cbb064b","name":"水煮鱼","course":"main","category":"水产","path":"dishes/aquatic/水煮鱼.md","ingredients":["巴沙鱼","蔬菜（比如土豆片/豆芽/花菜/生菜/……）","红油豆瓣酱","藤椒油","菜籽油","白胡椒粉","蒜瓣","盐","糖","量杯","厨房秤（可选）","大不锈钢碗"],"amountText":"以下用量适合 3 至 5 人食用。\n\n- 巴沙鱼 500g\n- 蔬菜（比如土豆片/豆芽/花菜/生菜/……） 可有不同搭配，推荐合计重量 300g 至 500g\n- 红油豆瓣酱 40g （不怕辣想多加红油就多加 10 至 20g）\n- 豆豉 10g （可选）\n- 藤椒油 10ml\n- 菜籽油 25ml\n- 白胡椒粉 3g\n- 大蒜 2 瓣\n- 盐 5g\n- 糖 2g","steps":["准备：巴沙鱼若是从冷冻柜里取出，需要放室温自然解冻 5 小时再做切片处理。","切片：巴沙鱼撇成薄片，约 5cm 长，3cm 宽。","腌制：将切好片的巴沙鱼放入大不锈钢碗中","加入 30g 豆瓣酱，3g 盐，10ml 藤椒油，3g 白胡椒粉","用手抓匀后加入 5ml 菜籽油收尾封住口味","常温静置至少 30 分钟入味。","备菜：大蒜切成蒜末。以 300g 花菜，200g 生菜为例，将花菜与生菜洗净。","焯水与炒菜：花菜开水锅焯水备用；将生菜洗净晾干，炒熟备用（不用放油）。","炒豆瓣酱：热锅冷油（菜籽油 20ml），加入 10g 豆瓣酱，10g 豆豉（可选），加入蒜末，中火慢炒。","汆鱼片：加入 150ml 热水，水很快开后加入腌制好的鱼片，轻轻翻动让鱼片在水中散开，加入 2g 盐和 2g 糖调味（此时可根据个人口味调整盐的用量）。水再次沸腾后即可盛盘。","盛盘：先将熟的蔬菜盛至大碗中，然后将热的鱼片盛在蔬菜上面，浇上锅中剩余热汤即可！"],"tips":"- 垫底的蔬菜组合及用量可自由发挥，但需要注意各种蔬菜的特点，比如改成土豆的时候，需要将土豆片/土豆块煮熟（可以用筷子戳一戳确认）。\n- 红油豆瓣酱（辣度）以及盐的用量可根据个人口味调整。\n- 注意切鱼片的时候可以垂直于鱼片长条的方向先剁成 5cm 的鱼块，然后翻转 90 度斜着撇成薄片。\n- 腌制的时候注意不要太用力抓。\n- How to Fillet a Fish 怎样给鱼剔骨\n\n参考资料","kcal":248.0,"difficulty":"★★★★"},{"id":"htc-4dbabae176214aaa","name":"油焖大虾","course":"main","category":"水产","path":"dishes/aquatic/油焖大虾/油焖大虾.md","ingredients":["黑虎虾 or 明虾、","葱、姜","料酒、盐、冰糖、植物油"],"amountText":" 1 人食用的版本。\n\n- 虾 10 只\n- 花椒 5g\n- 葱 50g\n- 姜 20g\n- 黄酒 30g\n- 盐 3g\n- 冰糖 10g\n- 植物油","steps":["剪虾枪到根上，虾须虾爪都剪掉，沙包挑掉，开背虾线挑出来，洗净备用","炸料油\n油温三成热放花椒，油热离火，放葱姜（不要让油变色最好）葱稍微变黄沥油 （葱油弄多了可以留着作为拌面使用）。","下油，虾摆放整齐，两面变色后轻轻摁虾头\n放姜米（姜切成细颗粒）\n黄酒 30g\n水两小碗\n盐 3g\n冰糖 10 克","大火烧开转小火盖盖子闷（中途不能再加汤水，不要开盖）","皮亮虾弯就可以起锅，虾摆盘","收汁（过滤后倒回锅里收浓，放葱油 ） 汤汁剩余 1/4 时。","浇汁","完成","开吃✅"],"tips":"- 做法参考：B 站老饭骨视频从小吃到大的油焖大虾居然是假的？泰斗级大师还原真·味道","kcal":584.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E6%B2%B9%E7%84%96%E5%A4%A7%E8%99%BE/%E6%B2%B9%E7%84%96%E5%A4%A7%E8%99%BE.jpg"},{"id":"htc-711ab5d8b4ee07be","name":"烤鱼","course":"main","category":"水产","path":"dishes/aquatic/混合烤鱼/烤鱼.md","ingredients":["草鱼（农贸市场或者超市让店家杀掉，去除不要的器官）","大葱","料酒","白胡椒粉","食用盐","大蒜","桂皮","八角","香叶","青花椒","干辣椒段","灯笼椒","火锅底料（随意）","千张","绿豆芽","洋葱","豆瓣酱","芹菜段","熟花生米","白芝麻","香菜（放更好吃，根据个人口味可放可不放）"],"amountText":"每份：\n\n- 草鱼 大约三斤\n- 大葱 半根\n- 食用油 20ml\n- 料酒 10-15ml\n- 食用盐 5-10g\n- 白胡椒粉 5g-10g\n- 桂皮 一小片\n- 八角 两个\n- 大蒜粒 八个\n- 香叶 两张\n- 青花椒 一小把\n- 干辣椒段 10 个\n- 灯笼椒 4 个\n- 芹菜段 两根\n- 洋葱 半个\n- 千张 一张","steps":["草鱼（一般 3 斤 ）从背部切开，两面沿着鱼的背部往下划几刀，不要划到鱼肚皮，不然不易定型\n可以用热水浇在鱼身上洗去粘液或者用刷子在流动水龙头下面不停的刷洗，直到摸着没有黏糊糊的手感。","把鱼放到容器中，加入料酒，10g 白胡椒粉，5g 食盐抹匀腌制二十分钟入味。","把半根大葱切成一块一块，大蒜粒中间切开，和八角香叶桂皮放在一个容器中","干辣椒段中间一分为二切开并和灯笼椒装在一个容器中","芹菜切小段","豆芽焯水","千张焯水切成丝","洋葱切成丝。","烤制鱼\n家里有烤箱的可以在烤盘刷上底油，鱼皮朝下，直到烤制两面金黄，然后撒上孜然粉\n如果没有烤箱，可以热锅热油，锅的两边撒上 2g 食盐，下入草鱼开始煎，刚下入的时候不要着急翻动，等一面定型后再翻面，煎制两面金黄，撒上孜然粉，出锅装在盘子里准备。","锅中撒上 20ml 食用油，等到油热后，把大葱大蒜八角香叶倒入炒香","加上一包火锅底料的一半和 15-20g 豆瓣酱，炒出红油","加入 5g 白糖，10g 食盐，5ml 生抽调味，倒入和食材齐平的清水煮开","依次下入芹菜段，豆芽，千张丝，不用煮熟，稍微烫一下后铺上洋葱丝，放上烤鱼","加入干辣椒，灯笼椒，青花椒","另一个锅烧油，油热后浇在刚加入的辣椒上面激发出香味","最后撒上熟花生米，葱花，白芝麻，香菜","煮 5-6 分钟，美味即成。"],"tips":"- 技术总结：上述\n  - 这道菜的食盐，胡椒粉，孜然粉，食用油，生抽，白糖等的使用量，根据个人口味和食材比例做决定，并不需要严格按照上述分量来做。","kcal":2152.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E6%B7%B7%E5%90%88%E7%83%A4%E9%B1%BC/%E7%83%A4%E9%B1%BC.jpg"},{"id":"htc-651c621bb1384518","name":"清蒸生蚝","course":"main","category":"水产","path":"dishes/aquatic/清蒸生蚝.md","ingredients":["生蚝","葱","蒜","姜","酱油","刷子"],"amountText":"* 饮用水 1 升\n* 生蚝 6 个\n* 葱 3 颗\n* 蒜 6 瓣\n* 姜 1 小块\n* 酱油 每个生蚝 1 ml","steps":["将生蚝用刷子刷干净（没有刷子用牙刷）。","蒸锅中放水，将蒸屉放上之后，将 6 个生蚝平铺在蒸屉，使用 50%功率，蒸 3 分钟。","用右手拿着湿抹布掀开烫锅盖，将每个生蚝的外壳掀开一半去掉，生蚝的凸面向下，平面向上，每个放 1 根姜丝,10g 蒜末放到生蚝上。","关上烫锅盖，100%功率蒸 3.5 分钟。","停火，用右手拿着抹布掀开烫锅盖，每个放 5ml 酱油。","盛盘。"],"tips":"","kcal":184.0,"difficulty":"★★★"},{"id":"htc-547705f2774cf0ed","name":"清蒸鲈鱼","course":"main","category":"水产","path":"dishes/aquatic/清蒸鲈鱼/清蒸鲈鱼.md","ingredients":["鲈鱼（害怕杀鱼的同学可以让店家帮忙杀）","香葱","姜","食用油","蒸鱼豉油","料酒","食用盐"],"amountText":"每份：\n\n- 鲈鱼 一条\n- 香葱 三根\n- 姜  一块\n- 食用油 10-15ml\n- 蒸鱼豉油 10-15ml\n- 料酒 10-15ml\n- 食用盐 5-10g","steps":["姜切片切丝、香葱的葱白切段，葱绿切丝，切丝后放入冷水浸泡备用。","鲈鱼处理好后洗净，用厨房纸擦干，两面分别划几刀，用盐洗掉鱼身的粘液，并用 10g 盐抹遍鱼身的内外，腌制 10 分钟以上。","补充一个鲈鱼改刀和摆盘的方法，改刀后可以让鲈鱼立起来蒸，均匀受热，同时吃起来更加方便，无需翻面。","鱼肚内塞上姜和葱白，鱼身也撒上姜和葱白，量为备用的一半。蒸鱼的碟子用筷子将鱼跟碟子隔开蒸","水烧热感觉到水温后放进入鱼","大火清蒸 10 分钟。","蒸好的鱼，用干净的盘子装起来并去除身上姜蒜","鱼身浇上 15ml 蒸鱼豉油","鱼身重新撒上姜和葱丝，锅内加上 10ml 食用油并烧热，将食用油淋至鱼身即可出菜"],"tips":"- 技术总结：\n  - 这道菜属于有手就行，关键点在于火候，鱼的大小跟火候都会相关，太久会导致鱼肉太老极度影响口感，太短会导致部分鱼肉没熟。所以大火蒸鱼一般是 10 分钟内较佳。\n  - 切记蒸鱼需要用筷子隔开装鱼的盘子，这样做的好处有两点：\n    - 1、鱼在蒸的过程中会将水滴到盘子，如果鱼直接接触会导致鱼食用时会腥。\n    - 2、能够将鱼均匀受热。\n  - 这道菜难度系数简单，而且味道非常棒哦","kcal":385.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E6%B8%85%E8%92%B8%E9%B2%88%E9%B1%BC/%E6%94%B9%E5%88%80.jpg"},{"id":"htc-61ffbcb05ceb03ee","name":"白灼虾","course":"main","category":"水产","path":"dishes/aquatic/白灼虾/白灼虾.md","ingredients":["活虾","洋葱","姜","蒜","葱","食用油","酱油","料酒","芝麻","蚝油","香醋"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n- 虾 250g * 份数（建议 1-2 人份）\n- 葱 一根\n- 姜 一块\n- 洋葱 一头\n- 蒜 5-8 瓣\n- 食用油 10-15ml\n- 料酒 20 ml\n- 酱油 10-15ml\n- 芝麻 一把\n- 香醋 10 ml\n- 蚝油 10 ml","steps":["洋葱切小块，姜切片，平铺平底锅。","活虾冲洗一下（去除虾线、剪刀减掉虾腿虾须子都是可选操作），控水，铺在平底锅的洋葱、姜片之上。","锅内倒入料酒，盖上锅盖，中火 1 分钟，小火 5 分钟，关火 5 分钟。","和上一步并行操作，制作蘸料：\n葱切成葱花、蒜切碎、倒入酱油、芝麻、香醋，搅拌之。\n油烧热，淋入蘸料。","虾出锅，用干净的盘子装好。"],"tips":"- 技术细节：\n  - 开始不能大火、防止糊底。\n  - 如果锅盖有通气口、时间要相应调节一下（考虑增加 30 秒中火）。\n  - 蘸料其实也是可选的、也可以是纯的醋，大自然馈赠的鲜虾在没有水带走冲淡鲜甜的情况下口感味道都非常棒的。","kcal":519.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E7%99%BD%E7%81%BC%E8%99%BE/%E7%99%BD%E7%81%BC%E8%99%BE.webp"},{"id":"htc-95caf6ad1a8ca8c1","name":"糖醋鲤鱼","course":"main","category":"水产","path":"dishes/aquatic/糖醋鲤鱼/糖醋鲤鱼.md","ingredients":["鲤鱼","番茄酱","白糖","白醋","淀粉","盐","葱","姜","料酒","香菜一颗","盆（两个）","菜刀一个","笊篱一个、锅铲一个"],"amountText":"注意，该菜只有 3 人以上版本（过大或太小的鱼都是不合适的），所以不需要公式计算，特别适合家庭聚餐时食用，如年夜饭\n\n- 鲤鱼 = 约 3 斤\n- 清水 = 50g\n- 番茄酱 = 40g\n- 白糖 = 20g\n- 白醋 = 10g\n- 淀粉 = 10g\n- 盐 = 30g\n- 大葱 = 30g（约半颗）\n- 姜 = 30g\n- 料酒 = 25g","steps":["将鱼清洗干净，确保无鱼鳞等异物","将鱼头朝左，鱼肚朝下，右手持刀。刀竖直切下 1cm，按紧鱼身往左片 3-4cm，再将鱼片中间轻轻划一刀","将鱼放进盆里，然后将大姜切片，大葱切段（随便切切就行了，主要是需要去腥味）","用吃奶的力气将大葱大姜里的汁水挤到盆中","加入 20g 盐，25g 料酒，然后给鲤鱼搓个澡，涂抹均匀","（腌鱼时间越长，鱼腥味就越小，推荐腌 30 分钟以上）","找个干净的盆，加入 100g 面粉、200g 淀粉、180g 水、5g 盐，用手将其搅拌均匀，面糊此时粘稠呈可拉丝状态，然后打入一个鸡蛋，再次搅匀","等待 30 分钟","将鱼放在案板上，用干毛巾将鱼身上的水擦干（这样可以更好的挂糊）","将盆冲洗干净，用干毛巾擦干","起锅烧油，加入约 1L 的油，将油温烧至 7 成热，约 200-240 度","捏起鱼的尾巴，将鱼头沉入锅底，用勺子往鱼的身上淋热油，待面糊成型后，将鱼慢慢放入锅中，拿锅铲轻轻铲起鱼的头部，然后垫上笊篱。防止底部炸糊。","准备一个盛鱼的盘子，放在锅的旁边。","用锅铲从鱼身处轻轻铲入，两个工具配合鱼翻个身。再炸两分钟，还是同样的方式（笊篱托着鱼头，锅铲托着鱼身，将鱼盛入盘中）","将锅中的油倒入擦干的盆中，放置一边，然后将锅刷干净","将 50g 清水、40g 番茄酱、20g 白糖、10g 白醋放入小碗中，搅拌均匀","再准备一个小碗加入 10g 淀粉、10g 水，搅拌成水淀粉","开大火将锅烧热，然后倒入之前准备的料汁，大火烧开，转小火","加入调好的水淀粉，边倒边搅拌，然后 20 秒后关火","将熬好的糖醋汁用勺子均匀地浇在鱼身上，可以加点香菜或葱花点缀，糖醋鲤鱼就做好了","这里的糖醋汁熬的有点稠了......"],"tips":"这道菜难度系数算中等吧，对新手还是不太友好的......","kcal":1011.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E7%B3%96%E9%86%8B%E9%B2%A4%E9%B1%BC/%E8%85%8C%E5%88%B6.jpg"},{"id":"htc-a5ad40355b767e44","name":"红烧鱼","course":"main","category":"水产","path":"dishes/aquatic/红烧鱼.md","ingredients":["姜、蒜瓣、干辣椒","油、盐、料酒、醋、酱油、白砂糖","鱼","注意这些材料都是经验计算得出，除了香菜外其他多了并不是一件好事儿","蚝油","葱","香菜","小米椒","味精（鸡精）"],"amountText":"* 鱼 建议新手以一条中等大小的鲫鱼上手，提前划好花刀，方便成熟（不然鱼背上容易夹生）\n* 姜丝，以正常老姜切 2-3 片，然后片丝即可\n* 蒜瓣 3-4 个，拍碎或者切碎或者切片\n* 干辣椒（依照个人口味）2-3 个，切碎\n* 香菜按照个人口味\n* 盐 10g，如果辣椒辣度高，建议多一点\n* 醋 5ml\n* 酱油 5ml\n* 白砂糖 10g\n* 葱 1-2 根，正常就撒葱花\n* 小米椒 1-2，不放也可以，过来人的经验，最多放 2 个，不然辣度过高要菊花残。\n* 味精，看个人口味，不要放多，5g 即可。\n* 蚝油，5g 即可，和味精一个道理","steps":["姜蒜准备好，切碎","干辣椒切碎，和姜蒜一起","加入 30-50ml 油，等待锅热...","放入擦干水分的鱼（不想被热油溅一身的话），然后晃动锅，用热油煎鱼，注意这过程一定要小火","将鱼翻面，重复上面油煎过程","放入姜蒜辣椒，翻炒出香味","倒入料酒，稍微多一点，此过程注意安全，会起大量油烟","倒入醋（喜欢醋可以多放一点）","然后放入白砂糖，酱油（老抽)","加入冷水，以刚好淹没鱼身为宜，然后调成中火，盖上锅盖，大概 1 分钟后将鱼翻身，继续盖上锅盖","3-4 分钟后，加入盐、小米椒、蚝油（味精、鸡精等），然后继续盖上锅盖，后续继续要翻身","当锅内汤汁收汁到鱼的脊背线上的鱼鳍下面一点点的时候（或者汤汁不多的时候），转小火，加入香菜，葱花，然后盖上锅盖 20 秒，关火","起锅"],"tips":"","kcal":570.0,"difficulty":"★★★★"},{"id":"htc-961ae3ea5f72116b","name":"红烧鱼头","course":"main","category":"水产","path":"dishes/aquatic/红烧鱼头.md","ingredients":["注：如果有可能，尽量另准备一把菜刀，超市或市场上均有廉价且刀片更厚的菜刀，刀片厚度在 5-7mm 为最佳。","大葱、姜、大蒜、香菜、美人椒","油、盐、鸡精、生抽、老抽、陈醋、黑胡椒粉、料酒","八角、干辣椒","鱼头一个","注：市场直接贩卖的鱼头一般分为两种：白鲢、花鲢。前者价格便宜，后者价格略贵，但口感也更佳！"],"amountText":"注意，这道菜仅有足够 2 人食用的版本。\n\n* 鱼头一个\n* 大葱 200g\n* 姜 80g\n* 蒜瓣 3-4 个\n* 美人椒 1/4 个\n* 香菜 4 棵\n* 八角两个，干辣椒五个","steps":["葱、姜、蒜、香菜、美人椒分别清洗干净。","干辣椒与八角稍微冲洗即可。","大葱切两半。后半段大葱（葱白处）切段，每段长度约 4cm。前半段（葱叶处）先切段，再将每段劈为四瓣。","姜切片，每片厚度约 3mm。","大蒜拍碎。","拿出两棵香菜去根，切为 1.5cm 香菜碎。","将美人椒切为厚度为 3mm 的辣椒圈。","干辣椒切四段。","注：下文所述的鱼身是购买鱼头时所附带的鱼肉。","将鱼头去鳞，清洗鱼头处未被清理干净的内脏。","剁去鱼鳍、清理鱼鳃。","将鱼头下巴与鱼身连接的地方剁开，鱼身剁块，鱼头剁成四/六瓣。\n注：鱼的处理很难用文字完全表述，可以搜索鱼头处理相关视频。","将剁好的鱼头进行清洗，最好洗掉鱼块上滞留的血水。","将清洗好的鱼块放入盆中，加入 5g 盐、10g 生抽、10g 料酒。放入葱（前半段切碎的那个）、1/3 姜片。将其拌匀，静置 1-2 小时。","加入 30ml 油，等待锅热...","油热，将锅关至小火\n如果不明白为何要这样做，请查看学习炒与煎中的翻炒辅料。","放入姜片，慢慢翻炒，以姜片中的大部分汁水被炒出，以金黄色为准。","放入葱段，翻炒至葱段略显发白。","放入蒜碎、八角、干辣椒，翻炒 5 秒。","将腌制好的鱼头倒入锅中，翻炒 2-3 分钟。","倒入 500ml 清水，加入 2g 盐、3g 鸡精、5g 生抽、3g 老抽、5g 料酒、2g 黑胡椒粉、3g 陈醋。","将两棵香菜放入锅中，盖上锅盖。","调至大火，将水烧开。","调至中火，慢焖入味。","当汤汁减少一半时，打开锅盖。","调至大火收汁，汤汁剩余 1/3 时，关火盛至小盆中。","注：将锅中的汤汁均匀淋到鱼头上，盛盘时可以将锅中煮的香菜放入小盆底部，这样能让成品菜好看又好吃。","将香菜放至已经盛出的鱼头上，把切好的美人椒圈放在香菜之上。","色香味俱全的红烧鱼头出炉！"],"tips":"","kcal":333.0,"difficulty":"★★★★"},{"id":"htc-2e80c786dc11857d","name":"红烧鲤鱼","course":"main","category":"水产","path":"dishes/aquatic/红烧鲤鱼.md","ingredients":["大葱、姜、大蒜、干辣椒","油、盐、生抽、老抽、陈醋、蚝油、料酒、白糖","鲤鱼、五花肉"],"amountText":" 2 人食用的版本。\n\n- 鲤鱼 （大约 2 斤）\n- 五花肉 100g\n- 大葱 200g\n- 姜 80g\n- 蒜瓣 3-4 个\n- 干辣椒两个\n- 白糖 50g","steps":["注：下文所述的鱼是购买时卖家简易处理后的，已刮鱼鳞已去内脏。","葱、姜、蒜、干辣椒分别清洗干净。","葱白处切段，每段长度约 4cm，再将每段劈为四瓣。","姜切片，每片厚度约 3mm。","一个大蒜拍碎切末，其余蒜切为二瓣。","干辣椒切四段。","五花肉切片，约 4cm*4cm。","清洗鱼。","鱼背肉厚处拉几道斜口，方便入味","锅里多倒点油，烧至 7 成热（刚刚开始冒烟），下入鱼炸 1 分钟至鱼皮稍稍变硬捞出备用（注意不要一下锅就拨弄鱼，等炸一会再拨弄、翻面），炸鱼的油倒出，锅里留一点底油","将锅里底油烧热，下入五花肉，煸出香味。","放入干辣椒、葱、姜、蒜瓣，翻炒 1 分钟。","将炸好的鱼倒入锅中。","沿锅边倒入\n50ml 料酒\n50ml 陈醋\n50ml 味极鲜\n20ml 老抽调色\n5ml 蚝油提鲜\n5g 匙盐\n50g 白糖\n清水没过鱼面。","调至中火，将水烧开。","调至小火，慢焖入味。","15 分钟 后，打开锅盖，挑出锅里的葱、姜、蒜、干辣椒。","调至大火收汁，汤汁剩余 1/4 时，撒点蒜末，关火盛出。","红烧鲤鱼出锅！"],"tips":"基于下列原因，需要在红烧鲤鱼中添加五花肉：\n\n- 五花肉煸炒的时候会出猪油，相比较于植物油，动物油脂更香。\n- 煸炒至金黄的五花肉炖煮过后吃起来也很香的，相当于配菜。\n- 鱼类本身脂肪含量少，所以香味欠缺，着重的是肉质的口感。所以一般做鱼类菜都建议用猪油，想要一锅奶白香醇的鱼汤。猪油是最好的选择~","kcal":1051.0,"difficulty":"★★★★"},{"id":"htc-0ed628aba05a38c9","name":"肉蟹煲","course":"main","category":"水产","path":"dishes/aquatic/肉蟹煲.md","ingredients":["肉蟹（推荐优先级从高到低：缅甸黑蟹、青蟹、梭子蟹、大闸蟹）","虾（可选）","土豆","年糕（推荐硬年糕，新鲜年糕亦可）","洋葱","大蒜","生姜","干辣椒","青椒","红椒","蚝油","海鲜酱（可选）","黄豆酱（可选）","甜面酱（或烧烤酱，可选）","番茄酱（没有就挤半颗番茄碾碎）","淀粉（玉米淀粉或土豆淀粉）","冰糖","鸡精","白胡椒粉","料酒（可使用黄酒替代）","生抽","老抽","啤酒","清水"],"amountText":"每次制作前需要确定计划做几份。一份够 3-4 个人吃。\n\n每份：\n\n- 肉蟹 500 g\n- 虾 200 g\n- 土豆 450 g\n- 年糕 200 g\n- 洋葱 100 g\n- 大蒜 20 g（如果放了虾，追加 10 g）\n- 生姜 15 g\n- 干辣椒 5 g\n- 青椒 30 g\n- 红椒 30 g\n- 蚝油 20 g\n- 食用油 30-50 ml（如果放了虾，追加 10 ml；油炸另需 500 mL）\n- 海鲜酱 15 g（替代：蚝油 12 g + 白砂糖 3 g）\n- 黄豆酱 15 g（替代：生抽 12 ml + 老抽 2 ml + 白糖 1 g）\n- 甜面酱 10 g（替代：白糖 5.5 g + 生抽 4 ml + 老抽 0.5 ml）\n- 番茄酱 10 g\n- 淀粉 40 g\n- 冰糖 10 g\n- 鸡精 3 g\n- 白胡椒粉 2 g（如果放了虾，追加 1 g）\n- 料酒 15 ml\n- 生抽 20 ml\n- 老抽 5 ml\n- 啤酒 200 ml（如果放了虾，追加 50-100 ml）\n- 清水 800 ml（如果放了虾，追加 200 ml）","steps":["土豆切块为各边均为 3 cm 的立方体，青/红椒切成边长 4 cm 的菱形片，洋葱切成 3 cm 宽的月牙瓣，年糕切成 1 cm 厚片","螃蟹切成 50-80 g 的块，裹薄淀粉，180 °C 油温炸 1 分钟捞出","锅中放油，蒜姜干辣椒爆香，放所有酱料 + 冰糖小火炒出红油，注意别糊底","加螃蟹、土豆、啤酒和清水，烧开转小火炖 12 分钟","放年糕和青红椒，开大火收汁到汤汁可以附着在物品表面，最后撒白胡椒粉"],"tips":"- 建议冷冻 20 分钟让螃蟹昏迷（别冻硬！），或用筷子从口器插入破坏神经\n- 如果使用的是冷冻蟹，完全解冻蟹脚容易掉，并且容易造成肉质流失。建议半解冻后裹粉油炸，并将油炸时间延长至 2 分钟\n- 如果灶具功率较小，食材下油锅后容易迅速降温，建议油温预热到 200 °C，并且分多批次油炸\n- 务必去掉蟹胃（三角包）、蟹腮、蟹心（六角形白片）\n- 裹淀粉的螃蟹下锅前务必擦干，热油遇水容易飞溅\n- 死蟹绝对不能用（买来的就是冷冻的除外，但是解冻后未及时使用的也不行）\n- 不与柿子、浓茶同食\n- 痛风患者慎食\n- 年糕切片后泡冷水，下锅前冲洗不容易粘锅，下锅后放在表面，沉入锅底容易糊锅\n- 要是被螃蟹夹了或者烫伤了，先用冷水冲 15 分钟，严重的话及时就医，如果伤口比较深务必就医","kcal":2111.0,"difficulty":"★★★★"},{"id":"htc-93eb7c2440893496","name":"芥末黄油罗氏虾","course":"main","category":"水产","path":"dishes/aquatic/芥末黄油罗氏虾/芥末黄油罗氏虾.md","ingredients":["罗氏虾","黄油","芥末","白糖","生抽","蚝油","盐","料酒、朗姆酒或啤酒","香菜","蒜"],"amountText":"按照 1 盘的份量：\n\n* 罗氏虾 1 斤多  广东市场价大概 40~45 一斤\n* 黄油 约 20g\n* 芥末 15g\n* 白糖 3g\n* 生抽 30g\n* 蚝油 30g\n* 盐 3g\n* 料酒、朗姆酒或啤酒 15g 到 30g\n* 香菜 5 条 切段\n* 蒜 5 颗 剁成蒜蓉","steps":["将罗氏虾剪掉头尾尖刺、触须和脚，剪刀把虾身开背，去除虾线。","提前搅拌好芥末酱汁：酱油、蚝油、芥末、盐、糖，搅拌均匀！","洗好香菜，切段备用。","罗氏虾沥干水，锅中加入油，直接放入罗氏虾，中火，外表煎至金黄，捞出。","下入蒜蓉，大火，利用煎虾剩下的油继续煎炒蒜蓉，等到锅中白雾冒出，蒜蓉已经煎出香味，下虾和黄油，让虾充分吸收黄油香味","下入调好的酱汁，继续大火煮沸，翻炒虾，至酱汁收汁，加入酒（料酒、啤酒可以放 30g，朗姆酒味道浓郁放 15g 即可。）","在等酱汁稍微收汁，加入香菜翻炒两下，即可出锅。"],"tips":"* 酱汁提前调配好，黄油提前备好，防止中间备料耗时。\n* 蒜蓉切记要等虾煎好后捞出再下，防止煎炒过久变黑，发苦。\n* 如果不太能接受芥末就放少点，能接受就放多点，如果放多了，煮久一会儿，芥末味也会散去。","kcal":637.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E8%8A%A5%E6%9C%AB%E9%BB%84%E6%B2%B9%E7%BD%97%E6%B0%8F%E8%99%BE/%E8%8A%A5%E6%9C%AB%E9%BB%84%E6%B2%B9%E7%BD%97%E6%B0%8F%E8%99%BE.jpg"},{"id":"htc-d22fb95d6bedbc3d","name":"葱油桂鱼","course":"main","category":"水产","path":"dishes/aquatic/葱油桂鱼/葱油桂鱼.md","ingredients":["桂鱼","小葱","小米辣","姜","料酒","植物油","盐","蒸鱼豉油","蒸笼（含蒸锅）","清水","砧板","铁锅","塑料盘或塑料盆（腌鱼用）","一次性手套","厨房纸","蒸鱼盘子（能平放下一条鱼即可）","菜刀","削皮刀","防烫盘夹（或者防烫手套）"],"amountText":"这里以 2 份 为例进行编排。实际操作过程中，考虑到鱼肉本身的质感和鲜味会随着单条鱼的体积有所变化，建议大家在烹饪的时候尽量选择以 2 份 的量进行操作鲜味最佳\n\n- 桂鱼 = 1 斤(500g)\n- 小葱 = 1 根（长度为 30cm）\n- 小米辣 = 2 个\n- 姜 = 50g\n- 料酒 = 25g\n- 植物油 = 15g\n- 盐 = 8g\n- 蒸鱼豉油 = 10g\n- 清水 = 5L","steps":["去菜市场买已经处理好的鱼（自己处理的话最好不要内脏），将鱼身表面的所有鳞片刮干净","用厨房用纸将鱼肚子里的贴骨血和黑膜擦干净（帖骨血会影响口感，黑膜是鱼腥味的来源）","用菜刀在鱼身表面来回刮几次，将鱼身的黏液刮掉，进一步去除腥味，然后用清水将鱼内外冲洗干净","将鱼平放在砧板，使用厨房纸将鱼内外的水分擦干，然后鱼头朝左，尾朝右，从鱼鳃边开始，每隔 3cm 纵向划一刀，深度达到鱼的脊椎骨即可，另一面使用同样的处理方式","将鱼平放在盆中，确保盘中没有多余水分","取一块 50g 姜（鸡蛋大小），用削皮刀把表面的皮去除并洗干净，然后切成厚度为 3mm 的姜片","将小米辣洗干净、去蒂，切成厚度为 2mm 的小圆片（或切成 1mm 宽度的丝状）","将小葱洗干净，去除根须，切成 3cm 的小段，稍微粗一点的小葱，可以沿着小葱生长的方向沿中间劈开","加入 8g 盐，25g 料酒到盆中，带上一次性手套，然后对鱼进行全身按摩 1 分钟，确保鱼身每个部位都均匀涂抹了盐和料酒","按摩好鱼后，在鱼身的每一个刀口中塞入一片姜片，鱼肚子中放入 3 片姜片，腌制 10 分钟（建议不要腌制太久，否则鱼的鲜度降低）","在鱼腌制期间，在蒸锅中加入 5L 清水，烧开后，在蒸锅上放上蒸笼","鱼腌制好后，会析出水分，将多余水分和腌制用料酒、姜片倒掉，用清水冲洗干净鱼身和鱼肚，用厨房纸擦干鱼身和鱼肚","将鱼平放在蒸鱼盘中，重新在鱼身、鱼肚刀口处塞入姜片","然后将蒸鱼盘放入蒸笼中，盖上盖子，中火蒸 20 分钟","期间水蒸气会附着整个鱼和盘子上，凝结后形成鱼汤，出锅后千万不要倒掉这个汤，这个汤汁是鲜味精华","用防烫夹将蒸鱼盘夹出，在鱼身和鱼周围淋上 10g 蒸鱼豉油","然后在鱼身和周围均匀撒上小葱段和小米辣","在铁锅中倒入 15g 植物油，用中小火慢熬 5 分钟，不要用大火，否则油会挥发很快","将出锅后的热油均匀地慢慢地淋在鱼身上，鲜掉眉毛的葱油桂鱼就出炉啦！"],"tips":"经过若干次测试，成功率 100%，这道菜容错性很高，无论是什么省份、什么口味的人都能兼容。另外，本套教程虽然叫葱油桂鱼的做法，但原料本身不仅限于桂鱼，可以用鲈鱼、多宝鱼等海鱼代替（淡水鱼本身寄生虫会比海鱼多一点，不建议使用淡水鱼，淡水鱼的做法请参考《红烧鱼》等教程），耦合性低、可扩展性强。","kcal":311.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E8%91%B1%E6%B2%B9%E6%A1%82%E9%B1%BC/%E8%91%B1%E6%B2%B9%E6%A1%82%E9%B1%BC.jpg"},{"id":"htc-2ce6f52e55265187","name":"葱烧海参","course":"main","category":"水产","path":"dishes/aquatic/葱烧海参/葱烧海参.md","ingredients":["泡发好的海参","大葱葱白"],"amountText":"每份：\n\n- 泡发好的海参（北极参） 4 个\n- 大葱葱白 1 根大葱的葱白即可\n- 食用油 20-25ml\n- 蚝油 20g\n- 生抽 5g\n- 白糖 2g\n- 淀粉 2g","steps":["葱白切成 1cm 的段，备用。","海参切成 1cm 的段，备用。","准备一个空碗，倒入 20g 蚝油， 10g 生抽， 2g 白糖，搅拌均匀。","另一个空碗倒入淀粉，水，制备水淀粉，勾芡用。","热锅，锅内放入 20ml - 25ml 食用油。等待 10 秒让油温升高。","放入葱白，调*小火*，注意不要让葱白变焦。大概煎 3-5 分钟即可。","用筷子夹出葱白，放入盘中备用。","倒入调好的料汁，炒香，等待 1 - 2 分钟 。","放入切好的海参，翻炒 1 分钟","加入 100 ml 的水， 中小火， 等待 5 分钟","等待锅中汤汁快干的时候，加入水淀粉，加入前面取出的葱白","在外观*呈粘稠状态*后关火，盛盘"],"tips":"- 操作时，需要注意观察锅中的水量，如快见底的时候就直接接入水淀粉即可。","kcal":299.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E8%91%B1%E7%83%A7%E6%B5%B7%E5%8F%82/%E8%91%B1%E7%83%A7%E6%B5%B7%E5%8F%82.jpeg"},{"id":"htc-4a879c3b12a8a4ef","name":"蒜蓉虾","course":"main","category":"水产","path":"dishes/aquatic/蒜蓉虾/蒜蓉虾.md","ingredients":["海虾","蒜蓉酱","食用油","生抽"],"amountText":"每份：\n\n* 海虾 8 只\n* 蒜蓉酱 50 g\n* 食用油 20 ml\n* 生抽 5 ml","steps":["用刀从虾头中间切开，切到距离虾尾 1 cm","将蒜蓉酱铺在虾身中间，放在盘子中","锅中倒入热水，将盘子放入锅中，大火蒸 3 分钟","烧热油，倒入虾盘中，倒入生抽"],"tips":"","kcal":456.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E8%92%9C%E8%93%89%E8%99%BE/1.jpeg"},{"id":"htc-65787a402898eee6","name":"蒜香黄油虾","course":"main","category":"水产","path":"dishes/aquatic/蒜香黄油虾/蒜香黄油虾.md","ingredients":["大虾（推荐黑虎虾或基围虾）","无盐黄油（推荐安佳）","大蒜","白葡萄酒（可选）","柠檬","平底煎锅","厨房用夹"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1-2 人食用。\n\n每份：\n\n- 大虾 8-10 只（约 200g）\n- 无盐黄油 30g\n- 大蒜 4 瓣（约 20g）\n- 白葡萄酒 15ml（可选）\n- 柠檬 1/4 个\n- 橄榄油 10ml","steps":["大虾去头去壳留尾，用牙签挑去虾线，洗净后用厨房纸吸干水分","大蒜切成蒜末，备用","中火加热平底锅，放入 10ml 橄榄油","油热后放入大虾，每面煎 1-1.5 分钟至变色，取出备用","同一锅中加入黄油，融化后放入蒜末，小火炒香（约 30 秒）","如使用白葡萄酒，此时加入并煮至酒精挥发（约 1 分钟）","将虾放回锅中，与蒜香黄油酱汁翻炒均匀（约 1 分钟）","挤入柠檬汁，翻炒均匀后立即关火","装盘，淋上锅中剩余酱汁"],"tips":"- 虾不宜过度烹饪，否则会变硬","kcal":526.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E8%92%9C%E9%A6%99%E9%BB%84%E6%B2%B9%E8%99%BE/1.jpg"},{"id":"htc-9c598d5ae0973cc3","name":"蛏抱蛋","course":"main","category":"水产","path":"dishes/aquatic/蛏抱蛋/蛏抱蛋.md","ingredients":["蛏子","鸡蛋","食用油","洋葱","淀粉","生抽","鸡精","料酒"],"amountText":"每份：\n\n* 蛏子 200 g\n* 鸡蛋 2 个\n* 食用油 100 ml\n* 洋葱 0.25 个\n* 淀粉 20 g\n* 生抽 5 ml\n* 鸡精 5 ml\n* 料酒 5 ml","steps":["烧开水，将蛏子放入水中，水煮 2 分钟后，捞上来去壳，放入大碗","往大碗中加入洋葱、生抽、料酒、鸡精、生粉后，充分搅拌","往大碗中打入 2 个 鸡蛋，继续搅拌","起锅烧油，倒入碗中蛏子，煎炸至单面金黄后，翻面继续煎炸"],"tips":"* 更多情况下，福州当地会选用马蹄（解腻）和马铃薯（洗油），因为疫情期间买不到，所以选用了凤梨\n* 闽菜以甜为主，如果吃不惯的可以放弃白糖\n* 可以通过勺子敲打瘦肉块，听到声响来判断是否炸透瘦肉","kcal":1229.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E8%9B%8F%E6%8A%B1%E8%9B%8B/1.jpeg"},{"id":"htc-d3570dbb127b7c8d","name":"酱炖蟹","course":"main","category":"水产","path":"dishes/aquatic/酱炖蟹.md","ingredients":["螃蟹（首选河蟹，次选梭子蟹）","豆瓣酱","冰糖（可选）","老抽","菜油（未脱色的菜籽油，俗称“毛菜油”或“土菜油”，备选花生油）","番茄酱","料酒","老姜","小葱","鸡蛋（可选）","猪肉末（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 螃蟹 500 g（约 3-4 只中等河蟹）\n- 豆瓣酱 30-50 g\n- 冰糖 0-15 g\n- 老抽 15 ml\n- 菜油 20 ml\n- 番茄酱 15 ml\n- 料酒 5 ml\n- 老姜 10 g\n- 葱 10 g\n- 鸡蛋 1 个（约 50 g）\n- 猪肉末 50 g\n- 水 500 mL","steps":["把螃蟹刷洗干净，然后在砧板上对半劈开","锅里下菜油，放入姜末和豆瓣酱爆香，加入冰糖炒化，直到冒小气泡就盛出","在盘子里铺上一层酱，然后把切好的螃蟹切开面朝下，整齐排放在酱上","放点葱段和姜片，建议敲个鸡蛋或在盘底铺肉末","上锅蒸 10-12 分钟"],"tips":"- 咸口放 50 g 豆瓣酱，甜口减少豆瓣酱的用量并加入冰糖和番茄酱\n- 出锅后再撒上一点葱花会更香也更好看\n- 参考资料：秋风起，平湖这道美味很下饭_潮新闻官网","kcal":468.0,"difficulty":"★★★"},{"id":"htc-bd0928f82e92505f","name":"阳朔啤酒鱼","course":"main","category":"水产","path":"dishes/aquatic/阳朔啤酒鱼/阳朔啤酒鱼.md","ingredients":["剑骨鱼或鲤鱼（约 1.5 斤，让店家处理内脏，但不要刮鱼鳞）","漓泉啤酒（一瓶，约 330ml，桂林本地啤酒，最正宗）","番茄（2 个）","青椒（2 个）","红椒（1 个）","大蒜（5-6 瓣）","生姜（1 块）","葱（2 根）","桂林辣椒酱","料酒","生抽","老抽","白糖","食盐","食用油"],"amountText":"每份：\n\n- 剑骨鱼或鲤鱼 1 条（约 750g，不去鳞）\n- 料酒 15ml\n- 漓泉啤酒 330ml（1 瓶）\n- 番茄 2 个（约 300g）\n- 青椒 2 个（约 150g）\n- 红椒 1 个（约 80g）\n- 大蒜 6 瓣（约 30g）\n- 生姜 1 块（约 20g）\n- 葱 2 根（约 40g）\n- 桂林辣椒酱 15g\n- 生抽 15ml\n- 老抽 5ml\n- 白糖 5g\n- 食盐 5g\n- 食用油 30ml","steps":["鱼处理好内脏，保留鱼鳞，清洗干净，从腹部剖开成两半（背部相连），用 15ml 料酒、姜片、食盐 3g 腌制 15 分钟","番茄切块，青椒红椒切块，大蒜拍碎，生姜切片，葱切段（葱白葱叶分开）","用姜片擦拭锅底，热锅后倒入 30ml 食用油，油热后放入鱼（鱼皮朝下），煎至两面金黄、鱼鳞酥脆，盛出备用","锅中留底油，放入葱白、姜片、蒜瓣爆香","加入 15g 桂林辣椒酱，炒出红油","放入番茄块，翻炒至番茄出汁变软","倒入整瓶啤酒，加入 15ml 生抽、5ml 老抽、5g 白糖、5g 食盐，搅拌均匀","放入煎好的鱼，大火烧开后转中小火，盖上锅盖焖煮 15-20 分钟","开盖，放入青椒红椒块，继续煮 3-5 分钟","大火收汁至汤汁浓稠，撒上葱叶段，出锅装盘"],"tips":"- 鱼鳞是这道菜的关键特色，一定要保留，煎炸后会变得酥脆可口\n- 鱼剖成两半更容易煎透入味，比整条划刀效果更好\n- 正宗做法使用桂林辣椒酱（非郫县豆瓣酱），搭配漓泉啤酒，没有桂林辣椒酱可以用蒜蓉辣酱代替\n- 番茄要炒软出汁，这样汤汁更浓郁\n- 汤汁不要收太干，留一些拌饭或拌面非常好吃\n- 参考资料：阳朔啤酒鱼的做法","kcal":1092.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E9%98%B3%E6%9C%94%E5%95%A4%E9%85%92%E9%B1%BC/%E9%98%B3%E6%9C%94%E5%95%A4%E9%85%92%E9%B1%BC.png"},{"id":"htc-c9b72f0464b37584","name":"香煎翘嘴鱼","course":"main","category":"水产","path":"dishes/aquatic/香煎翘嘴鱼/香煎翘嘴鱼.md","ingredients":["翘嘴鱼（肉食性鱼类，肉细腻，口感好）","姜","葱","蒜","青椒","香菜","老抽","白糖","豆瓣酱","料酒","生抽","盐"],"amountText":"注：这个量大概是 2-3 个人的量\n\n每份：\n\n- 翘嘴鱼：2 斤最佳\n- 姜沫：20g\n- 葱：半根（50 克）\n- 蒜：4 个\n- 香菜：个人口味\n- 老抽：2ml（不太喜欢重口的可以不放）\n- 白糖：10g\n- 干辣椒：4-6 个（根据个人口味选择）\n- 料酒：100ml\n- 生抽：4ml\n- 盐：约 50g 用于腌制鱼\n- 食用油：100ml","steps":["鱼开背杀好（让卖鱼的杀好，千万不要剖腹杀鱼，切记是开背），清洗干净","鱼表面用盐涂抹均匀，倒入料酒约 80ml,姜末 20g，放入冰箱保鲜层进行腌制 1-2 天","取出腌制好的鱼，用绳挂起晾晒至半干（约 1-2 天，具体时间需结合气温与阳光）","食用前请将鱼用清水清洗，沥干水分（防止水遇油飞溅）","开大火将锅烧热，迅速改小火，锅中放油，尽量保持整个锅表面有油，将鱼沿锅边划入锅内（先煎鱼背面）","鱼入锅后（和翻面后），不要着急移动鱼的位置（此时容易破皮），煎约 30 秒后，尝试晃动锅","背面煎约 1 分钟后，翻面煎约 1-2 分钟，煎至两面金黄","等两面都煎好时，把鱼推向锅边一点，留点空间放入豆瓣酱炒香味，放入姜蒜，","炒出佐料香味后，加入料酒，生抽，老抽，倒入热水，水量和鱼平齐或者少点","此时改中大火，煮 5-10 分钟，后放入青椒断，白糖，鸡精，十三香，陈醋","改小火 2-5 分钟，放入葱，香菜，即可出锅"],"tips":"- 切记鱼是开背杀，腌制时，鱼表面涂抹均匀食盐即可，腌制时间，晾晒时间 1-2 天即可\n- 煎鱼全程小火，刚入锅时不要移动鱼，会破皮\n- 青椒断放入后注意观察熟透程度，里面的青椒很好吃，另外香菜最后放\n- 注意火候的切换，豆瓣酱，白糖的调鲜效果，与陈醋的增香效果","kcal":820.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E9%A6%99%E7%85%8E%E7%BF%98%E5%98%B4%E9%B1%BC/%E9%A6%99%E7%85%8E%E7%BF%98%E5%98%B4%E9%B1%BC.jpeg"},{"id":"htc-f8c41af7879a19d5","name":"鲤鱼炖白菜","course":"main","category":"水产","path":"dishes/aquatic/鲤鱼炖白菜/鲤鱼炖白菜.md","ingredients":["食用油","姜","蒜","鲤鱼","白菜心/娃娃菜","盐","老抽","生抽","桂皮","八角","郫县豆瓣酱","干辣椒（不吃辣可以不放）"],"amountText":"注：调料根据鱼的大小进行换算。\n\n每份：\n\n- 食用油：10ml\n- 姜：3 片\n- 蒜：3 瓣（切成块）\n- 鲤鱼：1.2 斤（清理过的）\n- 娃娃菜：13 片（可以多放一些，一顿就缩小了）\n- 盐：5-8 克\n- 老抽：3ml\n- 生抽：6ml\n- 桂皮：1 块\n- 八角：3 个\n- 郫县豆瓣酱：20 克\n- 干辣椒：4-6 个（根据个人口味选择）","steps":["鲤鱼清洗干净，改刀（在鱼身上多划几个伤口，方便入味）","娃娃菜清洗干净放入盘中备用","锅中加油，等油热放入“少盐” “姜” “蒜” “郫县豆瓣酱” “桂皮” “八角” 炒出香味","把鱼放锅里煎（3 分钟）每（30 秒）需要翻面","加入“水”（水量尽量和鱼平齐，可以少一点点） 放入 “生抽” “老抽” “娃娃菜”","大火炖 15-20 分钟，汤汁快干时添加 “盐” 即可出锅"],"tips":"- 也可以放一些粉条，粉条先凉水/热水，需要泡软，可以和娃娃菜一起放入","kcal":792.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E9%B2%A4%E9%B1%BC%E7%82%96%E7%99%BD%E8%8F%9C/%E9%B2%A4%E9%B1%BC%E7%82%96%E7%99%BD%E8%8F%9C.jpeg"},{"id":"htc-4211c36ff61d4f89","name":"鳊鱼炖豆腐","course":"main","category":"水产","path":"dishes/aquatic/鳊鱼炖豆腐/鳊鱼炖豆腐.md","ingredients":["鳊鱼（鱼可以让摊主帮忙处理好）","老豆腐","姜","葱","蒜","老抽","桂皮（可选）","冰糖","干辣椒（不吃辣可以不放）","料酒","生抽","盐","八角（可选）","香叶（可选）","热水"],"amountText":"注：这个量大概是 2-3 个人的量\n\n每份：\n\n- 鳊鱼：550 克\n- 老豆腐：400 克\n- 姜：5 片\n- 葱：半根（50 克）\n- 蒜：4 个\n- 老抽：2ml（不太喜欢重口的可以不放）\n- 桂皮：1 块\n- 冰糖：5 块\n- 干辣椒：4-6 个（根据个人口味选择）\n- 料酒：5ml\n- 生抽：4ml\n- 盐：5-8 克（根据个人口味选择）\n- 八角：1 个\n- 香叶：1-3 片\n- 食用油：10ml\n- 热水：400 克","steps":["鳊鱼改刀，放上姜片和料酒腌制 5-10 分钟","老豆腐切块后放入水中备用","锅中加油，可以放点盐在锅里，防止煎鱼的时候粘锅，把腌制的鱼用厨房纸擦干水分，把鱼放到锅中，两面都煎一下","等两面都煎好时，把鱼推向锅边一点，留点空间放入葱姜蒜，干辣椒，香叶，八角炒出味道","炒出佐料香味后，加入料酒，生抽，老抽，冰糖，桂皮，倒入热水，水量和鱼平齐或者少点","大火烧开后，放入老豆腐，豆腐贴在锅边，加入食盐，转小火","小火烧 10-15 分钟，然后大火收点汁，即可出锅"],"tips":"- 鱼的两面，各煎 2-4 分钟即可\n- 煎鱼的时候全程中小火\n- 最后出锅时，加入一些切碎的大蒜，味道会更好","kcal":524.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E9%B3%8A%E9%B1%BC%E7%82%96%E8%B1%86%E8%85%90/%E9%B3%8A%E9%B1%BC%E7%82%96%E8%B1%86%E8%85%90.jpg"},{"id":"htc-2aba0e13c9d6470c","name":"黄油煎虾","course":"main","category":"水产","path":"dishes/aquatic/黄油煎虾/黄油煎虾.md","ingredients":["鲜虾（强推肉质紧实的九节虾，普通明虾也可以）","黄油（推荐安佳，一次用一小盒 7g）","黑胡椒粒（瓶磨的那种）","生抽","盐","白糖","米酒"],"amountText":"每份：\n\n- 鲜虾 300g\n- 黄油 7g\n- 黑胡椒粒 大概 15ml\n- 食用油 45ml\n- 生抽 10ml\n- 米酒 5ml\n- 白糖 10ml\n- 盐 2.5ml","steps":["鲜虾摘除头部，顺带扯出虾线（这步处理不好可在下一步开背时取出虾线），使用剪刀剪开或菜刀片开虾背，沥干水分备用","调制酱汁：小碗放入上述量的全部生抽、米酒、白糖、盐搅匀备用","中大火热锅，热锅内放入食用油，等待 10 秒让油温升高","虾全部放入锅中，开始瓶磨黑胡椒，均匀地撒在虾上翻炒","虾变色后加入黄油，黄油完全融化后倒入调制酱汁，继续翻炒","大火翻炒 15 秒收汁即可装盘"],"tips":"- 虾开背才更好入味，不过处理时切记切记小心用刀，新手容易伤到手\n- 冯小厨的菜谱","kcal":741.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/aquatic/%E9%BB%84%E6%B2%B9%E7%85%8E%E8%99%BE/%E9%BB%84%E6%B2%B9%E7%85%8E%E8%99%BE.jpg"},{"id":"htc-a1ba8de42384bd27","name":"吐司果酱","course":"staple","category":"早餐","path":"dishes/breakfast/吐司果酱.md","ingredients":["新鲜吐司","果酱","面包机"],"amountText":"- 吐司两片\n- 果酱足够涂满一面吐司的量","steps":["将吐司放入面包机","设置好档位，时间到了会自动弹出","两分钟后吐司加热完成弹出","先取出一片吐司，涂满果酱再盖上另一片吐司即可","用餐巾纸包一下可以边走边吃也可以吃完再出门","两分钟快速搞定，操作很简单，味道十分美味，十分适合程序员。耗时短，不会产生额外垃圾，也不需要清洗工具什么的。"],"tips":"面包机一般不会超过一百块，吐司去楼下超市或美团买菜送上门，一般一包十块钱八片，保质期比较短，很干净卫生。","kcal":223.0,"difficulty":"★"},{"id":"htc-09402d43ecdfcdaa","name":"太阳蛋","course":"staple","category":"早餐","path":"dishes/breakfast/太阳蛋.md","ingredients":["鸡蛋","盐","油","分可控火候微波炉或不可控火候微波炉（定义和分辨方式请见附加内容）","筷子或牙签"],"amountText":"- 鸡蛋的用量为 1 个。\n- 盐的用量为 1 g 每个鸡蛋。\n- 油的用量为 5 mL 每个鸡蛋。\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["准备一个小碗，倒入在上一步计算好的油，撒盐，搅拌均匀。倾斜碗使油沾在碗表面。","取出一个鸡蛋，打入小碗。","蛋黄表面戳孔。牙签戳 5 个或筷子戳 1 个。","放入微波炉，中火 3 分钟。","准备一个小碗，倒入在上一步计算好的油，撒盐，搅拌均匀。倾斜碗使油沾在碗表面。","取出一个鸡蛋，打入小碗。","蛋黄表面戳孔。牙签戳 5 个或筷子戳 1 个。","放入微波炉，1 分钟。","while（太阳蛋 否 大面积成固体状） 用微波炉打(30s);"],"tips":"while（太阳蛋的熟度 不符合 个人口味） 用微波炉打（1 分钟）;\n\n- 不可控火候微波炉：\n  - 定义： 即无法控制火候仅能控制时长的微波炉。\n  - 辨别方法： 若在微波炉操作面板上无法找到小火，中火， 大火等字样即为不可控火候微波炉\n- 可控火候微波炉：\n  - 定义：即能控制火候又能控制时长的微波炉，\n  - 辨别方法： 若在微波炉操作面板上能找到小火，中火，大火等字样即为可控火候微波炉","kcal":113.0,"difficulty":"★★"},{"id":"htc-2a9c58483b71a00d","name":"完美水煮蛋","course":"staple","category":"早餐","path":"dishes/breakfast/完美水煮蛋.md","ingredients":["新鲜鸡蛋（推荐 AA 级）","100°C 沸水锅（直径≥ 15cm）","30°C 温水锅（直径≥ 15cm）","定时器","漏勺"],"amountText":"每份：\n\n- 鸡蛋 1 个（约 60g ）\n- 100°C 沸水 1500ml\n- 30°C 温水 1500ml","steps":["准备两锅水： A 锅维持 100°C 沸水， B 锅维持 30°C 温水","用漏勺将鸡蛋放入 A 锅，启动定时器","精准每 2 分钟将鸡蛋转移至另一锅水","重复转移操作共 16 次（总时长 32 分钟）","最后一次转移后，在 B 锅静置 30 秒","立即放入冰水（ 0 摄氏度）终止加热（维持 30 秒）","剥壳时从钝端气室处开始，沿纵轴剥离蛋膜"],"tips":"- 关键参数：\n  - 蛋黄中心温度：67±1°C\n  - 蛋白分层温度：\n    - 外层：100°C→87°C\n    - 中层：87°C→55°C\n    - 内层：55°C→30°C\n- 营养优势：多酚含量比传统煮法高 23%","kcal":86.0,"difficulty":"★★","photoUrl":"https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA1yBdnK.img?w=768&h=512&m=6"},{"id":"htc-e0ef10c6e905370a","name":"微波炉荷包蛋","course":"staple","category":"早餐","path":"dishes/breakfast/微波炉荷包蛋.md","ingredients":["鸡蛋","芝麻油","盐"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人早饭佐餐。\n\n每份：\n\n- 鸡蛋 2 个\n- 饮用水 35ml\n- 芝麻油 3ml\n- 盐 0.8g","steps":["将鸡蛋打入小碗中，用筷子在所有鸡蛋黄上扎 2 个洞，避免加热弄脏微波炉","然后向碗内倒入常温饮用水","再向碗内倒入食用盐","最后加入芝麻油","将放好材料的碗放入微波炉中，高火加热 80 秒","到达设定时间后，使用抹布垫着手取出成品"],"tips":"- 微波炉加热前，如果想进一步避免蛋黄和蛋白溅射，可以在碗上盖个盖子避免弄脏微波炉","kcal":169.0,"difficulty":"★"},{"id":"htc-4b816847856fadc6","name":"微波炉蒸蛋","course":"staple","category":"早餐","path":"dishes/breakfast/微波炉蒸蛋.md","ingredients":["鸡蛋","温水或高汤","食盐","生抽（可选）","香油","耐热碗","保鲜膜或微波炉专用盖"],"amountText":"- 鸡蛋 2 个（约 100g 蛋液）\n- 温水或高汤 100-120ml（蛋液体积的 1.0-1.2 倍）\n- 食盐 1g\n- 生抽 2ml（可选）\n- 香油 几滴（出锅用）\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["将鸡蛋打散，加入温水/高汤、盐、生抽，轻轻搅匀，尽量不要起泡。","将蛋液过筛倒入耐热碗中，表面若有气泡可用牙签轻戳。","覆盖保鲜膜并扎 8-10 个小孔，或使用微波炉专用盖（留缝隙）。","放入微波炉中加热：\n700W：1 分 30 秒 → 视情况再加热 20-30 秒至表面刚凝。\n600W：约 1 分 40 秒–2 分 10 秒。\n800W：约 1 分 10 秒–1 分 40 秒。","加热完成后取出静置 1 分钟，让余温使中心完全熟化。","淋上香油，撒葱花即可食用。","> 不同功率和容器会影响时间，建议第一次尝试时少量多次加热，找到适合自己设备的最佳时长。"],"tips":"- 水温应在 40–50℃ ，不宜过热。\n- 蛋液与水比例控制在 1:1 至 1:1.2 之间口感最佳。\n- 覆盖保鲜膜并扎孔能防止表面爆开或出现蜂窝。\n- 过筛可显著提升细腻度。\n- 若表面鼓泡或出水，说明加热过头，下次缩短时间即可。","kcal":151.0,"difficulty":"★"},{"id":"htc-17cc9ae41d9fb459","name":"微波炉蛋糕","course":"staple","category":"早餐","path":"dishes/breakfast/微波炉蛋糕.md","ingredients":["微波炉","能放进微波炉的容器","黄油","面粉","泡打粉（不加吃着像饼）","鸡蛋"],"amountText":"- 鸡蛋🥚 1 个\n- 面粉🍚 15g\n- 泡打粉🍚 2.5g\n- 白（红）糖🍬 10g\n- 盐🧂 1g\n\n（口味可选）\n\n- 咖啡粉☕\n- 巧克力🍫\n- 麦片🍿\n- 牛奶🥛\n- 坚果🥜\n- 饼干屑🍪\n- 香蕉🍌\n- 非黑暗料理🍆","steps":["加入以下食材，注意不要超过容器的 3/4\n挖半个鸡蛋大的黄油放进容器, 在微波炉加热 15 秒至融化\n将巧克力/香蕉 融化/搅碎成 颗粒/糊状\n打入一个鸡蛋并打散搅和\n15g 白（红）糖（甜党可以多加些） （见附 4）\n加入 1g 盐 (如果后续的口味食材含盐需自己斟酌)\n加入 2.5g 泡打粉\n加入 15g 面粉（筋度没太大影响）\n加入任何喜欢的口味食材!（坚果与饼干等干食材不是现在放）\n搅和至看不见干粉的稠酸奶状\n加入可选的干燥食材（不包括冲泡粉）在顶端","夸赞一下自己🥰","微波炉（高火）加热 1分钟 （至蓬松蛋糕形态）","取出杯子（烫手啊啊啊啊↑）并拍朋友圈就可以吃了"],"tips":"- 在夸赞自己之前的操作可以重复多遍做出更大的蛋糕\n- 泡打粉用来让蛋糕更蓬松 大多不含铝 几块钱一包 可以买了在家备着\n- 在 加入任何喜欢的口味食材！ 这一步骤中 若加入液体（如牛奶） 请务必确保下一步可以搅和成稠酸奶状 建议少量多次加入以防止水分过量而导致成品湿瘪\n- 食材不要超过容器的3/4!!","kcal":308.0,"difficulty":"★"},{"id":"htc-e9b179096587074a","name":"意式香肠北非蛋","course":"staple","category":"早餐","path":"dishes/breakfast/意式香肠北非蛋.md","ingredients":["意式猪肉香肠（去肠衣）、辣香肠 (Chorizo) 或切块的午餐肉","百味来 (Barilla) 拿坡里意面酱 (Napoletana Sauce)","鸡蛋","甜椒（青椒或红椒皆可）","洋葱","橄榄油","帕马森干酪（可选）","新鲜欧芹（可选）","干辣椒碎（可选）","面包（推荐酸面团面包 Sourdough、恰巴塔 Ciabatta 或厚切吐司）","宽口平底锅（带锅盖）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 肉类（香肠/午餐肉）：100g - 150g\n- 百味来拿坡里意面酱：1 罐（400g，提供基本的番茄、洋葱和香草风味）\n- 鸡蛋：3 - 4 个\n- 甜椒：半个（切细丝）\n- 洋葱：半个（切小丁）\n- 橄榄油：10ml - 15ml（用于炒菜）","steps":["将意式猪肉香肠去肠衣备用；洋葱切小丁；甜椒切细丝。","在宽口平底锅中倒入 10ml - 15ml 橄榄油，中火加热。","放入处理好的香肠或午餐肉，翻炒至边缘金黄酥脆（如果使用生香肠，翻炒时用勺子将其捣碎变色）。","将洋葱丁和甜椒丝加入锅中与肉一起翻炒，持续翻炒 4 - 5 分钟，直到蔬菜变软，洋葱呈半透明状。","倒入百味来拿坡里意面酱，搅拌均匀。将火调至中低火，保持微沸炖煮 2 - 3 分钟。（如果酱汁看起来太稠，可以加入 15ml 水）。","用勺子的背面在锅内的酱汁中挖出 3 - 4 个小“坑”。","依次小心地将鸡蛋打入每个坑中。","盖上平底锅的盖子，利用蒸汽焖熟蛋白。等待 3 - 5 分钟。注意：请频繁检查状态。当蛋白变得不透明且凝固，但轻轻摇晃平底锅时蛋黄仍能晃动（溏心状态）时即可结束这一步。","关火。根据个人喜好撒上磨碎的帕马森干酪、新鲜欧芹或干辣椒碎。","将平底锅直接端上桌，配以硬壳面包蘸取蛋黄与酱汁食用。"],"tips":"- 肉类选择建议：\n  - 意式香肠：最能体现正宗风味（推荐寻找配料中含有小茴香籽/Fennel seeds 的香肠）。\n  - 午餐肉：带来咸香、怀旧的口感，并且表面能煎得微脆。\n  - 辣香肠 (Chorizo)：若喜欢烟熏、辛辣的口感，并且能将底油染成诱人的红色，这是最好的选择。","kcal":668.0,"difficulty":"★★★"},{"id":"htc-6bb8f801a8b8e8c2","name":"手抓饼","course":"staple","category":"早餐","path":"dishes/breakfast/手抓饼.md","ingredients":["普通面粉","开水","冷水","食用油","盐","鸡蛋","生菜","火腿","芝士片","---"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1~2 人食用。\n\n总量（按每份）：\n\n- 面粉 200 克  \n- 开水 100 毫升  \n- 冷水 50 毫升  \n- 食用油 15 毫升  \n- 盐 3 克  \n- 鸡蛋 1 个  \n- 生菜 30 克  \n- 火腿 30 克  \n- 芝士片 1 片\n\n---","steps":["面粉放入碗中，加入开水搅拌成絮状，再加入冷水揉成光滑面团，覆盖湿布静置 20 分钟。","面团分成每份约 100 克，搓圆，擀成薄片。","表面均匀涂抹食用油，撒上盐，卷成蜗牛状，松弛 10 分钟。","面团再次擀成薄饼，厚度均匀。","热锅中倒入油，小火煎至两面金黄起泡。","煎好的饼依次铺入煎蛋、生菜、火腿、芝士片等配料，卷起即可。","---"],"tips":"- 使用开水与冷水混合和面，有助于提升饼皮柔韧度。  \n- 面团醒发时间不宜少于 20 分钟，否则不易擀薄。  \n- 可根据个人口味增减配料，建议配料总重控制在 100 克以内。  \n- 剩余生饼皮可冷藏保存 24 小时，使用时回温擀平即可。\n\n---","kcal":1050.0,"difficulty":"★★"},{"id":"htc-5ab770d281369817","name":"桂圆红枣粥","course":"staple","category":"早餐","path":"dishes/breakfast/桂圆红枣粥.md","ingredients":["糯米（或大米）","红枣","桂圆"],"amountText":"每份：\n\n- 糯米 100g\n- 红枣 15 颗\n- 桂圆 15 颗","steps":["将桂圆肉扒出，用清水洗两次，放入碗中浸泡 10 分钟","红枣用清水洗两次，放入碗中浸泡 10 分钟","糯米放入电饭锅中，清水淘米两次后，加入 2000ml 水","将桂圆和红枣加入电饭锅","打开电饭锅煮饭模式，1 小时后粥成"],"tips":"对粥的稀稠程度有不同喜好的朋友可以酌情增加或减少水的用量，煮出来的粥是甜的，可以通过控制加入桂圆的数量控制甜度","kcal":617.0,"difficulty":"★★"},{"id":"htc-853f4dcc16af4157","name":"水煮玉米","course":"staple","category":"早餐","path":"dishes/breakfast/水煮玉米.md","ingredients":["新鲜玉米","放得下玉米的锅","水","盐","糖（可选）"],"amountText":"- 一个带皮玉米\n- 淹过玉米约半节指头的水\n- 煮玉米的时候，开始和淡盐水，差不多 2 克盐加 50ml 的水\n- 根据口味选择加或者不加糖（可选）","steps":["将新鲜玉米剥去外皮，剩部分玉米皮入锅","加入淹过玉米约半节指头的水，加盐和糖","水煮开之后转至小火，加盖继续煮 15-20 分钟，玉米煮久点没事。","煮熟后沥干水分，冷却后食用。"],"tips":"","kcal":108.0,"difficulty":"★★"},{"id":"htc-0d12168d06e9bb21","name":"温泉蛋","course":"staple","category":"早餐","path":"dishes/breakfast/温泉蛋/温泉蛋.md","ingredients":["鸡蛋","额外用作点缀的食材，可选","昆布酱油（一种日式的少盐酱油，用于为温泉蛋调味）","香葱"],"amountText":"- 鸡蛋的用量为 1 个，按照您的食量和锅的大小计算。","steps":["在锅中盛装一定量自来水，确保水面没过约鸡蛋 3cm，水中插入温度计","开火或打开电磁炉，逐渐调整电磁炉功率或火苗大小，使得水温保持在 70 摄氏度","将鸡蛋放入锅中。鸡蛋不可互相堆叠，应皆在底部，并留有空间可以晃动","保持当前温度 25 分钟","准备一杯冰水","捞出鸡蛋，并立刻放入冰水中，等待 3 分钟","将鸡蛋打入小碗，完成制作"],"tips":"流程图解\n\n\n\n备注说明\n\n- 若使用机械式温度计（无需供电）则温度计探头需没入水中至少 6cm，若使用电子温度计则无特殊要求\n- 锅可以采用稍厚的锅，方便控制温度\n- 虽然 70 摄氏度 25 分钟已经完全可以杀死沙门氏菌，但还是要尽量少吃，或购买正规可生食鸡蛋制作","kcal":72.0,"difficulty":"★★★"},{"id":"htc-7a681fba9fd0dadc","name":"溏心蛋","course":"staple","category":"早餐","path":"dishes/breakfast/溏心蛋.md","ingredients":["鸡蛋","电锅","水","秒表（可选）"],"amountText":"- 鸡蛋 1 颗或更多（只要您的电锅装得下，不管有几颗鸡蛋都可以）\n- 淹过鸡蛋约 2 公分的冷水","steps":["将鸡蛋放入电锅中。鸡蛋不可互相堆叠，应皆在底部，并留有空间可以晃动","倒入淹过鸡蛋约 2 公分的冷水","开盖，使用最大功率加热至水滚起（大约 85 - 95 度，稍微滚动，不需完全沸腾）","关火，盖上盖子，让鸡蛋静置。\n想要中央有流动的蛋黄，需静置 6 分钟\n若想要完全煮熟的易碎蛋黄，需静置 10 分钟","沥干水分，用冷水冲洗鸡蛋约 1 分钟，即可去壳食用。"],"tips":"如果觉得鸡蛋不够熟的小伙伴可以依照自己的喜好添加更多的水。\n\n警告 溏心蛋有沙门氏菌感染的风险。不建议静置 5 分钟以内。","kcal":72.0,"difficulty":"★★★"},{"id":"htc-49e499d0553bde8d","name":"煎饺","course":"staple","category":"早餐","path":"dishes/breakfast/煎饺.md","ingredients":["饺子（速冻水饺）","芝麻、葱花（切段）或其他配料"],"amountText":"每份：\n\n- 饺子一包 （根据个人食量选择， 约 10 - 15 个）","steps":["取出平底锅（不沾平底锅最佳）","加入 10ml - 15 ml 食用油","开火，放入饺子（尽量平均铺开，不宜堆叠）","立刻加入清水，水线没过饺子平均高度的 1/2","盖上锅盖（此时炉灶应该处于大火）","等待 8 - 10 分钟","当锅中水分仅剩 2mm 时， 转中火开始煎制","当水分全部蒸发后，摇晃平底锅使饺子受热均匀","放入黑芝麻和葱花再焖 10s","1 - 2 分钟夹出一个饺子观察底部，若出现金黄色脆皮立即取出"],"tips":"- 操作时，需时刻观察锅内情况，切记不可分神玩手机。","kcal":769.0,"difficulty":"★★"},{"id":"htc-515e68668fde3909","name":"燕麦鸡蛋饼","course":"staple","category":"早餐","path":"dishes/breakfast/燕麦鸡蛋饼.md","ingredients":["鸡蛋","燕麦","牛奶 50-100g，能够将燕麦搅拌粘稠即可","可根据口味选择增加 50g 蔬菜，如菠菜。"],"amountText":"- 鸡蛋两个，亦可选择两个蛋清，一个蛋黄。\n- 纯干燕麦片 50g （大约等同一个鸡蛋的量）\n- 牛奶一盒 约 250ml\n- 蔬菜碎叶一把","steps":["将牛奶与干燕麦混合搅拌均匀至黏稠状。","将鸡蛋搅拌均匀至颜色单一程度。","将鸡蛋液倒入燕麦牛奶中继续搅拌至黏稠、均匀。","平底锅中加入一层黄油并覆盖均匀。","下入搅拌好的食材，并摊开至饼状。","小火加热两到三分钟。如想要加入蔬菜，可以在加热过程中加入碎菜叶。","翻面继续加热两分钟。","出锅，搭配剩下的牛奶作为早餐。"],"tips":"- 如果口味偏咸口，可以在搅拌鸡蛋液时加入盐，胡椒等调料。\n- 煎饼时使用小火，避免燕麦部分煎糊。\n\n营养成分\n\n一份上述早餐的预估营养价值（三大营养素）如下，供热爱健身人群参考*。\n\n- 碳水化合物：39g\n- 蛋白质：30g\n- 脂肪：19g\n- 总热量：450kcal\n\n*： 牛奶按照常见的 250ml 计算","kcal":535.0,"difficulty":"★★"},{"id":"htc-0f850528c9848307","name":"牛奶燕麦","course":"staple","category":"早餐","path":"dishes/breakfast/牛奶燕麦.md","ingredients":["牛奶（巴氏奶口感更好）","燕麦","鸡蛋"],"amountText":"- 🥛 牛奶 280ml/per\n- 🍳 鸡蛋 1 个/per\n- 🍚 燕麦 40g/per\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["将牛奶倒入早餐杯（冷的即可）","准备好 200ml 水，如果是直饮水直接加入燕麦，否则请烧开后加入燕麦","水沸后 2 分钟，燕麦煮好","煮好的燕麦捞出倒入牛奶中（尽量不要将煮燕麦的水也倒入牛奶，影响口感）","将燕麦替换为快煮燕麦","将牛奶倒入装有快煮燕麦的容器中并搅拌","将混合物放入微波炉中","中等火力微波 4 分钟","热锅，锅内放一层底油，油热后煎鸡蛋，每面煎 20s，考虑调底味（3g 椒盐，可选）","关火，装盘","烹饪基本 3 分钟 搞定，做完菜品都是常温，极易入口，一般每次 2 分钟吃完。","> 🥑 水果蔬菜，苏打饼干搭配食用更佳"],"tips":"- 由于不同微波炉火力不同，故微波炉火力无法精确表明\n- 不建议混合物超过容器容量 50%，否则加热过程中内容物极有可能溢出\n- 不建议使用玻璃杯进行烹饪，理由同上","kcal":421.0,"difficulty":"★"},{"id":"htc-daeebaa77c3adbd7","name":"空气炸锅面包片","course":"staple","category":"早餐","path":"dishes/breakfast/空气炸锅面包片.md","ingredients":["面包片","空气炸锅"],"amountText":"每份：\n\n- 面包片（两片）","steps":["取出两片面包片（建议使用粗粮面包片）","将面包片垂直放入空气炸锅","200°C 烘烤 5 分钟","取出即可使用"],"tips":"营养成分表（数据基于全麦面包片）\n\n- 热量 254 千卡\n- 蛋白质 12.3 克\n- 脂肪 3.5 克\n- 碳水化合物 43.1 克\n- 膳食纤维 6.0 克","kcal":254.0,"difficulty":"★"},{"id":"htc-a27c91703f1aaf05","name":"美式炒蛋","course":"staple","category":"早餐","path":"dishes/breakfast/美式炒蛋.md","ingredients":["鸡蛋","全脂牛奶/奶油","黄油","盐"],"amountText":"每份：\n\n- 鸡蛋 3 个\n- 全脂牛奶/奶油 10g\n- 黄油 5 克\n- 盐 1 克","steps":["鸡蛋打入大碗中，加盐搅打至起泡，静置 15 分钟","黄油切小块入锅，倒入蛋液，开小火不断搅拌","黄油一融化，就快速翻动蛋液，将其打碎成细密状，在蛋液大体凝固前关火","加入牛奶搅拌 15 秒，至炒蛋湿润绵密，装盘"],"tips":"- 想吃的更丰富可以在最后一步那里加上炒好的番茄丁，洋葱丁，培根丁，切好的芝士小丁，等等。(总之不会再出水的东东）\n- 使用平底锅（不粘锅）。\n- 考虑到很多人是一人食就炒一两个鸡蛋，口径比较小的锅或许更方便在锅中均匀搅拌。","kcal":258.0,"difficulty":"★★"},{"id":"htc-aef1ffb7e9d0cccd","name":"苏格兰蛋","course":"staple","category":"早餐","path":"dishes/breakfast/苏格兰蛋/苏格兰蛋.md","ingredients":["鸡蛋","手抓饼皮","芝士","培根","空气炸锅或者油锅"],"amountText":"> 一份量\n\n- 鸡蛋 50g（约 1 颗）\n- 手抓饼 1 份-2 份（看鸡蛋大小）\n- 芝士片 1-2 片\n- 培根片 1-2 片","steps":["用冷水下锅水开 3 分钟后捞出","鸡蛋捞出，放入冰水中剥壳更快速也更完整","用芝士片包裹鸡蛋","培根片包裹鸡蛋","手抓饼两端切除以矩形包裹鸡蛋","油温 6 成下锅（油面波动，有青烟，筷子插入油中周围泛起气泡即是 6 成温度） 炸制金黄即可","空气炸锅 160 度 15 分钟","切开即可食用"],"tips":"- 芝士片、培根片、手抓饼直接淘宝购买即可","kcal":599.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/breakfast/%E8%8B%8F%E6%A0%BC%E5%85%B0%E8%9B%8B/egg1.png"},{"id":"htc-c75ae014f76e19cd","name":"茶叶蛋","course":"staple","category":"早餐","path":"dishes/breakfast/茶叶蛋.md","ingredients":["鸡蛋","八角","香叶","桂皮","茴香","冰糖","红茶","生抽","老抽","食盐"],"amountText":"- 鸡蛋 400g（约 8 颗）\n- 八角 4g（约 2 颗）\n- 香叶 0.5-1g（约 2 片）\n- 桂皮 3g（1 小块）\n- 茴香 5g\n- 冰糖 15g\n- 红茶 20g\n- 生抽 15g\n- 老抽 25g\n- 食盐 3g\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["用冷水将鸡蛋煮熟，大火大约 8 分钟（根据自家厨具决定）","鸡蛋捞出，过冷水","将鸡蛋互相碰撞，使每个鸡蛋产生裂缝","将鸡蛋下锅，放入八角，香叶，桂皮，茴香，冰糖，红茶，生抽，老抽，食盐","加水直至没过鸡蛋","大火煮开之后，转中小火煮 15 分钟","> 中火煮15 分钟之后，捞出料渣，鸡蛋再浸泡一会口感更佳"],"tips":"- 鸡蛋捞出过冷水是为了让鸡蛋和壳之间产生间隙\n- 食盐可根据个人口味选择不加\n- 八角，香叶，桂皮，茴香，冰糖，自己没有这么多食材可以买现成的卤料包\n- 常规做法的卤汁渗透速度慢，内部味道容易偏淡。想入味更快、切面更好看：剥壳 → 在蛋白侧面划 3–11 刀（上下十字方向，接近蛋黄即可，别太深以免蛋黄散出）→ 放入小容器，卤汁没过鸡蛋 → 浸泡 2 天以上","kcal":193.0,"difficulty":"★★★"},{"id":"htc-b13f782654bf3db8","name":"蒸水蛋","course":"staple","category":"早餐","path":"dishes/breakfast/蒸水蛋.md","ingredients":["新鲜鸡蛋","热水","锡纸或保鲜膜"],"amountText":"- 鸡蛋两只\n- 盐 2g\n- 热水 260ml","steps":["鸡蛋打入碗中，打散","取其他容器，倒入 1.5 倍（半个蛋壳为 0.5 倍水）于蛋液的温水（温度 20~30），将盐倒入水中化开","将盐水倒入鸡蛋液中，顺时针或逆时针单方向搅拌均匀，气泡之类的可以用舀出丢弃，过筛则口感更加。","使用锡纸包裹盛蛋液的碗（或用盘子盖住），置入提前带盖并加入大约 3cm 深度水的锅中","中火烧至水开，转最小的火继续蒸 4 分钟"],"tips":"- 一般出锅稍晾即可食用，保留鸡蛋原香的终极口感\n- 也可加入蒸鱼豉油，葱花香油作为佐料。","kcal":143.0,"difficulty":"★★"},{"id":"htc-35820a0555d3e682","name":"蒸花卷","course":"staple","category":"早餐","path":"dishes/breakfast/蒸花卷.md","ingredients":["冷冻花卷","圆碟子","蒸架","水 400ml"],"amountText":"- 冷冻花卷 5 个（女生分量 3 个即可）（可以在超市、各种买菜平台购买）\n- 圆碟子，直径 28cm\n- 蒸架，直径 20cm\n- 水 400ml","steps":["从花卷的包装袋中取出 5 个花卷","把花卷平铺在碟子上，尽量不用重叠","往锅里倒入 400ml 水，把蒸架放里面，把装花卷的碟子放在蒸架上，盖上锅盖。","开大火加热，直至水沸腾。","转中火加热 15 分钟","开盖用手感受花卷的表面温度，如果不够热，就继续盖上盖子加热，否则就可以关火出锅。","碟子取出放凉至 50 度即可食用"],"tips":"- 操作时，需要注意观察锅里的水不能少于 50ml。","kcal":400.0,"difficulty":"★★"},{"id":"htc-61c1012b42f158b1","name":"蛋煎糍粑","course":"staple","category":"早餐","path":"dishes/breakfast/蛋煎糍粑.md","ingredients":["鸡蛋","糍粑","白糖或红糖"],"amountText":"每份：\n\n- 糍粑 两块\n- 红糖 10g （建议 8g - 15g 之间）\n- 鸡蛋 1 个\n- 食用油 10-15ml\n- 食用盐 2g","steps":["把糍粑切成长方形小块，便于后面煎","碗里打入一个鸡蛋并把鸡蛋搅碎，加入 2g 食用盐","将切好的小糍粑依此放入搅碎的鸡蛋里面，涂抹完糍粑双面为止","锅里倒入植物油 10ml ，把涂抹好的糍粑小块放进去小火慢慢煎软。","将剩下的鸡蛋液慢慢倒在糍粑表面","用筷子或者勺子为糍粑翻面，来回煎至金黄色后开吃"],"tips":"- 放糍粑进去时候注意把糍粑间隔开来，防止粘在一起\n- 鸡蛋的量根据糍粑的量而定\n- 糖的量根据个人喜好\n\n- 蛋煎糍粑教程","kcal":379.0,"difficulty":"★★"},{"id":"htc-f3b656b5a03f4aeb","name":"金枪鱼酱三明治","course":"staple","category":"早餐","path":"dishes/breakfast/金枪鱼酱三明治.md","ingredients":["水浸金枪鱼罐头（不建议用油浸，会很腻）","方形吐司片","蛋黄酱","俄式酸黄瓜汁","芝士片（可选）","火腿片（可选）","轻食机"],"amountText":"- 水浸金枪鱼 65g\n- 方形吐司片 2 片\n- 蛋黄酱 50 mL\n- 俄式酸黄瓜汁 10-15mL（可根据个人口味调整）","steps":["将金枪鱼、蛋黄酱、俄式酸黄瓜汁倒入碗中，用勺子搅拌，保证将金枪鱼块搅碎，酱整体呈糊状，并备用","将 1 片吐司放在轻食机上","将做好的金枪鱼酱涂抹到吐司上，建议 10-15ml","将另一片方形吐司片覆盖在上面，并按压轻食机，开机","待轻食机自动停止加热，即可装盘使用"],"tips":"- 金枪鱼酱可以在前一天晚上在冰箱冷藏\n- 金枪鱼酱建议冷藏时间不超过一周，切需要使用保鲜膜盖住\n- 注意在按压操作之前不要将轻食机电源接通，以免引发安全问题","kcal":569.0,"difficulty":"★"},{"id":"htc-fb61ba750320c4b8","name":"韩国麻药鸡蛋","course":"staple","category":"早餐","path":"dishes/breakfast/韩国麻药鸡蛋.md","ingredients":["鸡蛋","韩式酱油（或生抽）","日式味淋","白糖","芝麻油","青葱","辣椒（小米辣或青红椒）"],"amountText":"每次制作前需要确定计划做几份。以下为一份酱汁的量，足以腌制 5 - 8 个鸡蛋。\n\n每份：\n\n- 鸡蛋 5 - 8 个\n- 酱油（或生抽） 4 汤匙\n- 清水 4 汤匙\n- 味淋 2 汤匙\n- 白糖 2 汤匙\n- 芝麻油 5ml\n- 青葱 15g（切葱花）\n- 辣椒 15g（切圈）","steps":["烧一锅开水，水沸腾后放入鸡蛋，煮 7 分钟（得到完美的溏心蛋状态）。","煮鸡蛋的期间调制酱汁：将 4 汤匙酱油、4 汤匙清水、2 汤匙味淋、2 汤匙白糖倒入小锅中。","加热酱汁至沸腾，煮开以挥发掉味淋中的酒精味，随后关火放凉备用。","将切好的辣椒圈加入放凉的酱汁中。","将煮好的鸡蛋捞出，放入冰水中冷却后剥去蛋壳。","将剥好的鸡蛋放入调好的酱汁中，表面淋上 5ml 芝麻油并撒上葱花。","放入冰箱冷藏等待 1 - 2 小时，让鸡蛋充分入味。"],"tips":"- 酱汁的比例可以根据个人口味微调。如果喜欢更甜，可以增加糖的用量。\n- 剩余的酱汁非常美味，可以直接用来拌饭。","kcal":669.0,"difficulty":"★"},{"id":"htc-40b2e9e9786833ec","name":"鸡蛋三明治","course":"staple","category":"早餐","path":"dishes/breakfast/鸡蛋三明治.md","ingredients":["鸡蛋","吐司","培根","黄油","蛋黄酱","盐","黑胡椒"],"amountText":"- 鸡蛋 1 个\n- 吐司 2 片\n- 培根 2 片\n- 黄油 10 g\n- 蛋黄酱 20g\n- 盐 1g\n- 黑胡椒 2g","steps":["吐司切去四边，备用","鸡蛋煮熟，捣碎","混合鸡蛋、蛋黄酱、盐、黑胡椒","锅中加入黄油，煎熟培根","组装吐司，在两片吐司间加入制作好的鸡蛋酱及培根","四边形吐司切成三角形装盘"],"tips":"- 也可加入芝士、酸黄瓜等食材","kcal":560.0,"difficulty":"★★"},{"id":"htc-29c228e47a501f08","name":"山西炒西红柿酱","course":"snack","category":"酱料","path":"dishes/condiment/山西炒西红柿酱.md","ingredients":["西红柿","葱","蒜","生抽","食盐","鸡精","耐热容器，用于开水去皮","漏勺","硬质炒勺，用于翻炒和按压西红柿","普通无涂层炒锅可以使用木质、不锈钢或耐高温硬质硅胶炒勺；不粘锅建议使用耐高温硬质硅胶炒勺，避免损伤涂层。"],"amountText":"以下为制作一锅西红柿酱所需的原料量：\n\n- 西红柿 2～3 个，单个参考重量约 150～200 g，总计约 300～600 g。\n- 葱约 2 cm 长的一段。\n- 蒜半瓣，约一个指甲盖大小。\n- 食用油 15～20 ml。\n- 生抽 7～10 ml。\n- 食盐 2～3 g。\n- 鸡精约 1 g，参考估算值。\n- 清水 0 ml 起，缺水时每次补充 5～10 ml。\n- 开水约 1～2 L，用于浸泡西红柿，以能够浸没西红柿为准。\n\n计量说明：\n\n- 西红柿建议选择较大的成熟果实，单个大小可参考大号好丽友派。300～600 g 为根据常见大果番茄规格得到的参考范围，并非实际称重值。\n- 家庭制作时，食盐与鸡精使用同一把小盐匙，每平匙约能盛装 2 g 食盐。\n- 食盐的家庭用量为 1～1.5 平匙，约 2～3 g。\n- 鸡精的家庭用量为同一把小盐匙约七成至九成的容量。由于鸡精与食盐的颗粒大小和密度不同，约 1 g 仅为换算参考，尚未经过称重验证。\n- 鸡精和生抽都含有一定盐分，因此食盐应分次加入，根据实际咸淡调整。\n- 预估热量以 450 g 西红柿、17.5 ml 食用油及其余调味料计算，为整锅酱汁的近似值，不包含搭配的面食。","steps":["将全部西红柿清洗干净，在每个西红柿底部（果蒂相对的一面）的表皮上用刀轻轻划出十字形切口。切口只需要划破表皮，不必切入过深，以免果肉和汁水提前流出。","将西红柿放入耐热容器，倒入能够浸没全部西红柿的开水，浸泡约 1 分钟，使表皮逐渐松动。","使用漏勺将西红柿捞出，稍微冷却至可以安全拿取后，从十字切口处开始剥除表皮。去皮后沥去西红柿表面多余的热水。","将去皮的西红柿沿果蒂与底部的方向纵向切成两半。从切面观察果蒂附近颜色偏白、质地较硬的果芯，用刀沿硬芯两侧斜切，形成 V 字形切口，将果蒂及附近硬质部分切除丢弃，尽量保留正常果肉。","将处理好的西红柿切成小块，每块大小建议约为一块大号好丽友派的四分之一，也可以切得更小。但切得越小，汁水越容易在切割过程中流出。将西红柿块与切割过程中流出的全部汁水一起装入碗或盆中备用，不要倒掉汁水。","将约 2 cm 长的一段葱切成葱花。取半瓣蒜，去皮后切成小片。","检查炒锅内部，确保没有明显残留的水滴。开火，短暂预热普通炒锅，倒入 15～20 ml 食用油。待油充分加热但尚未冒烟时，准备下入葱蒜。使用不粘锅时，避免长时间高温空烧。","将全部葱花和蒜片放入热油中，等待约 1～3 秒，随后立即倒入全部西红柿块及保留的汁水。西红柿中的水分接触热油时可能发生飞溅，倒入时注意避让。","西红柿下锅约 4 秒后，使用硬质炒勺开始翻炒。在翻炒过程中，不断用炒勺轻敲、按压较大的西红柿块，帮助果肉逐渐散开、软化并释放汁水。避免猛烈敲击锅底，尤其是不粘锅。","持续翻炒并按压西红柿，直到大部分果肉明显软化，较大的块状逐渐散开，锅中开始出现连续的酱汁。根据锅内状态将火力调整为中火或中小火。汁水充足时保持中火；酱汁逐渐浓稠时可以调整为中小火。无需刻意使用最小火，应保持酱汁能够继续受热、缓慢翻滚的状态。","根据西红柿的出汁情况判断是否补水。新鲜、成熟、多汁的西红柿通常不需要额外加水。对于质地较硬、成熟度不足的西红柿，如果锅内汁水不足、锅底开始发干，可以每次补充 5～10 ml 清水，翻炒均匀后再观察状态，必要时重复补水，直至果肉能够继续软化且锅底不再出现炒焦迹象。不要一次加入过多清水，否则成品会变稀，影响浓稠度和味道。","待西红柿基本炒烂、形成酱状后，先加入 7～10 ml 生抽，翻炒至酱汁颜色均匀。家庭做法中的参考颜色为 #D0253E，呈较深的西红柿红色，但不同品种西红柿和不同品牌生抽会影响实际颜色，应结合味道判断。","生抽混合均匀后，再加入食盐。建议先加入 1～2 g 食盐，翻炒均匀后品尝。如果味道偏淡，再逐渐补充至参考总量 2～3 g。生抽本身含盐，因此采用先生抽、再食盐的顺序，能够避免食盐调味合适后再加入生抽导致成品过咸。","继续使用中火或中小火翻炒，使生抽和食盐均匀混合，并继续按压尚未完全软化的西红柿块。此时西红柿应基本失去明显的硬质块状，逐渐形成具有一定流动性的浓稠酱汁。","当西红柿已经充分软烂、锅内没有明显分离的大量清水，酱汁能够浇在面条上并与面条混合、但不会像汤一样稀薄时，关闭火源。","关火后加入鸡精，参考用量约 1 g。家庭做法中使用与食盐相同的小盐匙，加入约七成至九成的容量。利用炒锅余温继续翻炒，使鸡精充分溶解并均匀混合。","将西红柿酱盛入碗中，即可作为刀削面、手擀面等面食的浇头使用。"],"tips":"- 关于实际做法： 本菜谱来自山西家庭长期反复使用的烹饪方法，并非未经实际制作的理论配方。西红柿重量、鸡精质量及单次补水体积属于为便于标准化而补充的参考值，并非全部经过称量验证。\n\n- 关于西红柿去皮： 建议先在表皮划十字，再用开水浸泡约 1 分钟。去皮可以使成品口感更加细腻。操作时应使用耐热容器，并注意防止开水烫伤。\n\n- 关于去除硬芯： 先将西红柿纵向对半切开，再从切面观察果蒂附近的硬质部分，使用 V 字形切法去除，有助于减少正常果肉的浪费。\n\n- 关于切块： 西红柿可以切得更小，但切割面增加会使汁水更容易提前流出。建议切成约四分之一好丽友派大小的块，再通过炒制过程中的按压使其变成酱状。切割时流出的汁水应全部保留。\n\n- 关于加水： 成熟多汁的西红柿通常无需额外加水。质地较硬、出汁不足的西红柿可能需要更长时间炒制，可根据锅内状态分次补水。每次补充 5～10 ml 是便于操作的建议量，不能将其理解为固定必须加入的水量。加水过多会使酱汁变稀。\n\n- 关于火力： 在西红柿逐渐形成酱状后，可以根据锅内汁水量使用中火或中小火继续炒制，不必刻意调到最小火。应避免水分过少时持续使用较高火力造成炒焦。\n\n- 关于调味顺序： 本菜谱采用先生抽、再食盐、最后关火加入鸡精的顺序。由于生抽和鸡精均可能增加咸味，食盐建议分次加入。\n\n- 关于颜色： #D0253E 为家庭烹饪经验中的参考颜色，不同西红柿品种、成熟度、生抽品牌及光照条件都会影响最终颜色，不能作为唯一的完成标准。\n\n- 关于成品状态： 西红柿果肉应基本软烂，整体呈浓稠酱状，能够均匀浇在面条上并与面条混合，但不能稀薄如汤。不需要添加糖、额外的番茄酱或淀粉。\n\n- 关于油温： 家庭经验中有等待食用油轻微冒烟的做法，但为避免油温过高、葱蒜炒糊，建议在油已经充分加热、尚未冒烟时加入葱蒜。","kcal":230.0,"difficulty":"★★"},{"id":"htc-c1d599a83ce0a500","name":"油泼辣子","course":"snack","category":"酱料","path":"dishes/condiment/油泼辣子/油泼辣子.md","ingredients":["蒜头","干辣椒面","盐","熟白芝麻","小米椒","花生油（可用菜籽油替换）","家庭小陶瓷碗","家庭铁勺子","五香粉 （可选）","草寇（可选）","小葱 （可选）","八角","花椒","香叶","白芷","姜片（可选）","糖","白醋"],"amountText":"- 蒜头 1 个\n- 干辣椒面 100 克\n- 盐 5 克\n- 熟白芝麻 15 克\n- 小米椒 1 个\n- 花生油 150 毫升 （可用菜籽油替换）\n- 五香粉 10 克（可选）\n- 草寇 1 个（可选）\n- 小葱 3-5 根（可选）\n- 其他配料：八角(1)、花椒（20-50 粒都可，看个人口味）、香叶（2-3 片）、白芷（2-3 片）、姜片（大拇指粗细的姜切片）（可选）\n- 糖 30 克\n- 白醋 5 ml（大概就是小铁勺子的量）","steps":["拿出蒜头掰 2 个小蒜头去皮","拿出砧板剁碎小蒜头、小米椒","拿出碗倒入花生油","油热放入其他配料和小葱,等到香料变焦，捞出扔掉","拿出铁锅将碗内的油放入加热 2 分钟（菜籽油烧至冒烟）","此时是空碗","往空碗加入干辣椒面、白芝麻、蒜末、小米椒、盐、五香粉、草寇作为\"调料\"","关火将油温冷却至 210 摄氏度","将锅内热油倒入碗内并用勺子搅拌即可（可以在 165 摄氏度时加入同样\"调料\"的碗最后进行混合进行增辣）","倒入热油稍微搅拌后放入白醋，此时会重新沸腾。继续进行搅拌，白醋增香。","油泼辣子冷却到温热放白糖和味精，白糖可以使辣味柔和，不会那么地呛口"],"tips":"- 五香粉、草寇作为\"调料\"加入，可以增加香味，使油泼辣子更香","kcal":1854.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/condiment/%E6%B2%B9%E6%B3%BC%E8%BE%A3%E5%AD%90/%E5%8F%A3%E6%B0%B4%E9%B8%A1%2B%E6%B2%B9%E6%B3%BC%E8%BE%A3%E5%AD%90.jpg"},{"id":"htc-bebbb3caba349305","name":"油酥","course":"snack","category":"酱料","path":"dishes/condiment/油酥.md","ingredients":["面粉","油","盐"],"amountText":"- 油 = （要烙饼的张数 * 10ml）\n- 盐 = （要烙饼的张数 / 2）g\n- 面粉 = （要烙饼的张数 / 0.13）g","steps":["面粉盛小碗里，加入盐","加入 200 度的热油","用筷子将其搅拌成无固状物体的糊状。"],"tips":"","kcal":111.0,"difficulty":"★★"},{"id":"htc-12863092d2c6437b","name":"炸串酱料","course":"snack","category":"酱料","path":"dishes/condiment/炸串酱料.md","ingredients":["干辣椒面（粗细都准备）","孜然粉","胡椒粉","五香粉","花椒粉","十三香","麻辣鲜","白芝麻"],"amountText":"- 干辣椒面 60 克\n- 孜然粉 20 克\n- 胡椒粉 10 克\n- 五香粉 15 克\n- 食盐 20 克\n- 花椒粉 15 克\n- 鸡精 8 克\n- 十三香 5 克\n- 麻辣鲜 5 克\n- 白芝麻 30 克","steps":["所有原料在容器内混合，搅拌均匀。","锅里烧热油，油的用量以在容器内没过所有原材料为佳。","分三次淋入热油，每次 1/3，同时搅拌。","最后放入香油 10ml，生抽 10ml，花椒油 10ml，蚝油 10ml。"],"tips":"- 最后一步的调味可按自己喜好添加。\n- 不得一次性倒入所有热油，必须分次倒入并搅拌。\n- 原料可按比例缩减。","kcal":1826.0,"difficulty":"★★"},{"id":"htc-b0ca418ed646e4ec","name":"简易版炒糖色","course":"snack","category":"酱料","path":"dishes/condiment/简易版炒糖色.md","ingredients":["糖（任选其一）：\n冰糖：炒出来的糖色色泽最为鲜艳，红亮，必须水油炒，不加水融化会很慢\n白砂糖：必须水油炒，不加水融化会很慢\n绵白糖：可以不加水","炒糖色过程火不要太大！！！电磁炉温度不够，火候过了发苦，不够发甜"],"amountText":"- `油`：100ml\n- `开水`：500ml\n- 糖：50g（单晶冰糖约 15 块，或等重白砂糖。**基准比例**：每 1000g 肉对应 50g 糖，可根据个人口味增减 10g）","steps":["⚠️ 高能预警与预处理：","炒糖色的最后一步（加水/加料）为连续且必须快速响应的操作。一旦糖色到达临界点，几秒钟的迟疑就会导致发苦。","要求：在开火前，必须将 400ml 开水和所有准备好的葱姜蒜辅料放置在灶台手边，确保 1 秒内可以拿取。","开火，并向锅中倒入 100ml 开水","再向锅中倒入 100ml 油，与第一步间隔越短越好，此时锅为大火中火都可以，着急的话可以大火","放入冰糖（如果冰糖过于耦合，可以提前敲碎，做到耦合度越低越好）","调整火力为中火","开始搅拌\n要一直一直一直搅拌，变成棕褐色，此时转为小火\n再变稀，变红茶色，再变成酱红色后起小泡泡，准备好执行下面的操作1or操作2\n小泡泡会逐渐消失，之后会出现大泡泡，大泡泡出现时糖色完成\n需要在此时快速进行下一步操作（无论哪种操作都一定要提前准备好并快速！否则火候过大糖色发苦），根据菜品派别以及个人口味作出选择\n操作 1：可以直接加 400ml 开水降温\n操作 2（进阶调味版）：在糖液变成枣红色并起密集小泡时，迅速加入提前备好的葱姜蒜、花椒等辅料进行翻炒。爆出香味后（约 5-10 秒内），必须立刻倒入 400ml 开水降温中止反应。（*注：若后续菜谱需要翻炒肉类上色，请在此步先下入肉类翻炒，最后再加水。*）"],"tips":"","kcal":1028.0,"difficulty":"★★★★"},{"id":"htc-f26c5646a21a3d7e","name":"糖醋汁","course":"snack","category":"酱料","path":"dishes/condiment/糖醋汁.md","ingredients":["清水","白糖","白醋/米醋","料酒","生抽"],"amountText":"- 清水(50ml)\n- 生抽(40ml)\n- 白糖(30g)\n- 白醋(20ml)\n- 料酒(10ml)","steps":["按照比例将各调料在小碗中搅拌均匀","按不同菜肴的方式处理完毕后，将配制好的糖醋汁倒入锅中","根据各菜肴的不同，烹制 5-10 分钟","大火收汁，可增加菜的浓度、香味和光泽"],"tips":"","kcal":146.0,"difficulty":"★★"},{"id":"htc-6674e52ce5acad24","name":"草莓酱","course":"snack","category":"酱料","path":"dishes/condiment/草莓酱/草莓酱.md","ingredients":["草莓","白砂糖","保鲜膜"],"amountText":"每份：\n\n- 草莓 1200 克\n- 白糖 400 克 （如需要低糖饮食，可以考虑降低到 200g）","steps":["草莓洗净去叶","将草莓切碎放入合适的碗中","将白糖倒入碗中与草莓搅拌均匀","碗用保鲜膜覆盖静置 1 小时","将静置的草莓和糖的混合物倒入不粘锅中开大火烧开","烧开后转小火不断搅拌直至果酱呈粘稠状关火","待草莓酱冷却后装入准备好的密封罐中"],"tips":"","kcal":1940.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/condiment/%E8%8D%89%E8%8E%93%E9%85%B1/%E6%B4%97%E5%A5%BD%E7%9A%84%E8%8D%89%E8%8E%93.jpeg"},{"id":"htc-53fc0a69484a797c","name":"葱油","course":"snack","category":"酱料","path":"dishes/condiment/葱油.md","ingredients":["油","葱（大葱小葱都可以）","姜","洋葱","料酒","香菜（可选）","开洋（可选）"],"amountText":"- 油 200g\n- 葱 80g\n- 姜 20g\n- 料酒 10ml\n- 洋葱 150g\n- 开洋 50g","steps":["开洋泡入 50 度温水中，加入 10ml 料酒去腥，泡 10 分钟后取出沥干水分","葱，香菜洗净，切成 5cm 长的段，擦干表面水份","洋葱切成丝，在锅里用热水煮 5 分钟，取出沥干水份","姜去皮，切成片","锅里倒入全部油，放入上述预处理好的材料，开中小火炸 20 分钟"],"tips":"- 渣后的开洋葱渣也可以食用，葱油可以滤掉这些料渣，也可以保留\n- 开洋可以极大提升葱油鲜香，并增加鲜甜风味","kcal":2069.0,"difficulty":"★★★"},{"id":"htc-fc61a88b7e007735","name":"蒜香酱油","course":"snack","category":"酱料","path":"dishes/condiment/蒜香酱油.md","ingredients":["蒜头","白芝麻","花生油","酱油","蘸料碟"],"amountText":"- 蒜头 2 瓣\n- 白芝麻 5 克\n- 花生油 15 毫升\n- 酱油 30 毫升\n- 蘸料碟 1 个","steps":["拍碎蒜头","往蘸料碟中加入酱油","起锅，加入花生油，等到油温滚烫后加入拍好的蒜头，炸半分钟","半分钟后，关火，把热油倒入蘸料碟，用筷子搅拌即可"],"tips":"","kcal":177.0,"difficulty":"★★"},{"id":"htc-e1c93933b3fdd167","name":"蔗糖糖浆","course":"snack","category":"酱料","path":"dishes/condiment/蔗糖糖浆/蔗糖糖浆.md","ingredients":["原料","白砂糖","水","工具","可密封容器（建议使用高硼硅试剂瓶，便宜）"],"amountText":"建议比例=>糖 : 水 = 1 : 1，这样方便进行糖量控制，比如想要 15 克糖，就量取 30 克的糖浆\n\n- 水 100 克\n- 白砂糖 100 克","steps":["将称好的白砂糖的饮用水于容器混匀","容器封盖放冰箱冷藏"],"tips":"水无论冷热都可，如果比较急用，可用热水溶解后再冷却糖浆。\n\n配制好的糖浆不会轻易变质，在冷藏状态下保存一周通常是没问题的。","kcal":400.0,"difficulty":"★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/condiment/%E8%94%97%E7%B3%96%E7%B3%96%E6%B5%86/bottle.jpg"},{"id":"htc-e53cc385a1a0a9b7","name":"反沙芋头","course":"snack","category":"甜品","path":"dishes/dessert/反沙芋头/反沙芋头.md","ingredients":["荔浦芋头（电商平台购买即可，实惠新鲜）","白砂糖或冰糖","水","葱"],"amountText":"- 荔浦芋头 200g\n- 白砂糖 30g\n- 水 15g","steps":["芋头切长条（稍微大条一点，翻炒过程不容易烂）","加入可以没过芋头的油，等油温起来（插入筷子冒小泡即可）","放进芋头到油里，去炸到芋头浮起来，一般是微微泛黄并且可以用筷子很轻松戳洞","炸芋头的油放起来别浪费，后面炒菜啥的都能用","接下来关键的一步，把糖(30g)和水(15g)按照 2：1 比例，加热至不变色且冒小泡","倒入葱花和芋头，关火翻炒，此时等温度下来，糖就会有反沙的效果","装盘上桌！"],"tips":"- 刚做好的反沙芋头很烫，小心烫嘴哦\n- 再配上茶，啊~真惬意啊","kcal":397.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E5%8F%8D%E6%B2%99%E8%8A%8B%E5%A4%B4/%E5%8F%8D%E6%B2%99%E8%8A%8B%E5%A4%B4%E6%88%90%E5%93%81.jpg"},{"id":"htc-0f2b773be2e0b8a3","name":"咖啡椰奶冻","course":"snack","category":"甜品","path":"dishes/dessert/咖啡椰奶冻/咖啡椰奶冻.md","ingredients":["125ml 淡奶油","250ml 椰树牌椰汁","35ml espresso 意式浓缩","50ml 椰子水","10g 吉利丁(gelatin)","过滤网（可选）","（那个...有摆盘需求的话，可以来点蓝莓 and/or 咖啡粉）"],"amountText":"3-4 人份：\n\n- 125ml 淡奶油(whipping cream, 35% M.E)\n- 250ml 椰树牌椰汁\n- 35ml espresso 意式浓缩（个人不推荐用 fruity 的咖啡豆）\n- 50ml 椰子水（推荐 vita coco coconut water，有条件可以敲一个椰子）\n- 10g 吉利丁\n- 糖（可选）","steps":["将定量淡奶油，椰树牌椰汁，espresso，椰子水混合备用。","将以上液体加热 1 分钟，温度达到 50-60 度即可。","（可选）如果格外嗜甜可以加额外的糖。","倒入吉利丁，搅拌至融化，煮 1 分钟。","（可选）过筛 （这一步可以让椰奶冻口感更佳顺畅）。","放入模具。","（可选）过滤掉表层的泡泡。这一步可以让椰奶冻口感更好，并且看着也会更棒。","放入冰箱冷藏区，等待 3 小时。"],"tips":"注意事项：请务必不要让液体煮沸！！！也不要冒泡泡！！！\n关于厨具清洗：建议直接用洗碗机，如果没有的话可以用温水洗。（因为 gelatin 不好清洗，洗碗机会比较好）","kcal":162.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E5%92%96%E5%95%A1%E6%A4%B0%E5%A5%B6%E5%86%BB/%E5%92%96%E5%95%A1%E6%A4%B0%E5%A5%B6%E5%86%BB.png"},{"id":"htc-12a0f2535a3d3305","name":"奥利奥冰淇淋","course":"snack","category":"甜品","path":"dishes/dessert/奥利奥冰淇淋/奥利奥冰淇淋.md","ingredients":["淡奶油（推荐品牌 安佳动物淡奶油）","原味奥利奥","电动打蛋器","一个容量在 600 毫升以上且直径小（PS: 需要注意能放得下电动打蛋仪）深度深的容器（如准备了冰淇淋模具 容器需要有尖嘴方便转移）","小刀（或者可以去除夹心的工具）","冰淇淋模具（可选）"],"amountText":"每份：\n\n- 奥利奥 6 块\n- 白砂糖 18 克\n- 淡奶油 250 毫升","steps":["将奥利奥拧开后去除利利（夹心），备用","用筷子将奥奥剁碎，需要有一半奥奥变成粉状，另一半的奥奥最大长度小于 0.5 厘米，备用（某宝可搜“奥利奥饼干碎”，节省时间精力^-^）","将奶油全部倒置于深容器中，并加入准备好的糖","开始用电动打蛋器高速挡 搅打至 电动打蛋器提起后下方会出现悬挂住的奶油（ 0.5 厘米 - 1 厘米），而不是全部像液体一样滴下（部分滴下是正常现象）。","搅打完成后将奥奥放入奶油中，搅拌均匀直至底部有奥奥。","可选：将混合物倒入冰淇淋模具中","放置冰箱冷冻室（ -18 度） 4 小时以上可取出"],"tips":"- 剁碎奥利奥的容器注意不要使用易碎容器。\n- 去除奥利奥夹心时切忌注意割到手。\n- 参考资料：5分钟搞定【奥利奥麦旋风】太解馋叭！","kcal":1160.0,"difficulty":"★★★"},{"id":"htc-73b34579ff0e4a67","name":"戚风蛋糕","course":"snack","category":"甜品","path":"dishes/dessert/戚风蛋糕/戚风蛋糕.md","ingredients":["鸡蛋","白糖","牛奶（或水）","食用油（或黄油，但需加热软化）","低筋面粉（推荐惠宜）","[可选] 柠檬汁或白醋"],"amountText":"每份基准为 1 个鸡蛋（正常中等大小，约 50g）。\n\n| 原料 | 1 份 （基准） | 6 寸 （3 份，面积 36） | 8 寸 （5 份，面积 64） |\n| :--- | :--- | :--- | :--- |\n| **鸡蛋** | 1 个 | 3 个 | 5 个 |\n| **白糖** | 16g | 50g | 80g |\n| **食用油** | 8g | 25g | 40g |\n| **牛奶** | 10g | 30g | 50g |\n| **低筋面粉** | 17g | 50g | 90g |","steps":["从冰箱中取出新鲜的鸡蛋","准备两个容器并擦干，分别盛放蛋清与蛋黄","对盛放蛋清的容器，可稍有水珠，但不能有任何油；盛放蛋黄的容器不能有水珠","打蛋，手工或利用分蛋器，将蛋清与蛋黄分离到两个容器中。","分离过程中蛋黄不能破碎，蛋清中不能混有任何蛋黄，否则会严重影响打发。（白色系带可进入蛋清，不影响）","（注意，不使用厨房机的情况下，盛放蛋清的容器也是打蛋的容器，为避免溢出，加入全部蛋清后不要超过容器的 1/8）","准备一个新的空碗，加入配方中全部的食用油和全部的牛奶","用打蛋器手动快速搅拌，直到油水完全融合，呈现乳白色悬浊液状态（完成乳化）","将配方中全部的低筋面粉过筛，加入上述乳化液中。用刮刀以”Z 字形”划拌至没有明显干粉即可（此时面糊可能会有些粗糙，属于正常现象）","将分离好的全部蛋黄加入碗中，继续用刮刀”Z 字形”划拌","此时面糊会变得非常细腻顺滑，且不易产生面筋。将其静置备用","准备好剩余 3/4 的白糖。分为三份，每份为总量的 1/4","蛋清中加入柠檬汁或白醋（可选）","打蛋器中速，打发蛋白至有*粗大气泡的状态*，加入第一份白糖","打蛋器高速，打发蛋白至*气泡较细腻的状态*，加入第二份白糖","打蛋器高速，打发蛋白至”湿性发泡”的状态，加入第三份白糖","> 视觉特征：提起打蛋器头，蛋白霜带出长长且向下弯曲的尖角（俗称大弯勾）。此状态适合做蛋糕卷。","打蛋器中低速，打发蛋白至”干性发泡”的状态","> 视觉特征：提起打蛋器头，蛋白霜呈现短小、直立且坚挺的尖角（俗称小直尖）；倒扣容器，蛋白霜牢牢粘在盆底，完全不会滑落。这是做戚风蛋糕所需的标准状态。","此时蛋白打发程度已符合要求\n关于蛋白状态的判断可参考附件链接中的图片。）\n打蛋器应尽量贴近容器底部，防止出现上面浮着的表层打发，底部仍然是液体的情况）","简单搅拌几下蛋黄液","用刮刀取 1/3 的蛋白霜，加入到蛋黄糊中","采用“翻拌”的手法，此手法是为了避免消泡\n翻拌手法是\n先用右手拿刮刀从搅拌盆中心插入面糊底部\n向 8 点钟方向刮去直到碰到盆壁，顺势舀起面糊提到空中，然后再移回盆中心将面糊放入盆内\n左手握住搅拌盆从 9 点钟方向转到 7 点钟方向，刚好旋转了 60 度，就完成了一次循环\n速度大约是 1 秒钟两下\n此方法出自《小岛老师的蛋糕教室》。用接地气的话说就是，像炒菜一样翻炒。","将 1/3 的蛋白霜与蛋黄液的混合液倒入剩余 2/3 的蛋白霜中，继续翻拌均匀","将蛋糕糊倒入模具，震荡几下避免大气泡","烘烤总时间：6 寸蛋糕 30-35 分钟，8 寸蛋糕 50 分钟。根据自己烤箱特性灵活调整，一般不超过 $\\pm 5$ 分钟。（最后几分钟时可在烤箱前观察）","以上管 150 摄氏度，下管 160 摄氏度预热烘烤，约 10 分钟可到达预定温度。","预热完成后，将模具放入烤箱下层","选择变温烘烤，分为两个阶段。\n第一阶段烤箱设定温度为：上管 150 摄氏度，下管 160 摄氏度；\n烘烤总时长的前 3/5 为第一阶段烘烤\n第二阶段温度为：上管 160 摄氏度，下管 170 摄氏度；\n烘烤总时长的后 2/5 为第二阶段烘烤。直接调整烤箱温度即可切换。","烤好后，出炉\n此操作可能会烫手，注意用毛巾辅助","空气炸锅热风循环极强且离发热管极近，直接使用烤箱温度会导致顶部焦糊而内部夹生。请严格遵守以下降温与遮盖流程：","预热：空气炸锅设置 130°C 预热 5 分钟","入锅与遮盖：将装有蛋糕糊的模具放入炸锅。立刻在模具上方盖上一层锡纸（亮面朝上，哑光面接触食物），锡纸边缘捏紧，防止被热风吹开","第一阶段烘烤：设置 130°C，烘烤 35 分钟","第二阶段上色：打开炸锅，撤掉锡纸。将温度调高至 150°C，继续烘烤 10–15 分钟","判断熟透：蛋糕顶部膨胀且上色呈金黄色即可出锅。用牙签扎入中心，拔出后没有湿润面糊带出即代表已烤熟","出锅后的震热气与倒扣脱模操作，与烤箱版完全一致","（可选） 将模具从高处落下，震出其中的热气","模具倒扣 10 分钟，使蛋糕冷却\n没有冷却的蛋糕立刻脱模会损伤蛋糕\n此操作可能会烫手，注意用毛巾辅助","脱模，食用"],"tips":"- 参考了以下教程，文中说明非常详细且有每一步骤的配图。同时，对于为什么做某一个操作、背后的原理也有阐释，以及出现某些问题的分析：\n- 为了做好这个戚风蛋糕，用了一整箱鸡蛋，从此告别凹底和塌陷\n- 对戚风蛋糕而言，蛋清打发是次要问题，关键是烤制时的温度和时间。\n- 蛋清容器而言，可有水珠，蛋黄容器不能有。\n  - 原因：油会影响蛋白的打发，蛋清 85%是水，稍有水珠并不影响打发。\n  - 特别新鲜的鸡蛋蛋清会比较硬，应对硬蛋清 5 个鸡蛋配方的话加 15ml 水会帮助蛋清打发（1 个鸡蛋配方则是 3g 水）\n- 蛋清打发途中加的糖，实际也是先融于蛋清中的水里，成为糖浆溶液包裹在气泡外，对打发的气泡起保护作用。\n- 温度对糖融于水的速率以及溶解度影响较大，刚从冰箱拿出的蛋清不易打发。但温度较低的鸡蛋容易分离蛋清蛋黄，建议分离后恢复室温再进行打发。\n- 一些参考图片","kcal":274.0,"difficulty":"★★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E6%88%9A%E9%A3%8E%E8%9B%8B%E7%B3%95/IMG_1516.jpg"},{"id":"htc-8c3af213e85c417e","name":"提拉米苏","course":"snack","category":"甜品","path":"dishes/dessert/提拉米苏/提拉米苏.md","ingredients":["马斯卡彭芝士","手指饼干","放凉浓缩咖啡","无菌鸡蛋","白砂糖","可可粉","朗姆酒（不喜欢酒的朋友可省略，可按照自己口味调节）","一个装成品的容器（这里用的是玻璃乐扣）","打蛋器（手劲儿大的朋友也可以锻炼臂力）"],"amountText":"- 马斯卡彭芝士 450g\n- 手指饼干 1 包\n- 放凉浓缩咖啡 350ml\n- 无菌鸡蛋 4 个\n- 白砂糖 50g\n- 可可粉 10g\n- 朗姆酒 35ml","steps":["分离蛋黄蛋清","盛有蛋白的碗中加 10g 白砂糖湿性打发","盛有蛋黄的碗中将 40g 白砂糖分三次加入，搅拌至均匀","蛋黄中分三次加入马斯卡彭芝士，搅拌至均匀","蛋黄中最后加入朗姆酒，搅拌均匀","将打发好的蛋白分三次加入蛋黄芝士液中","手指饼干两面浸湿咖啡液，平铺入容器","两层芝士液两层饼干交替放入容器（这一步按照大家意愿及容器高度酌情处理）","放入冰箱冷藏四个小时（心急的小伙伴可以提早拿出来）","取出后在表面筛上可可粉，即可享用啦"],"tips":"- 下厨房蛋白打发具体教程","kcal":809.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E6%8F%90%E6%8B%89%E7%B1%B3%E8%8B%8F/%E6%8F%90%E6%8B%89%E7%B1%B3%E8%8B%8F%E6%88%90%E5%93%81.jpg"},{"id":"htc-dd9b76b4698c9484","name":"无厨师机蜂蜜面包","course":"snack","category":"甜品","path":"dishes/dessert/无厨师机蜂蜜面包/无厨师机蜂蜜面包.md","ingredients":["面包本体","高筋面粉：400g","牛奶: 200g","酵母：4g","鸡蛋：1 个","白砂糖：70g","盐: 2g","黄油: 30g","蜂蜜水（涂在顶部）","蜂蜜：20g","水: 20g","可选（洒在顶部）","芝麻"],"amountText":"以下用料烤制时使用一个长方形烤盘（10 x 15 英寸（约 25 x 38 厘米）） + 一个正方形烤盘（9 × 9 英寸（约 23 × 23 厘米）） + 油纸。建议按照需求减少用量，每顿早餐吃大概可以吃两周（冰箱储存）, 冰箱储存会变硬, 微波炉加热 10 - 20s 即可。","steps":["制作面团：将面粉，牛奶（建议加热到 40°，本人使用微波炉 15 - 20s），酵母，鸡蛋，面粉，糖和盐混合起来。","搅拌面团，将原料混合均匀成团。","加入黄油混合。","继续搅拌 + 手揉，均匀混合。","开始发面，使用保鲜膜覆盖容器，普通气温(10 - 20°)放置 1 - 2 小时，稍长时间对效果影响不大。","明显看到面团发酵变大（2 倍）即可开始切分面团, 此时面团应该不再十分黏手。","切分面团：理想状态每一份 60g（美观），可根据喜好适当调整大小。","将每一份小面团使用擀面杖擀成舌状后卷起, 再次醒面 10。","再次使用擀面杖擀成舌状后卷起, 从中间切开（一个变成两个）。","再次使用擀面杖擀成舌状后卷起, 从中间切开（两个变成四个）。（此步骤可以按照自己的时间多擀/卷几次, 把握一份的大小就行）","烤盘放入油纸并倒入花生油, （每份卷好的）底部蘸水 + 面粉后放入烤盘。","再次醒发（盖上保鲜膜）, 这一步可以放入冰箱, 第二天再烤。","刷上蛋液。","烤箱 180°(355°F), 18 - 20 分钟。","出炉后, 刷上蜂蜜水, 撒上芝麻。"],"tips":"- 发面时间并不固定, 每 1 小时看一下确认就可以, 明显发酵变大即可, 建议发酵 2 - 2.5 倍大。\n- 面团大小不会显著影响口感和烘烤效果，可根据喜好调整。\n- 参考资料：下厨房 - 脆底蜂蜜小面包","kcal":176.0,"difficulty":"★★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E6%97%A0%E5%8E%A8%E5%B8%88%E6%9C%BA%E8%9C%82%E8%9C%9C%E9%9D%A2%E5%8C%85/%E6%97%A0%E5%8E%A8%E5%B8%88%E6%9C%BA%E8%9C%82%E8%9C%9C%E9%9D%A2%E5%8C%85.jpg"},{"id":"htc-85c01e8fd94ff747","name":"炸鲜奶","course":"snack","category":"甜品","path":"dishes/dessert/炸鲜奶/炸鲜奶.md","ingredients":["牛奶","玉米淀粉","低筋面粉或普通面粉","面包糠","鸡蛋","白糖","大约 20cm × 15cm 的耐热方形容器","厨房纸"],"amountText":"以下用量约可制作 12 块炸鲜奶，适合 3 - 4 人食用。\n\n- 牛奶 250ml\n- 玉米淀粉 30g\n- 白糖 25g\n- 低筋面粉或普通面粉 40g\n- 鸡蛋 1 个，去壳后约 50g\n- 面包糠 80g\n- 食用油 700ml，实际消耗量会少于此数值","steps":["从牛奶中取出 80ml，与玉米淀粉混合，搅拌至没有可见颗粒","将剩余的 170ml 牛奶和白糖倒入锅中，小火加热并持续搅拌，直至白糖完全溶解","再次搅匀玉米淀粉液，将其缓慢倒入锅中，同时持续搅拌","保持小火加热并不断搅拌约 3 - 5 分钟，直至奶糊浓稠，刮过锅底后留下的纹路能保持 3 秒不消失","在耐热容器内壁均匀涂抹约 2ml 食用油，倒入奶糊并将表面抹平，使奶糊厚度约为 2cm","奶糊冷却至室温后盖好，放入冰箱冷藏至少 2 小时；轻按表面不粘手且整体不会流动时即可取出","将定型后的奶糊脱模，切成约 6cm × 2cm × 2cm 的长条，共约 12 条","将面粉、打散的鸡蛋液和面包糠分别放入 3 个容器","每块奶条依次均匀裹上面粉、鸡蛋液和面包糠，确保各面都被覆盖","锅中倒入 700ml 食用油，中火加热至 165 - 175℃；没有温度计时，可放入少量面包糠测试，面包糠应在 2 秒内浮起并持续冒出小气泡","将奶条分 2 - 3 批放入油中，每批炸约 60 - 90 秒；期间翻动 1 - 2 次，使各面受热均匀","奶条表面呈均匀金黄色时捞出，放在厨房纸上沥油约 2 分钟后食用"],"tips":"- 玉米淀粉容易沉底，倒入锅前必须再次搅匀。\n- 一次放入过多奶条会使油温快速下降，导致外壳吸油且容易破裂。\n- 刚炸好的奶馅温度较高，食用前应先从中间掰开散热，避免烫伤。\n- 参考资料：王刚的教学视频","kcal":1100.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E7%82%B8%E9%B2%9C%E5%A5%B6/%E7%82%B8%E9%B2%9C%E5%A5%B6.jpg"},{"id":"htc-5112cfeefccc6edf","name":"烤箱版巴斯克芝士蛋糕","course":"snack","category":"甜品","path":"dishes/dessert/烤箱版巴斯克芝士蛋糕/烤箱版巴斯克芝士蛋糕.md","ingredients":["奶油奶酪：212g （这是一块的质量，比较方便，原教程是 250g）","白砂糖：60g","鸡蛋：2 个","鸡蛋黄：1 个","淡奶油：120g","低筋面粉：10g","可选（巧克力味）","巧克力：38g（只尝试过将普通巧克力融化，在淡奶油那一步加入搅拌均匀即可）"],"amountText":"以下用料使用烤制时使用一个 7 寸圆形模具，原教程使用 6 寸圆形模具。","steps":["奶油奶酪软化，微波炉 10s + 10s。","奶油奶酪加入白砂糖，打蛋器打至顺滑。","加入 2 个全蛋 + 1 个蛋黄，搅拌均匀。","加入淡奶油，搅拌均匀。","加入低筋面粉，搅拌均匀。","烤箱 220°(425°F)，20 - 25 分钟（本人一般 20 或者 22 分钟）。","放凉之后放入冰箱，最好过夜。"],"tips":"- 烤箱出来成品抖动是正常的，放凉后口感还不是最好的，一定要冷藏才好吃！\n- 参考资料：下厨房 - 巴斯克芝士蛋糕『最简单的蛋糕』零失败🔥芝士控","kcal":266.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E7%83%A4%E7%AE%B1%E7%89%88%E5%B7%B4%E6%96%AF%E5%85%8B%E8%8A%9D%E5%A3%AB%E8%9B%8B%E7%B3%95/%E7%83%A4%E7%AE%B1%E7%89%88%E5%B7%B4%E6%96%AF%E5%85%8B%E8%8A%9D%E5%A3%AB%E8%9B%8B%E7%B3%95.jpg"},{"id":"htc-ebf90ccaf451ad5f","name":"烤蛋挞","course":"snack","category":"甜品","path":"dishes/dessert/烤蛋挞/烤蛋挞.md","ingredients":["该配方为整包蛋挞皮所需量 填充后可直接冷冻保存","蛋挞皮 品牌不限","鸡蛋","牛奶","淡奶油","白砂糖","烤箱 大小不限","克数称","搅拌器 包含且不限于筷子 打蛋器等工具","筛网 网孔约为 1 毫米"],"amountText":"每份：\n\n该配方为整包蛋挞皮所需量 填充后可直接冷冻保存\n\n- 蛋挞皮 品牌不限 整包蛋挞皮约为 30 只\n- 鸡蛋 8 个 普通鸡蛋即可\n- 牛奶 200 毫升 普通袋装牛奶即可\n- 淡奶油 450 毫升 烘焙店或超市即有售\n- 白砂糖 80 克 普通砂糖即可 细砂糖更优 易于融化","steps":["将碗置于克数称上 称量 450 克 淡奶油（淡奶油密度在此处记为 1 ）","加入 80 克白砂糖 （甜度中等 可按个人口味增减 建议范围 60-100 克）","加入 200 克牛奶 （牛奶密度在此处记为 1 ）","取 8 个蛋黄加入 蛋清可留作他用","均匀搅拌所有材料直至白砂糖全部融化","使用网筛对搅拌完成的食材进行过滤 滤除鸡蛋黏膜 鸡蛋壳 未融化的白砂糖 结块的淡奶油","此时请将烤箱设置 220 摄氏度开始预热（约 10 分钟） 记得拿出烤盘","将蛋挞皮以 0.5 厘米的间隔均匀放置于烤盘中","将过滤完成的食材倒入蛋挞皮中 液面距离蛋挞皮上沿 0.5 厘米即可不宜过多","截止此步骤 半成品蛋挞的制作已经完成 可直接放入冰箱速冻 12 小时以上保存","将半成品蛋挞放入烤箱中进行烤制 温度为 200 摄氏度 时间为 25 分钟","烤制结束后即可食用"],"tips":"操作时 请务必小心烤箱高温 防止烫伤","kcal":169.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E7%83%A4%E8%9B%8B%E6%8C%9E/%E7%83%A4%E8%9B%8B%E6%8C%9E.png"},{"id":"htc-0fdf098192030592","name":"玛格丽特饼干","course":"snack","category":"甜品","path":"dishes/dessert/玛格丽特饼干/玛格丽特饼干.md","ingredients":["熟蛋黄","黄油","白砂糖","盐","低筋面粉","玉米淀粉","烤箱"],"amountText":"鉴于这种小甜点的高热量，每次制作前需要确定计划做几份。一份正好够一个人食用。\n\n每份：\n\n- 熟蛋黄 1 个\n- 黄油  50 克\n- 白砂糖  20 克\n- 盐 1 克\n- 低筋面粉 50 克\n- 玉米淀粉 50 克","steps":["黄油隔热水融化、将蛋黄磨碎备用。","在融化的黄油中添加糖、盐、以及碾碎的鸡蛋黄，搅拌均匀","加入低筋面粉与玉米淀粉，揉成面团","将面团均匀分割成大约 8 克重的小面团，然后将它们搓成球状。","使用大拇指轻压在每个小面团上，以形成裂纹。","预热烤箱至 150℃，将小面团放入烤箱中，烘烤 20 分钟。","微微放凉即可食用"],"tips":"- 可根据个人口味微调盐与糖的比例，如果喜欢其他风味可以把每份的 3 克玉米淀粉换成可可粉或抹茶粉。\n- 如果条件允许可以把蛋黄、低筋面粉等食材过筛，口感会更好。\n- 介于材料获取难度选择了白砂糖，如果条件允许可以换成糖粉 30 克。\n- 如果没有烤箱可使用微波炉、空气炸锅等，微波炉为高火 2-3 分钟，空气炸锅为 150℃20 分钟\n- 参考资料：第一百种可邮寄的小饼干 酥酥糯糯入口即化~-哔哩哔哩","kcal":863.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E7%8E%9B%E6%A0%BC%E4%B8%BD%E7%89%B9%E9%A5%BC%E5%B9%B2/%E7%8E%9B%E6%A0%BC%E4%B8%BD%E7%89%B9%E9%A5%BC%E5%B9%B2.jpg"},{"id":"htc-6cda991d90ce7cd9","name":"红柚蛋糕","course":"snack","category":"甜品","path":"dishes/dessert/红柚蛋糕/红柚蛋糕.md","ingredients":["空气炸锅","鸡蛋","红柚果肉","面粉","锡纸盘","油","糖","水"],"amountText":"一份为一人餐，多人餐请等比例增加，本例中锡纸盘直径 18 厘米，若使用更大锡纸盘也请等比例增加材料用量。\n\n一份：\n\n- 鸡蛋 2 个\n- 面粉 80g\n- 红柚果肉 20g\n- 油 15ml\n- 水 80ml\n- 糖 15g","steps":["锡纸盘里打入鸡蛋 2 个， 加入红柚果肉 20g","锡纸盘中倒入 15ml 油并摇晃锡纸盘时期均匀覆盖盘底","锡纸盘中放入 10g 糖， 以及 40g 面粉和 40ml 水","用筷子顺时针方向搅拌至淡黄色糊状","锡纸盘中放入 5g 糖， 以及 40g 面粉和 40ml 水","继续用筷子搅拌至淡黄色糊状","锡纸盘放入空气炸锅的烤篮上，用 180 摄氏度烤 15 分钟","打开空气炸锅，小心取出锡纸盘，用筷子或勺子将蛋糕翻面","继续 180 摄氏度烤 8 分钟","取出即可食用"],"tips":"- 如果喜欢较甜的口感可以增加 10g 糖\n- 红柚果肉可以酌情添加，但每份最好不超过 40g 以免影响成品观感\n- 糊状指没有面粉疙瘩且整体颜色均匀\n- 刚出锅的锡纸盘比较烫，请用夹子夹取或使用湿抹布之类的隔热材料拿取","kcal":622.0,"difficulty":"★★★"},{"id":"htc-d23cfa9525fbb4e0","name":"胡萝卜甜糕","course":"snack","category":"甜品","path":"dishes/dessert/胡萝卜甜糕.md","ingredients":["胡萝卜（建议选用红色胡萝卜）","全脂牛奶","糖","酥油(Ghee)— 可用黄油替代","小豆蔻粉(Cardamom Powder)","腰果","杏仁","葡萄干","刨丝器","厚底锅"],"amountText":"每次制作前需要确定计划做几份。一份正好够 3-4 个人食用。\n\n每份：\n\n- 胡萝卜 500g（约 5-6 根中等大小）\n- 全脂牛奶 500ml\n- 糖 80g（可根据个人口味调整至 60g-100g）\n- 酥油 40g\n- 小豆蔻粉 3g\n- 腰果 15g\n- 杏仁 15g\n- 葡萄干 15g","steps":["将胡萝卜去皮，用刨丝器刨成细丝","在厚底锅中倒入酥油 20g（一半量），中火加热融化","放入胡萝卜丝，翻炒 3-5 分钟，直至*胡萝卜丝变软且散发香味*","倒入全脂牛奶 500ml，搅拌均匀","大火煮沸后转中小火，保持*缓慢沸腾*状态","持续翻搅 25-30 分钟，直至*牛奶几乎完全被胡萝卜吸收蒸发*（这是最关键的步骤，需要耐心且不断搅拌防止糊底）","当锅中几乎没有液体时，加入糖 80g，搅拌均匀","加糖后会重新出水，继续中小火翻炒 5-8 分钟，直至*水分再次蒸发*","加入剩余的酥油 20g 和小豆蔻粉 3g，翻炒 2 分钟","在另一个小锅中，用少量酥油将腰果、杏仁片和葡萄干分别炸至*金黄*（约 1 分钟），注意葡萄干会膨胀","将炸好的坚果和葡萄干的一半拌入胡萝卜甜糕中","盛盘，将剩余坚果和葡萄干撒在表面作为装饰"],"tips":"- 胡萝卜甜糕可以热吃也可以冷吃，两种风味各有特色。\n- 使用红色胡萝卜比橙色胡萝卜做出来的色泽更好看。\n- 如果想要更浓郁的口感，可以用淡奶油替代部分牛奶。\n- 密封冷藏可保存 4-5 天。食用前可用微波炉加热 1 分钟。\n- 这道甜品在印度几乎每个家庭都会做，是排灯节(Diwali)和婚礼上必不可少的甜品。","kcal":374.0,"difficulty":"★★★"},{"id":"htc-bc33bad07d07b35e","name":"芋泥雪媚娘","course":"snack","category":"甜品","path":"dishes/dessert/芋泥雪媚娘/芋泥雪媚娘.md","ingredients":["荔浦芋头（电商平台购买即可，实惠新鲜）","紫薯粉","牛奶","糯米粉","玉米淀粉","黄油","淡奶油","白砂糖","料理搅拌机（电动打蛋器也可以）","筛网","保鲜膜","白砂糖"],"amountText":"- 荔浦芋头 200g\n- 紫薯粉 3g\n- 牛奶 165g\n- 糯米粉 a 50g\n- 糯米粉 b 75g\n- 玉米淀粉 22g\n- 黄油 30g\n- 淡奶油（推荐安佳） 145g\n- 白砂糖 26g","steps":["芋头切块，大火煮熟至软（40 分钟即可），全部放入料理机","向内加入 30g 牛奶，25g 淡奶油，将其打成泥状","再向内加入 3g 紫薯粉，18g 白砂糖，继续搅拌打成细腻芋泥","取出另一个碗，加入全部糯米粉 b，22g 玉米淀粉，135g 牛奶，50g 白砂糖，混匀并过筛一遍，保鲜膜盖上并扎小洞，中火蒸半个小时","在蒸的过程中，将糯米粉 a 放入平底锅小火翻炒至微微发黄（即炒熟），作为手粉备用","将中火蒸完半小时的糯米牛奶混合物（果冻状）趁热加入黄油 30g，将黄油揉至面团完全吸收，然后放冰箱冷藏一小时","取出另一只碗，加入 120g 淡奶油，8g 白砂糖，打发至有纹路，装进裱花袋备用","取出冷藏后的面团，搓揉 5 分钟，分成 30g 一个，均匀撒上 2g 手粉防粘，擀成圆形，先挤上 5g 裱花奶油，然后放上 30g 芋泥，最后将面饼像包包子一样包起来（可以减去多余的皮）","包好后再均匀撒 2g 手粉防粘","重复以上两步直至原材料用光"],"tips":"- 制作时最好佩戴不粘手套\n- 制作完即可食用，不用再加热","kcal":160.0,"difficulty":"★★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E8%8A%8B%E6%B3%A5%E9%9B%AA%E5%AA%9A%E5%A8%98/%E8%8A%8B%E6%B3%A5%E9%9B%AA%E5%AA%9A%E5%A8%98%E6%88%90%E5%93%81.jpg"},{"id":"htc-91bc15e9352de9ea","name":"英式司康","course":"snack","category":"甜品","path":"dishes/dessert/英式司康/英式司康.md","ingredients":["无盐黄油（推荐品牌总统）","低筋面粉","糖","盐","泡打粉","鸡蛋","淡奶油","奶油奶酪（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 4-6 个人吃。\n\n每份：\n\n- 无盐黄油 40g\n- 低筋面粉 180g\n- 糖 30g\n- 盐 1g\n- 泡打粉 5g\n- 鸡蛋 1 个（约 50g）\n- 淡奶油 45g\n- 奶油奶酪 50g","steps":["鸡蛋打散，称量出 30g 蛋液放入干净容器中，放入全量淡奶油和奶油奶酪混合均匀。如果奶酪太硬可以水浴加热至大约 40 度再混合。","将低筋面粉，盐，糖，泡打粉放入干净容器中混合均匀","黄油切成小块，放入上一步的混合物中，用手将黄油捏入混合物中，呈粗玉米粉质地","将第一步的蛋奶混合液倒入上一步得到的粉油混合物种，搅拌均接近。叠压成均匀面团","面团放到案板上，擀成 1.5cm 厚的面片，用刀或者模具分切成合适的形状","用刷子蘸取剩余的 20g 鸡蛋液，刷在司康表面","烤箱预热 180 度，烤制 27 分钟"],"tips":"- 最简单的分切方案是擀成圆形面皮，用刀切成 6 个扇形","kcal":1197.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E8%8B%B1%E5%BC%8F%E5%8F%B8%E5%BA%B7/%E8%8B%B1%E5%BC%8F%E5%8F%B8%E5%BA%B7.png"},{"id":"htc-7047e23423f0ad9b","name":"草莓冰淇淋","course":"snack","category":"甜品","path":"dishes/dessert/草莓冰淇淋/草莓冰淇淋.md","ingredients":["加糖炼乳","草莓","重奶油","香草精","冰淇淋模具（可选）"],"amountText":"一份：\n\n- 草莓糖浆:\n- 草莓 500 克\n- 白砂糖 45 克\n- 香草精 1 克\n- 食盐 1 克\n- 冰淇淋底料:\n- 香草精 5 克\n- 食盐 1 克\n- 重奶油 6 克\n- 加糖炼乳 400 克","steps":["先做草莓糖浆。把草莓洗干净，去掉顶部叶子。将草莓切成 5mm 的小块。保留一半切碎的草莓，稍后折叠成冰淇淋。","将另一半切碎的草莓和糖一起放入酱汁锅中。用中火搅拌和烹饪，直到草莓释放液体并在锅中形成糖浆。","让草莓在糖浆中加热，不时搅拌，直到它们分解并变形，糖浆稍微变稠。","当糖浆保持分开 3秒钟 时，就已经准备好了。把糖浆从火上移开，加入香草和盐搅拌。将草莓糖浆放在一边冷却。","当糖浆冷却时，准备冰淇淋基料。在碗中加入甜炼乳、浓奶油、香草精和盐。使用手动搅拌器搅打混合物，直到它变得轻盈蓬松，并形成柔软的尖峰。","将保留的切碎的新鲜草莓折叠到冰淇淋底座中。将生过的冰淇淋底座转移到冷冻安全容器中。将冷却的草莓糖浆淋在冰淇淋上，然后轻轻地将其旋入混合物中。","盖上冰淇淋并冷冻 八小时 ，然后舀取和食用。"],"tips":"- 制作过程中注意安全，避免割/烫到手。","kcal":1653.0,"difficulty":"★★"},{"id":"htc-545e3a3e64c935de","name":"酸奶意式奶冻","course":"snack","category":"甜品","path":"dishes/dessert/酸奶意式奶冻/酸奶意式奶冻.md","ingredients":["淡奶油","糖","原味酸奶","吉利丁片","筛网"],"amountText":"每次制作前需要确定计划做几份。一份正好够 3-6 个人吃。\n\n每份：\n\n- 淡奶油 200g\n- 糖 40g\n- 原味酸奶 250g\n- 吉利丁片 6g","steps":["吉利丁片剪成小片，泡入冷水中","淡奶油和糖放入锅中，加热至 60 度","关火，吉利丁从水中取出，控干水份，加入热淡奶油中，搅拌均匀","淡奶油降温至 40 度，加入原味酸奶，搅拌均匀","将上述步骤得到的混合物过两遍筛网","分装入合适的容器，放入冰箱冷藏 4 小时以上"],"tips":"- 传统版本的意式奶冻只用淡奶油，且糖量更大，比较甜腻。此版本做了改良，吃起来负担更小。","kcal":1034.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E9%85%B8%E5%A5%B6%E6%84%8F%E5%BC%8F%E5%A5%B6%E5%86%BB/%E9%85%B8%E5%A5%B6%E6%84%8F%E5%BC%8F%E5%A5%B6%E5%86%BB.png"},{"id":"htc-0175adf06f5fdd01","name":"雪花酥","course":"snack","category":"甜品","path":"dishes/dessert/雪花酥/雪花酥.md","ingredients":["无盐黄油","棉花糖","全脂奶粉","混合坚果（三只松鼠每日坚果）","饼干（非夹心型饼干，推荐小奇福或购买使用雪花酥烘焙专用小饼干）"],"amountText":"每份：\n\n- 无盐黄油 20g\n- 棉花糖 75g\n- 全脂奶粉 40g\n- 混合坚果 60g\n- 饼干 75g","steps":["饼干超过一元硬币大小先切成小块","无盐黄油加入锅中，小火加热至无盐黄油完全融化","棉花糖加入锅中，使用刮刀搅拌，直至棉花糖融化并与无盐黄油均匀融合","20g 奶粉加入锅中，使用刮刀搅拌，奶粉与黄油棉花糖混合物搅拌均匀后立即关火","准备好的所有混合坚果与饼干趁热加入锅中，使用刮刀搅拌","搅拌到温度下降到手可以接触的温度后，戴上一次塑料手套，在锅中搓揉或者双手拿起拉扯，让饼干混合坚果与棉花糖黄油奶粉混合物分散均匀。","将上述步骤混合物压入模具中，边角压实，擀面杖擀平，未满的一边用手尽量压成直边","室温放凉，完全冷却后脱模，按照模具纹路切块，或切成自己喜欢的大小，撒上剩余奶粉，尽量使雪花酥每面都沾上奶粉"],"tips":"- 棉花糖加热时间越长，最后成品越硬\n- 参考资料：【一口小锅 十分钟搞定的网红草莓“雪花酥”-哔哩哔哩】","kcal":1313.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E9%9B%AA%E8%8A%B1%E9%85%A5/%E9%9B%AA%E8%8A%B1%E9%85%A5%E6%88%90%E5%93%81.jpg"},{"id":"htc-1282bbd3a9c9b164","name":"魔芋蛋糕","course":"snack","category":"甜品","path":"dishes/dessert/魔芋蛋糕/魔芋蛋糕.md","ingredients":["鸡蛋","赤藓糖醇","可可粉","魔芋粉","塔塔粉"],"amountText":"每份（9.25 × 5 × 1 英寸）：\n\n* 3 个鸡蛋\n* 赤藓糖醇 50g\n* 可可粉 10g\n* 魔芋粉 10g\n* 塔塔粉 1g","steps":["在准备蛋糕糊之前，可以开始预热烤箱至 350 ℉( 150 ℃)以节省时间","从冰箱中取出新鲜的鸡蛋","准备两个容器并擦干，分别盛放蛋清与蛋黄","对盛放蛋清的容器，可稍有水珠，但不能有任何油；盛放蛋黄的容器不能有水珠","打蛋，手工或利用分蛋器，将蛋清与蛋黄分离到两个容器中。","分离过程中蛋黄不能破碎，蛋清中不能混有任何蛋黄，否则会严重影响打发。（白色系带可进入蛋清，不影响）","（注意，不使用厨房机的情况下，盛放蛋清的容器也是打蛋的容器，为避免溢出，加入全部蛋清后不要超过容器的 1/8）","蛋清中加入 1g 塔塔粉","打蛋器高速，打发蛋白至*粗大气泡的状态*，加入 50g 赤藓糖醇","打蛋器中低速，打发蛋白至*干性发泡*的状态（提起打蛋器头，有短小直立的尖角；倒扣容器，蛋白可粘住容器不掉下来）","此时蛋白打发程度已符合要求\n打蛋器应尽量贴近容器底部，防止出现上面浮着的表层打发，底部仍然是液体的情况）","把分离的蛋黄加入打发的蛋清中，打蛋器中低速搅拌均匀","蛋清中加入 10g 可可粉和 10g 魔芋粉，先用餐刀翻拌，这是由于如果直接用打蛋器搅拌会造成粉末飞溅","翻拌手法是\n先用右手拿刮刀从搅拌盆中心插入面糊底部\n向 8 点钟方向刮去直到碰到盆壁，顺势舀起面糊提到空中，然后再移回盆中心将面糊放入盆内\n左手握住搅拌盆从 9 点钟方向转到 7 点钟方向，刚好旋转了 60 度，就完成了 1 次循环\n速度大约是 1 秒钟 2 下\n此方法出自《小岛老师的蛋糕教室》。用接地气的话说就是，像炒菜一样翻炒。","翻拌结束后，打蛋器低速搅拌均匀","模具铺好烘焙纸，贴合底部与内壁","将蛋糕糊倒入模具，然后用餐刀抹平，再然后震荡几下避免大气泡","烘烤 25 分钟","烤好后，戴好隔热手套取出","（可选） 将模具从高处落下，震出其中的热气","模具倒扣 10 分钟，使蛋糕冷却\n没有冷却的蛋糕立刻脱模会损伤蛋糕\n此操作可能会烫手，注意戴好隔热手套","脱模，餐刀切块食用"],"tips":"* 本食谱主要参考视频Keto Konjac Chocolate Cake｜生酮蛋糕\n* 打发蛋白等部分大幅借鉴戚风蛋糕制作流程","kcal":234.0,"difficulty":"★★★★"},{"id":"htc-43027c68c0009576","name":"龟苓膏","course":"snack","category":"甜品","path":"dishes/dessert/龟苓膏/龟苓膏.md","ingredients":["龟苓膏粉 25 克","冷水 120 毫升","开水 500 毫升","白砂糖 100 克","小锅","搅拌工具","模具或碗","---"],"amountText":"每次制作约可获得 3-4 小碗成品，适合 2-4 人食用。\n\n---","steps":["在锅中倒入龟苓膏粉 25 克与冷水 120 毫升，充分搅拌至无颗粒感。","在另一个容器中加入白砂糖 100 克，倒入沸水 500 毫升，搅拌至糖完全溶解。","将糖水缓慢倒入龟苓膏粉液中，立即搅拌均匀，避免结块。","将混合液体放入锅中，加热时保持中小火，并持续搅拌以防粘锅。","加热至液体变粘稠并开始冒小泡，即可关火。","快速将液体倒入模具中，自然冷却凝固。建议冷藏 1~2 小时后食用，口感更佳。","---"],"tips":"- 龟苓膏冷却过程中不可随意移动容器，否则可能影响成型。  \n- 加热时应避免使用大火，防止结块或糊底。  \n- 可根据个人口味添加蜂蜜、炼乳或水果食用。  \n- 不同品牌龟苓膏粉浓度略有差异，建议参照包装说明调整配比。\n\n---","kcal":129.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/dessert/%E9%BE%9F%E8%8B%93%E8%86%8F/%E9%BE%9F%E8%8B%93%E8%86%8F%E6%88%90%E5%93%81.jpg"},{"id":"htc-989ccdcae7af8a8f","name":"B52轰炸机","course":"snack","category":"饮品","path":"dishes/drink/B52轰炸机.md","ingredients":["甘露咖啡酒","爱尔兰百利甜酒","蓝天原味伏特加","吧勺","利口酒杯","打火机"],"amountText":"每份：\n\n- 甘露咖啡酒 10ml\n- 爱尔兰百利甜酒 10ml\n- 蓝天原味伏特加 10ml","steps":["在利口酒杯的最底层倒入甘露咖啡酒到 1/3 处。(10ml)","顺着吧勺缓缓倒入爱尔兰百利甜酒，也是 1/3 处 (10ml)。注意要慢，保证层次分明。（太快甜酒会和咖啡混合）","最后在上层倒入蓝天原味伏特加 （10ml)","用打火机热一下杯口","最后一步点火： 看到淡蓝色的小火苗了吗？"],"tips":"- 喝的时候，现在酒吧常用的方法是提供一个吸管，在火还燃烧的时候插入，然后快速全部吸入。\n- 由于吸管太细，其中氧气不足，所以火苗会灭掉，不必担心。这时候，会感到一股热辣顺着喉咙一直烈到胃，之后就是久久的咖啡奶油回甘。非常刺激又好喝。","kcal":80.0,"difficulty":"★★★"},{"id":"htc-b8b6c7d1722ec85d","name":"Mojito莫吉托","course":"snack","category":"饮品","path":"dishes/drink/Mojito莫吉托.md","ingredients":["打碎的冰块","冰镇苏打水","压汁器","海波杯","研杵"],"amountText":"每份：\n\n- 一块青柠（切成两个半块）\n- 五珠薄荷叶\n- 糖浆 20ml\n- 金色朗姆酒 45ml\n- 蓝天原味伏特加 10ml","steps":["将切成半块的青柠之一切成小块，放入海波杯，随后用研杵将其捣出汁；","用 3-4 珠薄荷叶沿着杯口涂抹，随后将其放入杯中；","加入 糖浆 20ml；","加入 金色朗姆酒 45ml；","将剩下的半块青柠压出汁水放入杯中；","轻轻搅拌，使砂糖/糖浆处于半融合状态；","将打碎的冰块放入杯中，直到占杯中 3/4；","加入冰镇苏打水直到刚好淹没碎冰；","旋转搅拌半分钟；","使用碎冰将海波杯补满；","将剩下的一株薄荷叶拍醒，插入碎冰，作装饰。"],"tips":"- 参考资料：【哔哩哔哩】莫吉托(Mojito)世界上最著名的经典鸡尾酒之一。","kcal":187.0,"difficulty":"★★★"},{"id":"htc-678acb8ed4c05c1b","name":"冬瓜茶","course":"snack","category":"饮品","path":"dishes/drink/冬瓜茶.md","ingredients":["冬瓜","冰糖","保鲜膜","过滤网","大锅"],"amountText":"每次制作前需要确定计划做几份。一份正好够 4-5 个人饮用。\n\n每份：\n\n- 冬瓜 1000g\n- 冰糖 300g","steps":["准备冬瓜：将冬瓜去皮，去籽，切成小块（每块不超过 4cm）。","加入冰糖：冬瓜加入冰糖，搅拌均匀，盖上保鲜膜放冰箱冷藏 2 小时以上。","煮冬瓜： 此时冬瓜出了很多水, 倒入锅中 大火煮开，然后转中小火慢慢熬制 1~2 个小时，中途多搅拌防止糊锅。","过滤冬瓜茶：使用过滤网将煮好的冬瓜茶液过滤，取出冬瓜块，只保留茶液。","冷却：将冬瓜茶液放凉后，倒入干净的容器中，放入冰箱冷藏即可。","享用: 熬好的冬瓜茶液是浓缩汁，根据个人喜好添加水或其他饮品，冷热皆宜。"],"tips":"- 口感调整：冰糖的用量可以调整，以达到个人喜好的甜度。\n- 保存方法：冷藏保存，建议 1 周内喝完。","kcal":296.0,"difficulty":"★★"},{"id":"htc-460b515020dec166","name":"冰粉","course":"snack","category":"饮品","path":"dishes/drink/冰粉/冰粉.md","ingredients":["冰粉籽 200g","过滤豆浆渣的纱布一块","凉白开 2000g","薄荷汁 10ml / 薄荷粉 10g","一次性透明塑料杯（可选）","遇水发光冰块（可选）"],"amountText":"每次制作前需要确定计划做几份。一份够 5 个人吃。\n\n每份：\n\n- 冰粉籽 200g\n- 凉白开 2000g\n- 薄荷汁 10ml / 薄荷粉 10g","steps":["将凉白开倒入盆中；","将冰粉籽全部用纱布包起来，开口处打结","将包好的冰粉籽放入凉白开中，在凉白开中用力揉搓 6 分钟","然后将凉白开放置 2.5 小时，即可成型","随后将石凉粉用勺子装进准备好的一次性透明塑料杯中，加入 10ml 薄荷汁或者 10g 薄荷粉（柠檬汁、山楂汁、桑椹汁也可），再放入遇水发光冰块，用勺子慢慢搅拌均匀"],"tips":"- 操作时，需要注意观察凉白开的颜色和粘度变化，如颜色过浅或者水不黏，则说明冰粉籽量不足，或者是揉搓力度和时间没有到位。","kcal":110.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E5%86%B0%E7%B2%89/%E7%9F%B3%E5%87%89%E7%B2%89%28%E5%86%B0%E7%B2%89%29%E6%88%90%E5%93%811.jpg"},{"id":"htc-b48ca1e354ea6391","name":"印度奶茶","course":"snack","category":"饮品","path":"dishes/drink/印度奶茶.md","ingredients":["红茶（CTC 红茶最佳，或阿萨姆红茶）","全脂牛奶","生姜","小豆蔻（绿色）","肉桂棒","丁香","黑胡椒粒","糖","小奶锅"],"amountText":"每次制作前需要确定计划做几份。\n\n每份（大约 200ml）：\n\n- 水 120ml\n- 全脂牛奶 120ml\n- 红茶 8g（约 2 茶匙）\n- 生姜 5g（约 1cm 一块），拍碎\n- 绿色小豆蔻 2 颗，拍开\n- 肉桂棒 1 小段（约 2cm）\n- 丁香 2 颗\n- 黑胡椒粒 2 颗，拍碎\n- 糖 10-15g（根据个人口味调整）","steps":["将生姜拍碎（不用切太碎，拍开即可释放姜汁）","将小豆蔻用刀背拍开，露出里面的籽","将黑胡椒粒拍碎","在小奶锅中倒入 120ml 水","放入拍碎的生姜、小豆蔻、肉桂棒、丁香、黑胡椒粒","大火煮沸后转小火，煮 2 分钟，让香料的味道充分释出","加入红茶 8g，继续小火煮 2 分钟，直至*茶汤颜色变深*","倒入全脂牛奶 120ml","中火加热，注意观察，当奶茶开始*冒泡上升*时立即转小火（牛奶极易溢出）","小火煮 2-3 分钟，期间可以将锅提起倒回（反复提拉 3-4 次），使茶汤与牛奶充分融合","加入糖，搅拌溶解","关火","用滤网过滤到茶盏中，去除茶叶和香料残渣","趁热饮用"],"tips":"- CTC 红茶（Crush, Tear, Curl 工艺制成）是印度奶茶的最佳选择，因为其颗粒细碎，能在短时间内释放浓厚的茶味。中国的祁门红茶或滇红也可以替代。\n- 牛奶和水的比例可以根据个人喜好调整。更浓的奶茶用牛奶多水少，更清爽的用水多牛奶少。\n- 生姜是印度奶茶的灵魂，不建议省略。\n- 印度人喜欢将奶茶煮得很甜，如果不习惯可以减少糖量。\n- 在印度，Chai 不仅是饮品，更是一种社交文化。朋友聚会、商务谈判、甚至初次见面，都从一份 Chai 开始。据统计印度每天消耗超过 10 亿份茶。\n- 印度街头奶茶摊(Chai Wala)通常使用陶土杯(Kulhad)盛茶，赋予茶汤一种独特的泥土芬芳。","kcal":135.0,"difficulty":"★★"},{"id":"htc-ffc03aba56cef358","name":"可乐桶","course":"snack","category":"饮品","path":"dishes/drink/可乐桶.md","ingredients":["原料","波旁威士忌","可口可乐","冰块","柠檬（可选，提升口感用）","工具","手动压汁器"],"amountText":"一杯分量，约 900 毫升（含冰）\n\n- 威士忌 100 毫升\n- 可口可乐 500 毫升\n- 柠檬 1 个\n- 冰块 300 克","steps":["柠檬的处理","将柠檬对半切（刀方向垂直于柠檬的头尾连线），并从其中的一半中切取一片柠檬备用","再次将柠檬对半切，将得到的 4 角柠檬用压汁器压出柠檬汁置于容器中备用","将挤压过的柠檬置于容器中备用","正式调配","选择一个杯子，建议使用容量在大约 1 升的大型玻璃杯或铁皮酒桶","将冰块和挤压过的柠檬入杯中（可根据个人喜好设计柠檬与冰块的摆放）","倒入 15 毫升柠檬汁（如果喜酸可以加多点或全加）","沿杯壁缓慢倒入可口可乐至距离杯口 3/4 处（控制可乐和威士忌的比例约在 5:1 ）","倒入威士忌直至满杯"],"tips":"可乐桶因冰块和可乐的口感掩盖了威士忌的酒味，因此不善酒力的人也容易在不知不觉中过量饮酒，请在保证个人与饮酒者的安全下调配。","kcal":450.0,"difficulty":"★★"},{"id":"htc-d18a2e8594150f59","name":"奇异果菠菜特调","course":"snack","category":"饮品","path":"dishes/drink/奇异果菠菜特调/奇异果菠菜特调.md","ingredients":["原料:\n奇异果\n苹果\n菠菜叶（ 2-5 片）\n水\n白砂糖","工具\n榨汁机"],"amountText":"- 饮用水 700ml\n- 奇异果 2 个\n- 苹果 1/2 个\n- 菠菜叶 4 叶\n- 白砂糖 12 克","steps":["将猕猴桃切成两半，每半再分四份小块","将苹果切丁","将菠菜叶去梗，只留叶子部分","将菠菜切碎","一起倒入榨汁机搅拌杯","注水","加入白砂糖","启动搅拌机，搅拌约 4 个 15 秒（每 15 秒停下看状态）"],"tips":"- 关于白砂糖的量：全糖为 12g，可根据个人情况在 0-12g 中调整\n- 本品是仿照宜家的奇异果菠菜汁自己研制的，没有宜家的好喝，但也不错\n- 欢迎改进！\n\n成品","kcal":184.0,"difficulty":"★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E5%A5%87%E5%BC%82%E6%9E%9C%E8%8F%A0%E8%8F%9C%E7%89%B9%E8%B0%83/kiwi-example.jpg"},{"id":"htc-ed29771026e7eed6","name":"奶茶","course":"snack","category":"饮品","path":"dishes/drink/奶茶.md","ingredients":["袋泡红茶（推荐立顿黄牌精选红茶）","全脂奶粉或淡奶","杯子，例如带刻度的杯子，陶瓷杯或保温杯"],"amountText":"每份：\n\n- 袋泡红茶 2 包（约 4g）\n- 奶粉 11-12g\n- 砂糖 5-7g","steps":["取袋泡红茶 2 包放入杯中，加入 180-200mL 沸水。","等待 20 - 30 分钟。","称取 11-12g 奶粉和 5-7g 砂糖，分别加入前一步骤得到的液体中。","搅拌均匀即可饮用。"],"tips":"- 加入沸水后，尽量保持杯子内部温暖，例如使用开口较小的杯子或盖上盖子。如果气温较低时，使用量杯量取可能导致沸水在冲入红茶前冷却，则可以不使用量杯量取而直接估计其体积。\n- 等待时间结束后可提起或搅动茶包以使冲泡更加均匀。","kcal":81.0,"difficulty":"★★"},{"id":"htc-e403ba22275a0439","name":"杨枝甘露","course":"snack","category":"饮品","path":"dishes/drink/杨枝甘露.md","ingredients":["杯子","水果刀","牛奶","冰块","调理机/果汁机"],"amountText":"每份：\n\n- 奇亚籽 24g\n- 牛奶 50ml\n- 冰块 2 小块\n- 芒果 1 粒\n- 葡萄柚 1/2 粒\n- 椰奶 150ml\n\n点缀:\n\n- 切丝芒果干 （可选）\n- 切丝柳橙干 （可选）","steps":["奇亚籽泡牛奶 10 分钟。","泡籽之时，把半粒芒果、葡萄柚去皮切丁，放入杯中。","半粒芒果切小块放入调理机加冰块、椰奶打成泥。","倒入杯中，放上点缀材料（如有）。","一边享用一边写代码！！"],"tips":"","kcal":661.0,"difficulty":"★★"},{"id":"htc-378f9d2c3a565ff2","name":"柠檬水","course":"snack","category":"饮品","path":"dishes/drink/柠檬水/柠檬水.md","ingredients":["原料\n柠檬\n果蜜\n冰（可选）","工具\n雪克杯"],"amountText":"一杯分量，约 500 毫升\n\n- 柠檬 40~45 克\n- 果蜜 40~45 克\n- 冰几块（可选）","steps":["称 40~45 克柠檬，放入雪克杯中","雪克杯盖盖子锤大约 10 次","加入果蜜 40~45 克","补水","摇晃均匀","最后根据喜好加冰"],"tips":"- 参考资料：柠檬水教程","kcal":141.0,"difficulty":"★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E6%9F%A0%E6%AA%AC%E6%B0%B4/%E6%9F%A0%E6%AA%AC%E6%B0%B4.jpg"},{"id":"htc-91c84c26992872ca","name":"泰国手标红茶","course":"snack","category":"饮品","path":"dishes/drink/泰国手标红茶/泰国手标红茶.md","ingredients":["水","茶粉","炼乳","白糖","牛奶","克称","带刻度容器","港式奶茶过滤袋"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人吃。\n\n每份：\n\n- 水(600cc)\n- 茶粉(20g)\n- 白糖(24g)\n- 牛奶(18ml)\n- 炼乳(24g)","steps":["600cc 水大火烧开","在过滤袋中装入 20g 茶粉，开水倒入过滤袋中，过滤 20 遍","使用克称量取 24g 炼乳、24g 白糖和 18ml 牛奶放入 1000ml 以上的水壶中","将过滤好的茶水倒入水壶中搅拌，直到白糖融化","将水壶放到冰箱 4 小时以上","喝前可以加 6-8 颗冰块"],"tips":"","kcal":185.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E6%B3%B0%E5%9B%BD%E6%89%8B%E6%A0%87%E7%BA%A2%E8%8C%B6/%E6%B3%B0%E5%9B%BD%E6%89%8B%E6%A0%87%E7%BA%A2%E8%8C%B6.jpg"},{"id":"htc-b261aa97c4abb8ab","name":"海边落日","course":"snack","category":"饮品","path":"dishes/drink/海边落日/海边落日.md","ingredients":["原料","红石榴糖浆","NFC 橙汁","苏打水","白朗姆","蓝橙力娇酒","柠檬汁","冰块","柠檬","工具","大号的玻璃杯","搅拌棒","量酒器","调酒杯","吸管","水果刀"],"amountText":"一杯分量（含冰）\n\n- 红石榴糖浆 15ml\n- 橙汁 35~50ml\n- 苏打水 50ml\n- 白朗姆 30ml\n- 蓝橙力娇酒 15ml\n- 柠檬汁 15ml\n- 大冰块差不多就行\n- 柠檬 1 片","steps":["柠檬的处理","柠檬洗净切出一片","正式调配","选择一个杯子，建议使用容量在 350~400 毫升的透明玻璃杯","放入大冰块，用搅拌棒搅拌冰杯","加入红石榴糖浆","让橙汁沿搅拌棒导入酒杯，到就被一半就行","轻轻搅拌半圈","倒入苏打水","拿出调酒杯，加入白朗姆 + 蓝橙力娇酒 + 柠檬汁 + 冰块。然后 shake，shake","轻轻倒入酒杯中","插上柠檬和吸管"],"tips":"成品","kcal":173.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E6%B5%B7%E8%BE%B9%E8%90%BD%E6%97%A5/%E6%B5%B7%E8%BE%B9%E8%90%BD%E6%97%A5.jpg"},{"id":"htc-3a181639cf9138dd","name":"牛油果拉西","course":"snack","category":"饮品","path":"dishes/drink/牛油果拉西.md","ingredients":["原味酸奶 (Plain yogurt)","熟透的牛油果","蜂蜜","冷牛奶","小豆蔻粉（可选）","薄荷叶或坚果碎（可选，用于装饰）","搅拌机（破壁机/榨汁机）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人饮用。\n\n每份：\n\n- 原味酸奶 120 ml\n- 熟透的牛油果 1 个\n- 蜂蜜 1 汤匙（可根据口味增减）\n- 冷牛奶 60 ml\n- 小豆蔻粉 1 撮（可选）","steps":["将牛油果对半切开，去核，剥去外皮，将果肉切成小块备用。","在搅拌机中加入 120ml 原味酸奶、切好的牛油果块、1 汤匙蜂蜜以及 60ml 冷牛奶。","（可选）加入一小撮小豆蔻粉以增加独特风味。","启动搅拌机，搅拌大约 1 分钟直至液体变得完全顺滑和浓郁。","将打好的饮品倒入杯中。","（可选）在表面放上几片薄荷叶或撒上 5g 切碎的坚果作为装饰。"],"tips":"- 牛油果必须选择熟透的，这样才能保证饮品的绵密口感和颜色。\n- 如果喜欢更冰凉的口感，可以适当减少一点牛奶，加入几块冰块一起搅拌。","kcal":392.0,"difficulty":"★"},{"id":"htc-30eafb2f0a661bd1","name":"百香果橙子特调","course":"snack","category":"饮品","path":"dishes/drink/百香果橙子特调/百香果橙子特调.md","ingredients":["原料:\n百香果\n橙子\n茉莉绿茶茶叶/苏打气泡水二选一\n白砂糖\n冰块\n蜂蜜（可选）\n薄荷叶或其他绿叶（可选，装饰使用）","工具\n手动压汁器"],"amountText":"- 基于茉莉绿茶版本准备，一杯分量，约 380 毫升\n  - 橙子 1 个（约 200 克，拳头大小）\n  - 茉莉绿茶茶叶 3~6 克\n  - 开水 150 毫升\n  - 冰块 160 克以上\n\n- 腌制百香果部分（因为量小不好配置，这里是两次的分量）\n  - 百香果 3 个\n  - 白砂糖 30 克\n  - 蜂蜜 10 克（如果没有可以用 5 克白砂糖代替）","steps":["百香果腌制（因为量小不好配置，这里是两次的分量）\n将三个百香果的果肉取出来（里面的汁也不能放过），置于容器中\n称量 30 克白砂糖放入\n称量 10 克蜂蜜放入（如果没有可以用 5 克白砂糖代替）\n搅拌均匀\n容器保鲜膜封口，放入冰箱中进行 12~24 小时的腌制","茉莉绿茶调配（推荐比例=>茶 : 水 : 冰 = 1~2 : 50 : 30）\n称量 3~6 克茶叶置于容器，加入 150 毫升开水，泡 6 分钟\n往泡好的绿茶中放入 90 克冰块冷却，可搅拌加速冷却\n待冰块消失后，将茶叶过滤得到茉莉绿茶茶水约 240 毫升","橙子的处理（可在泡茶期间处理）\n将橙子对半切（刀方向垂直于橙子的头尾连线），并从其中的一半中切取一片橙子备用\n再次将橙子对半切，将得到的 4 角橙子用压汁器压出橙汁置于容器中备用","正式调配\n选择一个杯子，建议使用容量在 350~400 毫升的透明玻璃杯\n将 70 克冰块放置在杯底，并将所有橙汁倒入\n将之前准备的一片橙子贴杯内壁放置\n将一次分量的腌制百香果浇在冰上\n缓慢注入茉莉绿茶直至满杯，便于分层\n在液面放置好装饰用的绿叶（可选）","搅拌均匀后享用"],"tips":"如果缺少或不喜欢茉莉绿茶，可以使用苏打气泡水代替，免去茉莉绿茶的调配流程","kcal":173.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E7%99%BE%E9%A6%99%E6%9E%9C%E6%A9%99%E5%AD%90%E7%89%B9%E8%B0%83/tea-version.jpg"},{"id":"htc-677f373658d27bf3","name":"砂糖椰子冰沙","course":"snack","category":"饮品","path":"dishes/drink/砂糖椰子冰沙/砂糖椰子冰沙.md","ingredients":["瓶装椰汁（瓶口较大为佳）","咖啡调糖（黄色粗粒）"],"amountText":"冰沙最佳份量通常与融化速度有关，300g 在零下 18 度制成的冰沙在室温下通常可维持 30 分钟。\n\n每份：\n\n- 瓶装椰子汁 500ml\n- 咖啡调糖 10g（两包太古咖啡调糖）\n- 坚果碎（可选）","steps":["500ml 瓶装椰汁倒掉 200ml，立刻拧紧瓶盖。","将这瓶椰汁放入冰箱冷冻区并冷冻 10 小时以上。","将这瓶椰汁取出，若确认瓶中椰汁已彻底冻结，则在墙角、椅背、桌角等坚硬表面上用力抽打。（请务必确认表面不会因此受到损伤）","当抽打到冻结椰汁变成冰沙状态，打开瓶盖倒出冰沙。","在冰沙表面均匀撒上咖啡调糖或坚果碎。","完成"],"tips":"- 在以上步骤中，瓶装椰汁可以提前冰冻，但是不宜超过 7 天，否则有变质风险。","kcal":231.0,"difficulty":"★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E7%A0%82%E7%B3%96%E6%A4%B0%E5%AD%90%E5%86%B0%E6%B2%99/%E7%A0%82%E7%B3%96%E6%A4%B0%E5%AD%90%E5%86%B0%E6%B2%99-1.jpg"},{"id":"htc-11368a20c31b46c4","name":"耙耙柑茶","course":"snack","category":"饮品","path":"dishes/drink/耙耙柑茶/耙耙柑茶.md","ingredients":["原料:\n耙耙柑（替换物请看附加内容）\n茉莉绿茶\n冰块\n蔗糖糖浆（可选）","工具\n搅拌机"],"amountText":"一杯分量，约 300 毫升\n\n- 耙耙柑 1~2 个（200 克以上）\n- 茉莉绿茶 2~4 克\n- 冰块 60 克\n- 1 : 1 蔗糖糖浆 10 克（可选）","steps":["茉莉绿茶调配（推荐比例=>茶 : 水 : 冰 = 1~2 : 50 : 30）\n称量 2~4 克茶叶置于容器，加入 100 毫升开水，泡 6 分钟\n往泡好的绿茶中放入 60 克冰块冷却，可搅拌加速冷却\n待冰块消失后，将茶叶过滤得到茉莉绿茶茶水约 160 毫升","正式调配\n选择一个杯子，建议使用容量在大约 300 毫升的透明玻璃杯\n取出耙耙柑的肉瓣，并将外皮剥去，取得果肉\n取 130 克果肉和 130 毫升茉莉绿茶放入搅拌机中\n倒入 10 克蔗糖糖浆（可选，如果喜甜可放）\n封盖启动搅拌机，搅拌 20 秒后将搅拌产物倒入杯中\n取一点果肉撕碎撒在液面上","开始享受"],"tips":"- 耙耙柑可以用其他容易分离果肉的柑橘替代，比如丑橘\n- 果肉和茶水比例为 1 : 1，如果需要配置更大的分量，可按比例提升用量","kcal":81.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E8%80%99%E8%80%99%E6%9F%91%E8%8C%B6/citrus-tea.jpg"},{"id":"htc-cb3741f4d29d165f","name":"菠萝咖啡特调","course":"snack","category":"饮品","path":"dishes/drink/菠萝咖啡特调/菠萝咖啡特调.md","ingredients":["咖啡液（推荐浓缩或者冷萃）","菠萝汁（鲜榨或者 nfc）","冰块","苏打水","奶油","牛奶","糖","海盐（可选）","朗姆酒 （可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人吃。\n\n每份：\n\n- 咖啡液 30ml\n- 菠萝汁 60ml\n- 冰块 50g\n- 苏打水 30ml\n- 奶油 30ml\n- 牛奶 10ml\n- 糖 8g\n- 海盐 0.5g\n- 朗姆酒 5ml","steps":["杯子里依次加入冰块，咖啡液，菠萝汁和苏打水","奶油加糖打发至湿性发泡，加入朗姆酒和牛奶均匀只有流动性","在第一部混合液上方倒入奶油","奶油顶面撒上海盐"],"tips":"- 咖啡液建议选用花果风味，浓缩可以用中烘豆，冷萃可以用普通水洗或者日晒\n- 倒入奶油时，高度尽量放低，让奶油能均匀漂浮在饮料表面形成奶盖\n- 用新鲜的咖啡液和菠萝汁能大大提升整体风味口感","kcal":180.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E8%8F%A0%E8%90%9D%E5%92%96%E5%95%A1%E7%89%B9%E8%B0%83/%E8%8F%A0%E8%90%9D%E5%92%96%E5%95%A1%E7%89%B9%E8%B0%83.png"},{"id":"htc-4633664c062d3650","name":"酒酿醪糟","course":"snack","category":"饮品","path":"dishes/drink/酒酿醪糟/酒酿醪糟.md","ingredients":["糯米 800g（推荐使用圆糯米）","安琪甜酒曲一包 (8g)（虽然按比例为每 1000g 糯米用 3g，但多放酒曲能提高成功概率）","清水 720g + 600g（720 克用于蒸饭，后 500g 用于发酵）","蒸锅（电饭煲即可）","温度计（可选但推荐）","干净密封玻璃或陶瓷容器 1 个"],"amountText":"本菜谱为 1 份，可供 6～8 人食用。","steps":["将 800g 糯米淘洗干净放入电饭煲，加入 720g 清水选择蒸饭模式","蒸熟后将米饭倒出摊凉，使用干净的工具将其摊至 30°C （用温度计测量为宜，体感温热但不烫手）","将 8g 安琪甜酒曲用 20ml 温水（约 30°C）化开，均匀撒在糯米饭中，同时翻拌均匀","向糯米饭中加入 600g 清水帮助酒曲翻拌均匀。静置 2-3 分钟后发现糯米饭吸饱水分。这次加水可以让酒酿首次发酵便汤汁丰富","用擀面杖在糯米饭中央挖一个小洞（便于出酒）","将混合好的米饭装入干净容器中，轻轻压平表面，盖上盖子或保鲜膜密封好","放置于 28 ～ 32°C 环境下发酵 24 ～ 48 小时。发酵期间不可剧烈摇晃或移动","发酵成功标准为：中间凹槽有透明酒液渗出，整体略带酒香，无异味、不酸败","发酵结束后可立即冷藏保存（过程中可以加入桂花），每次食用用干净工具取出，可冷藏保存 7 ～ 10 天","可以继续二次发酵，加入 500ml 清水增加酒酿产量（800g 水以内即可）","酒酿会一直持续发酵。如果想停止发酵，可以上锅蒸 10 分钟杀菌，或放入冰箱冷藏","将 800g 糯米淘洗干净，倒入清水中浸泡 6 ～ 8 小时（冬季建议泡 8 ～ 10 小时），泡至米粒饱满","沥干糯米，放入蒸布中，隔水蒸 40 ～ 60 分钟。每 20 分钟打开锅盖翻动一次确保蒸熟均匀","蒸熟后将米饭倒出摊凉，加入酒曲，后续步骤同上","当然，酒酿老手可以随意尝试不同米搭配。可以替换 20%的糯米为小米、燕麦、黄米、血糯米等"],"tips":"- 发酵温度至关重要，低温会发酵缓慢或失败，高温会杀死酒曲\n- 发酵失败常见原因：温度过高、米饭太热时拌入酒曲、容器未清洁干净或进水进油\n- 可搭配汤圆、蛋花、枸杞等加热食用，但注意不要煮沸时间过长以免酒香散失\n- 酒酿汁可用于制作酒酿米糕、酒酿饼等，还可以用作调料为肥牛饭、照烧汁增添风味","kcal":420.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E9%85%92%E9%85%BF%E9%86%AA%E7%B3%9F/%E9%85%92%E9%85%BF%E9%86%AA%E7%B3%9F.jpeg"},{"id":"htc-d20888ebc3bf92ff","name":"酸梅汤","course":"snack","category":"饮品","path":"dishes/drink/酸梅汤/酸梅汤.md","ingredients":["水","乌枣","乌梅","山楂片（生）","黄冰糖","甘草","陈皮","红豆蔻","干桂花"],"amountText":"- 两升水\n- 乌枣 25 克\n- 乌梅 25g\n- 黄冰糖 100 克\n- 山楂片 30 克\n- 甘草 2 克\n- 陈皮 4 克\n- 红豆蔻 1 克\n- 干桂花 3 克\n\n上述所有用量可以等比例增加或减小。","steps":["冲洗材料（干桂花和冰糖除外）， 1.5 升水常温浸泡两小时以上（干桂花和冰糖除外）","开中大火煮沸，盖盖，转小火煮 40 分钟，为头煎","将冰糖放入盆内，再将沥好用材的头汤趁热倒入，搅拌至冰糖融化。","药材重新装回锅内再 600 毫升的水，开大火煮沸，盖盖，转中火，再煮 20 分钟为二煎","最后将二煎和冰糖水趁热混合为成品。在成品 60-70℃加入干桂花（不要超过 80℃）加盖晾凉再放入冰箱冷藏 3 小时以上。","饮用时记得将干桂花沥出。如饮茶般细啜，冰凉振齿，酸醒人、甜适度，滋味丰满而悠长"],"tips":"放入冰箱冷藏后再饮用效果更佳。","kcal":359.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E9%85%B8%E6%A2%85%E6%B1%A4/imges/sour_plum_soup.jpg"},{"id":"htc-342d514cbf79a116","name":"酸梅汤（半成品加工）","course":"snack","category":"饮品","path":"dishes/drink/酸梅汤（半成品加工）.md","ingredients":["酸梅晶固体饮料","方糖（可选）","北京二锅头酒（可选）"],"amountText":"- 饮用水 1177 克\n- 酸梅晶固体饮料 120 克\n- 方糖 9 克\n- 北京二锅头酒 48 克\n\n上述所有用量可以等比例增加或减小。","steps":["取饮用水 1177 克。","放入酸梅晶固体饮料 60 克，使用汤匙顺时针搅拌 50 圈。","再放入剩下 60 克酸梅晶固体饮料，再次使用汤匙顺时针搅拌 50 圈。","放入 9 克的方糖，使用汤匙顺时针搅拌 100 圈。","放入北京二锅头酒 48 克，用汤匙顺时针搅拌 30 圈。"],"tips":"如果没有准备方糖或北京二锅头，可以省略操作中的第 4 步或第 5 步。\n\n放入冰箱冷藏后再饮用效果更佳。\n\n饮酒请勿驾车。","kcal":603.0,"difficulty":"★"},{"id":"htc-4f64350b4de56e6b","name":"金汤力","course":"snack","category":"饮品","path":"dishes/drink/金汤力/金汤力.md","ingredients":["原料","金酒","汤力水气泡水","柠檬","冰块","新鲜绿叶（可选，装饰用）","工具","手动压汁器"],"amountText":"一杯分量，约 350 毫升（含冰）\n\n- 金酒 30~40 毫升\n- 汤力水气泡水 1 罐\n- 柠檬 1 个\n- 冰块 100 克","steps":["柠檬的处理","将柠檬对半切（刀方向垂直于柠檬的头尾连线），并从其中的一半中切取一片柠檬备用","再次将柠檬对半切，将得到的 4 角柠檬用压汁器压出柠檬汁置于容器中备用","正式调配","选择一个杯子，建议使用容量在 350~400 毫升的透明玻璃杯","将 100 克冰块放置在杯底","倒入 30~40 毫升金酒","倒入 15 毫升柠檬汁（如果喜酸可以加多点或全加）","用勺子搅拌均匀","将之前准备的一片柠檬放置好","缓慢沿杯壁注入汤力水直至满杯（不要倒在冰上，避免起泡流失）","用勺子轻轻上下提拉将液体搅拌均匀（不要旋转搅拌，避免起泡流失）","在液面放置好装饰用的绿叶（可选）"],"tips":"成品","kcal":205.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E9%87%91%E6%B1%A4%E5%8A%9B/gin-tonic.jpg"},{"id":"htc-efd96f40d1be05ac","name":"金菲士","course":"snack","category":"饮品","path":"dishes/drink/金菲士/金菲士.md","ingredients":["原料","金酒","苏打气泡水","柠檬","蔗糖糖浆","冰块","新鲜绿叶（可选，装饰用）","工具","手动压汁器","雪克瓶（可选）"],"amountText":"一杯分量，约 350 毫升（含冰）\n\n- 金酒 30~40 毫升\n- 苏打气泡水 1 罐\n- 柠檬 1 个\n- 1 : 1 蔗糖糖浆 30~40 克\n- 冰块 100 克","steps":["柠檬的处理","将柠檬对半切（刀方向垂直于柠檬的头尾连线），并从其中的一半中切取一片柠檬备用","再次将柠檬对半切，将得到的 4 角柠檬用压汁器压出柠檬汁置于容器中备用","正式调配（无雪克瓶）","选择一个杯子，建议使用容量在 350~400 毫升的透明玻璃杯","将 100 克冰块放置在杯底","倒入 30~40 毫升金酒","倒入 20 毫升柠檬汁（如果喜酸可以加多点或全加）","倒入 30~40 克蔗糖糖浆","用勺子搅拌均匀","将之前准备的一片柠檬放置好","缓慢沿杯壁注入苏打气泡水直至满杯（不要倒在冰上，避免起泡流失）","用勺子轻轻上下提拉将液体搅拌均匀（不要旋转搅拌，避免起泡流失）","在液面放置好装饰用的绿叶（可选）","如果有雪克瓶，可以将以上步骤 2~6 替换为以下步骤","将冰块、金酒、柠檬汁、蔗糖糖浆倒入雪克瓶，雪克均匀","将充分雪克的产物倒到杯子中（如果里面的冰太碎了，可以选择过滤其中的冰，重新往杯中补充冰块）"],"tips":"成品","kcal":150.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/drink/%E9%87%91%E8%8F%B2%E5%A3%AB/gin-fizz.jpg"},{"id":"htc-45ad36b6133c9eea","name":"长岛冰茶","course":"snack","category":"饮品","path":"dishes/drink/长岛冰茶.md","ingredients":["金酒","龙舌兰酒","伏特加","白朗姆酒","橙味甜酒","柠檬","枫糖浆","可乐","冰块","高球杯（容量 300ml）"],"amountText":"一杯分量，约 300ml（含冰）：\n\n- 金酒 15ml\n- 龙舌兰酒 15ml\n- 伏特加 15ml\n- 白朗姆酒 15ml\n- 橙味甜酒 15ml\n- 柠檬汁 30ml\n- 枫糖浆 20ml\n- 可乐 75ml\n- 柠檬 1 个\n- 冰块 100 克","steps":["柠檬对半切，挤出 30ml 柠檬汁至杯中；","依次向杯中加入：\n15ml 金酒，\n15ml 龙舌兰酒，\n15ml 伏特加，\n15ml 白朗姆酒，\n15ml 橙味甜酒；","向杯中缓慢倒入 20ml 枫糖浆，边倒边搅拌；","向杯中加入 75ml 可乐；","向杯中加入冰块直至满杯；","轻轻搅拌 20 秒；","开始享用."],"tips":"长岛冰茶，不含茶却有着冰茶的口感，是一种有着较高酒精度（约 15%），但口感柔和易于接受的鸡尾酒。\n\n参考资料：国际调酒师协会：长岛冰茶","kcal":281.0,"difficulty":"★★"},{"id":"htc-e2015e2e0cc1c5e7","name":"乡村啤酒鸭","course":"main","category":"荤菜","path":"dishes/meat_dish/乡村啤酒鸭.md","ingredients":["鸭肉","啤酒","32 厘米以上的炒锅一个(锅太小难炒","青椒","红椒","大蒜","生姜","小米椒","蒜苗","大葱","草果","桂皮","八角","香叶","干辣椒"],"amountText":"- 鸭肉（半只,1 kg,让市场老板剁成小块）\n- 啤酒 1000 ml （可以买 500 ml 的罐装啤酒两瓶）\n- 青椒 2 条，红椒 1 条 （ 长度 10 厘米到 15 厘米 之间都可以）（切段 或者切片都可以， 2 厘米一段）\n\n### 辅料\n\n- 大蒜 4 颗 ,拍散备用\n- 生姜 3 厘米长，拍散备用\n- 小米辣 3 颗，切两段即可(不吃辣的可以不用\n- 蒜苗 2 根 切段备用\n- 大葱 2 根  1 根切段,1 根备用\n\n### 香料\n\n- 草果 两颗，拍散去仔备用\n- 桂皮 4 厘米一小片\n- 八角 3 颗\n- 香叶 3 片\n- 干辣椒 6 条 (不吃辣可以不用","steps":["鸭肉清洗一遍放进锅中","加清水淹没鸭肉","加 20 ml 料酒","加备用的 1 根 大葱","加生姜 ,拍散的 2 厘米","开火烧滚","捞出浮沫","鸭肉捞出，清水洗干净备用","锅清洗干净烧热，加 60ml 的花生油","油温到 60 度的时候，加一把花椒（ 30 颗）","加鸭肉翻炒 4 分钟\n2 分钟后加入所有的香料\n3 分钟的时候加入所有的料头（生姜，大蒜，小米辣）","加入 1000 ml 的啤酒","烧鸭肉 30 分钟\n10 分钟的时候加 盐 （3 克） 生抽( 10 ml ) 老抽( 5 ml)\n20 分钟 加入所有的辅料 （青椒和红椒段）\n29 分钟加入 蒜苗段 和 大葱段\n翻炒 1 分钟","出锅"],"tips":"- 操作时，需要注意观察沸腾的水位线，如发现低于 2/3 的食材应加热水或者加啤酒。\n\n- 厨师长：用土灶烧“乡村啤酒鸭”，味道安逸得不摆了","kcal":1324.0,"difficulty":"★★★★"},{"id":"htc-cd64270612fa1da8","name":"农家一碗香","course":"main","category":"荤菜","path":"dishes/meat_dish/农家一碗香/农家一碗香.md","ingredients":["猪肉（推荐五花肉）","青椒","蒜片","豆瓣酱","酱油","小米椒","白糖","姜片"],"amountText":"每次制作前需要确定计划做几份。这里一份够 1~2 个人吃。\n\n+ 猪肉 250g\n+ 青椒 3 个\n+ 蒜片 2 片\n+ 豆瓣酱 10g\n+ 小米椒 1 个\n+ 白糖 5g\n+ 酱油 15ml\n+ 姜 2 片","steps":["备菜阶段：将猪肉切片，最好把肥瘦分开放。同时要把青椒和小米辣切成段，蒜片用刀背拍成末，姜切成丝。鸡蛋打到小碗中，用筷子打散。","备好菜，就可正式煮菜了。先将油倒入锅中，锅中开小火，油热后将蛋液倒入锅中，将鸡蛋炒散，炒至断生即可，放回小碗中备用。","将锅中继续加一点油，开小火，锅热后将之前切的肥猪肉倒入锅中逼出猪油。","肥肉出现金黄色的时候，加大火力到中火，将瘦肉一起放入锅中翻炒。","瘦肉全部炒至变色的时候加入备好的姜丝、蒜末和豆瓣酱翻炒均匀给猪肉上色。","放入青红椒、炒至断生的鸡蛋后加入酱油和白糖，继续将它们翻炒到青椒微微断生，保持青椒清脆口感。","出锅上菜！"],"tips":"+ 如果第一次炒鸡蛋的时候放的油太多，炒猪肉的时候可以视情况不加油。\n+ 参考资料下厨房","kcal":1638.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%86%9C%E5%AE%B6%E4%B8%80%E7%A2%97%E9%A6%99/%E5%86%9C%E5%AE%B6%E4%B8%80%E7%A2%97%E9%A6%99%E6%88%90%E5%93%81.jpg"},{"id":"htc-75dec508093166f9","name":"冬瓜桑拿鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/冬瓜桑拿鸡.md","ingredients":["鸡肉","姜丝","生抽","蚝油","盐","食用油","冬瓜","虫草花"],"amountText":"每份（一份恰好够 2 人食用）：\n\n- 鸡肉 400 g（切块）\n- 冬瓜 300 g（切薄片）\n- 虫草花 30 g（提前冲洗泡软）\n- 姜丝 10 g\n- 生抽 15 ml\n- 蚝油 10 g\n- 盐 3 g\n- 食用油 10 ml","steps":["鸡切块，加姜丝、生抽、蚝油、盐、食用油，揉搓均匀后腌制 20 分钟","冬瓜切薄片铺在盘子底部","再铺一层泡好的虫草花","把腌好的鸡肉铺在虫草花上面","水烧开后放入蒸锅，上汽后蒸 15 分钟，出锅即可"],"tips":"- 冬瓜切薄片铺底更容易蒸熟入味，垫在底下还能吸满鸡汤的鲜味\n- 虫草花提前冲洗泡软，铺在冬瓜和鸡肉之间，让鲜味上下渗透","kcal":680.0,"difficulty":"★★"},{"id":"htc-40e28313bc713fcc","name":"冬瓜酿肉","course":"main","category":"荤菜","path":"dishes/meat_dish/冬瓜酿肉/冬瓜酿肉.md","ingredients":["冬瓜","猪肉末","鸡蛋","葱","葱姜末","胡椒粉","生抽","淀粉"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 猪肉末 300g\n- 鸡蛋 1 个（可选,不习惯的人可能会有点腥）\n- 冬瓜 200g\n- 葱花（一根,约 20g）\n- 胡椒粉 5g\n- 生抽 10ml\n- 淀粉 5g\n- 水淀粉 25g（淀粉 25g,水 50ml）\n- 葱姜末（姜 3-4 片约 30g, 取上面一根葱花中的葱白部分即可）\n- 盐 20g","steps":["冬瓜去皮，切成 25cm 长 3cm 厚的片","将切好的冬瓜放入碗中，放入 15g 盐，将冬瓜抹匀，放置 10 分钟","放置冬瓜的同时，换个碗放入肉末，葱姜末， 5g 盐，淀粉 5g，胡椒粉，生抽，胡椒粉","使用筷子在肉末中进行顺时针搅拌，搅拌到食材颜色没有明显对比（约 2 分钟）","将腌制好的冬瓜（会变软）使用清水洗三遍","拿出 1 片冬瓜片卷起来，并把肉塞进去","放入碟子中摆到碟子的边缘","打入 1 个鸡蛋到中间圆圈处","放入普通铁锅中水烧开后，蒸 15 分钟，盖上锅盖","开盖，取出蒸好的冬瓜酿肉","将冬瓜酿肉碟子的水倒入锅中，放入水淀粉，加入 50ml 清水倒入锅中烧开","淋到冬瓜酿肉上"],"tips":"- 操作时，拿出冬瓜酿肉时注意碟子很烫，小心操作。\n- 参考资料：b站视频","kcal":578.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%86%AC%E7%93%9C%E9%85%BF%E8%82%89/%E5%86%AC%E7%93%9C%E9%85%BF%E8%82%89%E6%88%90%E5%93%81.jpg"},{"id":"htc-50cf74d8dc74aa7a","name":"冷吃兔","course":"main","category":"荤菜","path":"dishes/meat_dish/冷吃兔.md","ingredients":["兔肉","盐","味精","蚝油","料酒","蒜","姜","小葱/大葱/洋葱","干辣椒","青花椒","八角","桂皮","香叶","山奈","白蔻","小茴香","白芝麻"],"amountText":"- 盐量 = 兔肉斤数 * 2 克\n- 味精量 = 兔肉斤数 * 1 克\n- 蚝油量 = 兔肉斤数 * 5 克\n- 料酒量 = 兔肉斤数 * 10 克\n- 油量 = 兔肉斤数 * 0.9 ～ 1 升\n- 蒜量 = 兔肉斤数 * 二分之一头蒜\n- 姜量 = 蒜量\n- 小葱/大葱/洋葱总量 = 兔肉斤数 * 15 克\n- 干辣椒量 = 辣椒段的总体积等于兔肉的总体积\n- 青花椒量 = 3 斤兔肉对应吃饭用的小碗，一整碗花椒\n- 八角量 = 兔肉斤数 * 1 粒\n- 桂皮量 = 兔肉斤数 * 大拇指长短的一块\n- 香叶量 = 兔肉斤数 * 5 片\n- 山奈量 = 兔肉斤数 * 黄豆大小的一块\n- 白蔻量 = 兔肉斤数 * 2 颗\n- 小茴香量 = 兔肉斤数 * 15 克\n- 白芝麻量 = 兔肉斤数 * 25 克\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["蒜、姜扒皮并剁碎备用，八角、桂皮、香叶、山奈、白蔻、小茴香洗净备用。","干辣椒剪成 2 厘米的小段，洗净备用。","小葱/大葱/洋葱洗净，洋葱切成小块。","兔肉剁成 2 厘米的小块，加入盐、料酒、味精调味，腌制 15 分钟。","锅中倒油，油温 4 成热下小葱/大葱/洋葱，中小火煸炒出香味，待到小葱/大葱/洋葱微焦，将其捞出。","开大火升高油温，油温 8 成热时下入兔肉，炸制过程转中小火，炸至兔肉微微焦黄时捞出兔肉。","升高油温，倒入干辣椒、青花椒、八角、桂皮、香叶、山奈、白蔻、小茴香；转小火将辣椒段炸脆。","重新倒入兔肉，加入蚝油、翻炒几分钟。","关火，加入蒜、姜、白芝麻，翻炒均匀。","放置一夜更加入味。"],"tips":"在操作的第 6 步骤中要注意：油量应该淹没兔肉，若未淹没需要及时补充。\n\n在操作的第 7 步骤中要注意：辣椒极容易炸糊，炸糊会变成黑色，这个过程非常快，所以一定要小火，基本等到没太多水气蒸发时，就可以下兔肉了。","kcal":590.0,"difficulty":"★★★★"},{"id":"htc-d9904098db67b351","name":"凉拌鸡丝","course":"main","category":"荤菜","path":"dishes/meat_dish/凉拌鸡丝/凉拌鸡丝.md","ingredients":["鸡胸肉（常温冷冻均可）","麻油（花椒油）","生抽","香醋","白糖","盐","料酒","姜","凉白开水"],"amountText":"每份：\n\n- 鸡胸肉 200 克\n- 麻油 5 毫升\n- 生抽 4 毫升\n- 香醋 4 毫升\n- 白糖 3 克\n- 盐 2 克\n- 姜 20 克","steps":["姜切片，备用","锅中倒入 4 升水","加入鸡胸肉、姜片","倒入 20 毫升料酒","开大火不盖盖将水烧开","水开后转中火，用勺子将浮沫捞出","继续煮 5-7 分钟，如果是非冷冻肉煮 5 分钟，冷冻肉煮 7 分钟","鸡胸肉大小会影响成熟时间，用筷子插入鸡胸肉，如果能轻松插入，代表鸡肉熟了。如果不熟需延长煮制时间","用凉白开水冲泡鸡胸肉，使鸡胸肉降至室温","顺着鸡胸肉纹理将鸡胸肉撕成细丝","准备一个碗","碗中加入准备好的麻油、生抽、香醋、白糖、盐","搅拌料汁，使糖和盐尽量溶化","将料汁倒入鸡丝中，搅拌均匀"],"tips":"- 这道菜是隔离期间用现有材料做的，有条件可以加入香菜、小葱等进行调味，喜欢吃辣的可以加入辣椒油","kcal":293.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%87%89%E6%8B%8C%E9%B8%A1%E4%B8%9D/%E5%87%89%E6%8B%8C%E9%B8%A1%E4%B8%9D.jpg"},{"id":"htc-ad28ce802c922811","name":"卤菜","course":"main","category":"荤菜","path":"dishes/meat_dish/卤菜/卤菜.md","ingredients":["卤料包（超市即可购买）","黄豆酱","豆瓣酱","蚝油","南腐乳","洋葱","生姜","大蒜","干辣椒","生抽","老抽","盐","白糖（最好是黄冰糖，用于熬糖色）","啤酒","牛腱子（或其他肉类）","高压锅","滤网"],"amountText":"每次制作前需要确定计划做几份。一份约可供 2-3 人食用。\n\n每份：\n\n- 卤料包 1 包（约 10g）\n- 黄豆酱 15ml\n- 豆瓣酱 15ml\n- 蚝油 15ml\n- 南腐乳 15ml\n- 洋葱 半个（约 100g）\n- 生姜 30g\n- 大蒜 40g\n- 干辣椒 10g\n- 生抽 120ml\n- 老抽 60ml\n- 盐 10-15g\n- 白糖 30g（用于熬糖色）\n- 啤酒 1 罐(330ml)\n- 牛腱子 500g\n- 清水 足量（需要没过所有肉类）","steps":["建议在此之前查看炒糖色教程","牛腱子提前浸泡在冷水中 3 小时以上，去除血水","准备糖色：锅中加入 30g 白糖，小火加热至糖完全融化并呈现棕褐色，加入 150ml 热水，搅拌均匀备用","将洋葱切块，生姜和大蒜拍碎，干辣椒掰断备用","在锅中加入足量的水，放入卤料包、洋葱、生姜、大蒜、干辣椒，大火烧开","加入黄豆酱、豆瓣酱、蚝油和南腐乳各 15ml，搅拌均匀","倒入准备好的糖色，混合均匀","加入生抽 120ml 和老抽 60ml，搅拌均匀","加入 10-15g 盐调味","倒入 1 罐啤酒(330ml)，再次烧开","牛腱子放入锅中焯水 2-3 分钟，捞出并用热水冲洗干净表面的浮沫","将焯水后的牛腱子放入已烧开的卤水中，确保卤水没过所有肉类","盖上高压锅盖，上汽后继续烹饪 25-30 分钟","烹饪完成后，不要开盖保温，自然冷却并浸泡一晚上（这样会更入味）","将卤好的肉取出放入冰箱冷藏，使其成型","食用前取出切片，可直接食用或凉拌","卤水重复使用方法：每次卤完肉后，将卤水过滤，去除所有固体内容物，重新烧开杀菌，冷却后可冷藏或冷冻保存。使用时按原配方比例重新添加调味料。（加水量根据卤水使用情况而定）","卤水保存得当可以使用很长时间，且越老越香。","重要提示：如卤制素菜，必须另取一部分卤水，单独使用，并且卤制完素菜的卤水不可重复使用。","将蒜末、葱花、白芝麻、辣椒粉按 1:1:1:1 的比例混合，依个人口味加小米辣，热植物油中加入少量芝麻油或藤椒油，分次泼在调料上，再加入生抽、醋、蚝油各 10ml，5ml 糖，味精/鸡精，最后 15ml 卤汤混合均匀。","凉拌时可搭配拍黄瓜、木耳、油炸花生米、香菜等配菜。"],"tips":"- 卤水可另取一部分做牛肉面，作为白水面条的汤底，再加上自己喜欢的蔬菜，味道极佳。\n\n\n\n卤水：","kcal":467.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%8D%A4%E8%8F%9C/%E5%8D%A4%E7%89%9B%E8%82%89.jpeg"},{"id":"htc-dc93ff485c88a7a2","name":"口水鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/口水鸡/口水鸡.md","ingredients":["半只鸡","辣椒粉","花椒","花生","葱姜蒜","花椒","白糖","生抽","醋","味精"],"amountText":"每份：\n\n- 食用油   20ml\n- 鸡     半只(500g)\n- 辣椒粉   20g\n- 花椒     30 颗(20g)\n- 花生     10 颗(30g)\n- 小葱     2 颗(50g)\n- 姜       1 小块(20g)\n- 蒜       2 个 (10g)\n- 白糖     5g\n- 生抽     5ml\n- 醋       5ml\n- 味精     5g\n- 花椒粉   5g\n- 香菜     5g","steps":["姜切片，1 颗小葱，15 颗花椒备用","鸡肉洗干净，放入锅中，清水没过鸡肉，放入姜片、小葱和花椒，开大火烧开。","大火烧开后，转中小火 20 分钟关火","取出鸡肉，放入冰水中，直至冰凉","取出鸡肉，切块摆盘子中，备用","小火把锅烧热，导入花生，烘烤至表皮爆裂。（注意随时翻动，不要糊了）","一颗葱切成段，蒜拍成末，花椒 15 颗，花生去皮切碎。","锅内导入油烧热后，放入葱段，花椒和一半蒜末，炒香","炒至油温 8 成热，关火，滤出热油","将热油倒入放辣椒粉的碗中，搅拌，并滤出红油","红油中放入剩余蒜末、生抽、醋、盐、味精、糖、香油、花椒粉。拌匀放凉","在鸡肉上撒上花生碎，把红油淋到切好的鸡肉上，撒上香菜。成盘"],"tips":"- 口水鸡第二种做法待更\n- 如果您遵循本指南的制作流程而发现有问题或可以改进的流程，请提出 Issue 或 Pull request 。","kcal":1392.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%8F%A3%E6%B0%B4%E9%B8%A1/%E5%8F%A3%E6%B0%B4%E9%B8%A1.jpg"},{"id":"htc-3a892c884d6f39e0","name":"可乐鸡翅","course":"main","category":"荤菜","path":"dishes/meat_dish/可乐鸡翅.md","ingredients":["鸡翅中","可乐","白糖","生抽","盐","生姜","料酒或啤酒","小葱"],"amountText":"按照 1 盘的份量：\n\n* 鸡翅 10 ～ 12 只\n* 可乐 500ml\n* 白糖 10 克\n* 生抽 15 克\n* 老抽 3 克\n* 盐 2 克\n* 生姜 2 片\n* 料酒 20 毫升\n* 小葱挽成结","steps":["鸡翅入锅，倒入冷水淹没。放生姜 1 片和料酒 10 ～ 20 毫升。大火煮开（ 大约 2 分钟 ）后，撇去浮沫，沥出水分\n这一步针对冰鲜鸡翅，刚买来的鸡翅直接改刀用生抽进行腌制即可。","捞出鸡翅，可用刀将两边各划上两口改刀。生抽约 10 克腌制鸡翅 10 分钟（生抽能完全包裹鸡翅表面入味就行）","锅重新小火起油，先将剩余姜片爆香，然后下入腌好的鸡翅。将鸡翅煎至金黄翻面（直到两面金黄），用炒菜勺子翻动一下鸡翅，与姜片一起翻炒 4～5 下（目的是防止鸡翅和姜片粘黏）。","鸡翅金黄，倒入可乐没过鸡翅，开大火将锅中可乐煮沸，然后撇去漂浮的黑色浮沫（包含血水）。此时加入葱结。","调味：加入食用盐 2 克，白糖 10 克，生抽 3 克调味（可以适当用老抽调底色，3 克）。","等到葱结变黄，和姜片一起捞出，转中火继续慢煮可乐鸡翅。","等到可乐呈现挂丝状态，关小火让汁牢牢挂在鸡翅上。出锅，装盘。"],"tips":"* 加入生姜爆香的同时能防止鸡翅粘锅。\n* 最后收汁时勿开过大火，防止味道偏苦。\n* 本菜品偏甜。","kcal":960.0,"difficulty":"★★★"},{"id":"htc-5a753afd111fed65","name":"台式卤肉饭","course":"main","category":"荤菜","path":"dishes/meat_dish/台式卤肉饭/台式卤肉饭.md","ingredients":["红葱头（火葱）","带皮五花肉 （可用猪绞肉代替）","鸡蛋（可选）","食用油","生抽酱油","米酒（可用料酒代替）","大蒜","香叶","八角","冰糖","白胡椒粉","五香粉（可选）","米饭"],"amountText":"每次制作前需要确定计划做几份。以下约莫 2~3 人份。\n\n- 红葱头 25 g\n- 带皮五花肉 500g\n- 鸡蛋 4 个（可任意修改鸡蛋个数）\n- 食用油 15 ml\n- 生抽酱油 75 ml\n- 米酒 10 + 25 ml\n- 大蒜 25 g\n- 香叶 2 片\n- 八角 1 颗\n- 冰糖 20 g\n- 白胡椒粉 6 g\n- 五香粉 6 g\n- 米饭 （根据个人食量决定）","steps":["带皮五花肉切成 $0.7cm（长）\\times 0.7cm（宽） \\times 2.5cm（高）$ 的细长条","红葱头、大蒜切末备用","鸡蛋煮熟剥壳，并用刀划破蛋白（便于入味），备用。","大火热锅，锅内放入 15 ml 食用油，让油滑满锅底即可。\n放油的目的是防止五花肉刚下锅时粘锅。等待 5s 使油温稍微升高。","放入五花肉条，翻炒至肉色稍微变白，沿锅边淋入米酒 10ml 。继续翻炒至五花肉不再出油。","将切好的红葱头加入锅中，翻炒 1 分钟爆出油葱香味。","将切好的红葱头加入锅中，翻炒 30 秒。","把猪肉推到旁边，放入冰糖加热到融化冒泡变成焦糖，再把猪肉一起翻拌，让焦糖均匀附着。","加入生抽炒出香气。","呛入米酒 25 ml ，水加到淹过猪肉，加入白胡椒粉、五香粉、八角、香叶、水煮蛋，沸腾后转小火卤 1 小时。\n注意: 不同酱油的咸淡不一，卤的时候务必试味道，太甜加酱油，太咸加点糖或水调整。\n小火炖煮过程中，每隔 15 分钟 搅拌检查一次，防止粘锅。\n如发现过干，则可加入 100ml 清水继续炖煮。","1 小时后，开大火收汁直到酱汁浓稠，呈现有光泽的琥珀色，即完成。","炖煮结束后，乘一碗米饭，将软烂的卤肉浇在米饭上，并加上卤蛋，开始享用。"],"tips":"- 对于五花肉切条步骤，定义：五花肉带皮面向上摆在桌上，此时肉皮所在平面为长宽形成的平面，垂直此平面的为高。肉条最终效果是肥瘦相间的细长条。（注意：此处肉条一定要细，即长宽较小。细肉条更易于炖煮软糯）。\n- 五花肉切条小技巧：\n  - 若五花肉是未冷冻的，可以放入冰箱冷冻室 30 分钟 再取出切条。\n  - 若是冷冻五花肉，可以在常温下放置 30 分钟 后再切条。\n  - 切条时可以较小的力度将刀刃与肉快速摩擦，如此更易于切割并保护五花肉肥瘦相间的结构。","kcal":1495.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%8F%B0%E5%BC%8F%E5%8D%A4%E8%82%89%E9%A5%AD/1.jpg"},{"id":"htc-288b3f0b016a90e1","name":"咕噜肉","course":"main","category":"荤菜","path":"dishes/meat_dish/咕噜肉.md","ingredients":["梅头猪肉","青椒","罐头菠萝片","盐","茄汁","白醋","蒜蓉","生抽","生粉","白砂糖"],"amountText":"每份：\n\n- 1 汤匙 = 15ml\n- 1 茶匙 = 5ml\n\n- 梅头猪肉 100g\n- 青椒 25g\n- 罐头菠萝片 75g\n- 盐 1/4 茶匙\n- 茄汁 4 汤匙\n- 白醋 2 茶匙\n- 蒜蓉 1 汤匙\n- 生抽 1/2 茶匙\n- 生粉 2 1/2 茶匙\n- 白砂糖 2 汤匙\n- 水 200 毫升","steps":["将梅头猪肉（100 克）洗净，然后用厨房纸抹干水份，将猪肉切成比想要的成品小一圈的大小。","用盐（1/2 茶匙）腌制梅头猪肉 20 分钟。","将青椒（25 克）切碎。","将菠萝片（75 克）切件。","在碗中加入茄汁（4 汤匙）﹑白醋（2 茶匙）﹑蒜蓉（1 汤匙）﹑生抽（½ 茶匙）﹑生粉（2½ 茶匙）﹑白砂糖（2 汤匙）﹑盐（¼ 茶匙）和水（200 毫升），拌匀成酱汁。","将梅头猪肉粒沾上生粉（6 汤匙）。","加入油（500 毫升）中火加热。","将梅头猪肉粒放至锅里中火炸 5 分钟，然后盛起。","加入梅头猪肉粒，再大火翻炸 1 分钟。","加入油（1 茶匙）和酱汁，中火加热 3 分钟。","加入青椒和菠萝，大火加热 2 分钟。","将已炸好的梅头猪肉粒与酱汁拌匀即可。"],"tips":"- 想让肉更有层次可以在生粉中加鸡蛋，炸出来会更香脆","kcal":673.0,"difficulty":"★★★★"},{"id":"htc-e21f5bfb5fe6ef44","name":"咖喱肥牛","course":"main","category":"荤菜","path":"dishes/meat_dish/咖喱肥牛/咖喱肥牛.md","ingredients":["香叶","纯牛奶（推荐卫岗鲜奶）","洋葱","胡萝卜","土豆","肥牛卷","咖喱块"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 香叶 1 片\n- 纯牛奶 50ml\n- 洋葱 100g\n- 胡萝卜 150g\n- 土豆 200g （挺饱腹的，酌情添加）\n- 肥牛卷 300g （喜欢吃肉就多来点）\n- 咖喱块 2 块 （大约 100g）","steps":["洋葱切成条状、胡萝卜以及土豆切成块状，备用","烧一锅开水，水沸时将肥牛卷下锅，捞出血沫后放在一边沥水，备用","热锅，锅内放入 10ml - 15ml 食用油，等待 10 秒让油温升高","放入洋葱，翻炒至洋葱变软变透明","放入土豆以及胡萝卜翻炒 2 分钟","加入冷水至淹没所有食材即可","将香叶、咖喱块投入锅中，盖上锅盖，待水沸腾后将火调小然后等待直至土豆块以及胡萝卜块炖至软烂（可用筷子确认）","加入肥牛卷以及牛奶，盖上锅盖再小火煮 2-3 分钟即可出锅（用勺子搅拌食材，注意力度，避免肥牛卷破碎）"],"tips":"- 咖喱块不用捣碎，直接整块投入即可。\n- 操作时，需要注意搅拌食材，避免食材调味料不均匀。","kcal":1821.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%92%96%E5%96%B1%E8%82%A5%E7%89%9B/%E5%92%96%E5%96%B1%E8%82%A5%E7%89%9B.jpg"},{"id":"htc-f82a5ad59d69212f","name":"商芝肉","course":"main","category":"荤菜","path":"dishes/meat_dish/商芝肉.md","ingredients":["带皮猪五花肉（去骨）","商芝（又名紫萁，属蕨类，嫩叶可食）","葱","姜","八角","蜂蜜","醋","料酒","味精","酱油","摊鸡蛋皮","精盐","鸡汤","芝麻油","熟猪油"],"amountText":"每份：两人量\n\n- 带皮猪五花肉: 500 克\n- 商芝: 50 克\n- 葱: 10 克\n- 姜: 2 克\n- 八角: 3 个\n- 蜂蜜: 15 克\n- 醋: 5 克\n- 料酒: 15 克\n- 味精: 1.5 克\n- 酱油: 10 克\n- 摊鸡蛋皮:一张约 15 克\n- 精盐: 1 克\n- 鸡汤: 200 克\n- 芝麻油: 10 克\n- 熟猪油: 2000 克（消耗约 60 克）","steps":["将肉刮洗干净，入煮锅煮至六成熟（变色为白），捞出趁热用蜂蜜、醋涂抹肉皮。","炒锅内放入熟猪油，用旺火烧至八成熟（约 200 度，油表有大量青烟，油状平静），将肉块皮朝下投入，炸至呈金红色时，捞入凉肉煮锅（之前煮完的煮锅）中泡软，放在案板上，切成三寸(10 cm)长、两分(0.6 cm)厚的片，仍然皮朝下，整齐装入蒸碗内。","将 5 克大葱切成 2.4 cm 长的段，5 克切成 2.4 cm 长的斜形片。姜去皮洗净，1.5 克切成片，5 克切成末，摊的鸡蛋皮切成 2.4 cm 长的等腰三角形片。","商芝入沸水锅中煮软捞出，去除老茎、杂质，淘洗干净，切成 3 cm 长的段，放入碗中,加酱油（5 克）、精盐（1 克）、熟猪油（10 克）拌匀，盖在肉片上，另将鸡汤（100 克）放入一小碗中，加酱油（5 克）、精盐（0.5 克）、料酒（15 克）搅匀，浇入蒸碗，再放入姜片、葱段、八角上笼用旺火蒸约半小时后，转用小火继续蒸约一小时三十分钟，熟烂后取出，拣去姜、葱、八角，倒、过滤原汁，将肉扣入汤盘。","炒锅内，放入鸡汤（100 克），加入原汁，用旺火烧沸，下入姜末、葱片、味精后搅匀，投入摊鸡蛋皮，淋芝麻油，浇入汤盘即成。"],"tips":"- 商芝属于小地方不特别有名的特产，至少本人在其他地方没有见到过，在制作时可换成其他蕨类蔬菜。","kcal":1621.0,"difficulty":"★★★★★"},{"id":"htc-fce469feac21f46a","name":"啤酒鸭","course":"main","category":"荤菜","path":"dishes/meat_dish/啤酒鸭/啤酒鸭.md","ingredients":["鸭肉","啤酒","生抽酱油","老抽酱油","姜","蒜","冰糖","干辣椒","料酒","盐","鸡精","丁香","八角","香叶","豆瓣酱"],"amountText":"每份：\n\n- 鸭肉半只（约 1kg）\n- 啤酒 800ml\n- 生抽酱油 10-15ml\n- 老抽酱油 5-10ml\n- 姜 5 片\n- 蒜头 12 瓣\n- 冰糖 10g\n- 干辣椒 5 个\n- 料酒 30ml\n- 盐 8g\n- 鸡精 5g\n- 丁香 4 颗\n- 八角 3 个\n- 香叶 3 片\n- 豆瓣酱 20g","steps":["把鸭子切成 3 cm 小块，鸭肉冷水下锅，加姜片、料酒，焯一遍水，盛出沥干水分，备用。","炒锅烧热，放入约 100ml 食用油，大火待油烧开，鸭肉入锅翻炒至上色。","待鸭肉完全变色（肉眼可见泛白），将鸭肉拨到锅的一边，倒入豆瓣酱和糖，小火翻炒出香味和糖色。","加入丁香、八角、香叶、干辣椒、生抽、老抽、蒜，翻炒出香味。","倒入啤酒，没过鸭肉，加入盐、鸡精，然后中火将鸭子烧 30 分钟（牙口不好的话可以再多烧 5 分钟）。","出锅盛盘，上桌食用。"],"tips":"- 啤酒的量一定要足够把所有鸭肉没过，啤酒最好选择清香型的。","kcal":170.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%95%A4%E9%85%92%E9%B8%AD/%E5%95%A4%E9%85%92%E9%B8%AD.jpg"},{"id":"htc-dacc0e7e690a15f0","name":"回锅肉","course":"main","category":"荤菜","path":"dishes/meat_dish/回锅肉/回锅肉.md","ingredients":["五花肉","小葱","生姜","青红椒","蒜苗","料酒","豆瓣酱","生抽酱油","味精"],"amountText":"- 五花肉的用量为 0.5 斤/男人 0.3 斤/女人 （正宗回锅肉使用二刀肉[俗称：臀尖]制作，肉质坚实，肥瘦合适）\n- 小葱 2 棵\n- 生姜 10-40g\n- 青红椒（根据受辣程度选择, 0-30g）*注：不建议使用肉厚的菜椒\n- 蒜苗 1 把\n- 料酒 5ml\n- 豆瓣酱 10ml\n- 味精 5g\n- 生抽 5ml","steps":["锅烧热，用手将五花肉紧紧压在锅上炙皮\n这一步是为了处理猪皮上的汗腺（或者买肉的时候让师傅烧一下皮，喜欢汗腺的可以无视）","用钢丝球把皮刷干净，至黑色部分碳化部分被完全去除，不刷干净会有苦味","将五花肉放入锅中，放入能淹没五花肉的冷水，放入生姜片、料酒和小葱（取 2 棵小葱打结）","开大火煮，水开后撇去浮沫，继续煮 15 分钟，煮至瘦肉部分可以用筷子轻松刺穿","青红椒切圈","蒜苗切段","生姜切小薄片","将 5ml 豆瓣酱和 5ml 生抽提前混合","将煮熟的五花肉捞出放入冷水晾凉","擦干五花肉的水，切成上肥下瘦的 2mm 的薄片（切厚了口感不好，而且很油）","注意，此步骤操作要迅速，小心糊锅","锅烧热，放入一层底油滑锅","放入五花肉煸炒至肥肉透明，肉片微卷（欲称起灯盏窝），二刀肉效果最佳。","倒入豆瓣生抽混合物，5g 味精翻炒 15 秒","放入青红椒圈和小姜片，放入另 5ml 豆瓣酱翻炒 30 秒","放入蒜苗翻炒 60 秒","出锅","选用冰冻五花肉常量放置 0.5 小时 或者鲜五花肉放冰箱冷藏 1 个小时，切成 2-5 mm 薄片","开中火，辣椒放过锅中干煸 30-45 秒后取出","锅烧热，放入一层底油滑锅，放入姜片煸炒 15 秒","倒入五花肉，间隔 10 S 翻炒一次，待五花肉出现焦黄色（翻炒时间越久五花肉口感越硬）","倒入之前干煸过的辣椒、10ml 豆瓣酱，生抽调味，继续翻炒 60 秒","倒入切成段的蒜苗翻炒 10 秒","出锅"],"tips":"- 不喜欢蒜苗可以换成洋葱或者其他蔬菜，但是要注意蔬菜的易熟程度将蔬菜提前炒至，不然会出现蔬菜半生不熟的情况\n- 如果回锅肉比较大块可以切成 5 厘米见方的块，五花肉煮至筷子稍微用力即可插入猪皮即可\n- 回锅肉过冷水晾凉后肉质会更紧致\n- 回锅肉擦干水是为了避免炒至的时候爆油溅伤\n- 回锅肉切记不要切厚了，不然很腻\n- 如果您遵循本指南的制作流程而发现有问题或可以改进的流程，请提出 Issue 或 Pull request 。","kcal":997.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%9B%9E%E9%94%85%E8%82%89/1.jpeg"},{"id":"htc-3edbafd077f73ff3","name":"土豆炖排骨","course":"main","category":"荤菜","path":"dishes/meat_dish/土豆炖排骨/土豆炖排骨.md","ingredients":["肋排","土豆","姜","小葱","料酒","白糖","干辣椒","八角","花椒","桂皮","生抽","老抽","蚝油","黄豆酱","盐","食用油"],"amountText":"注意：以下参数为标准 2-3 人份的精确配置。\n\n* 肋排 = 750g\n* 土豆 = 300g\n* 姜 = 30g （分为两份：15g 焯水用，15g 炒制用）\n* 小葱 = 25g （分为两份：15g 打成葱结，10g 切葱花）\n* 料酒 = 25ml （分为两份：15ml 焯水用，10ml 炒制用）\n* 白糖 = 10g\n* 干辣椒 = 5g\n* 八角 = 1g （约 1-2 颗）\n* 花椒 = 1g （约 10 粒）\n* 桂皮 = 1g （一小块）\n* 生抽 = 10ml\n* 老抽 = 5ml\n* 蚝油 = 5ml\n* 黄豆酱 = 5g\n* 盐 = 3g （最后收汁调味用）\n* 开水 = 700ml\n* 食用油 = 20ml","steps":["处理土豆： 将 300g 土豆去皮，切成不规则的滚刀块 。切好后立刻泡入一盆清水中，隔绝氧气防止表面氧化发黑，备用。","处理葱姜： 将 30g 姜全部切成薄片（分成两份 15g）。将 25g 小葱处理好：15g 挽成一个葱结，剩余 10g 切成细小葱花备用。","封装酱汁碗（一键调用）： 拿一个小碗，依次加入 10ml 生抽、5ml 老抽、5ml 蚝油、5ml 黄豆酱，彻底搅拌均匀，放在灶台触手可及处备用。","封装香料碟（一键调用）： 拿一个小碟，放入 5g 干辣椒、1g 八角（约 1-2 颗）、1g 花椒（约 10 粒）、1g 桂皮（一小块），以及刚才切好的 15g 姜片，备用。","开启异步水程： 按下电热水壶开关，开始烧制 700ml 开水。（确保炒制完成时，开水刚好就绪）。","冷水焯水： 将 750g 肋排冷水下锅，加入 15g 葱结、15g 姜片、15ml 料酒。大火煮沸后，继续保持沸腾焯水 2 分钟，逼出内部血沫。","热洗冷防： 捞出排骨，必须用热水将排骨表面残留的浮沫清洗干净（遇冷水肉质会剧烈收缩变硬）。","绝对脱水（防爆防溅）： 洗净的排骨必须用厨房纸彻底吸干表面水分，装盘放在炒锅旁边备用（防止后续下入高温糖色时发生剧烈炸锅）。","炒制糖色： 热锅凉油，加入 20ml 食用油。将 10g 白糖倒入锅中，中小火不停搅拌。翻炒至白糖完全融化冒泡，并呈现红棕色的焦糖色 。","上色煎制： 迅速加入彻底脱水的 750g 排骨，转中大火翻炒。煎制约 2-3 分钟，至排骨两面微微金黄，且均匀裹满焦糖色。","一键爆香： 在锅中拨出一小块空地，直接倒入【香料碟】。利用锅底的热油爆香约 10 秒，激发出香料的脂溶性香气。","一键调味： 顺着热锅边缘淋入剩余的 10ml 料酒激发出锅气。紧接着直接倒入【酱汁碗】，翻炒约 30 秒，让酱料完全包裹排骨并炒出浓郁酱香。","加水长炖： 此时电热水壶已沸腾，直接加入 700ml 滚烫的开水（水量需没过排骨），大火烧开。随后盖上锅盖，转小火持续焖煮 40 分钟。","加入土豆： 40 分钟后打开锅盖，将泡在水里的 300g 土豆捞出沥干，下入锅中。重新盖上锅盖，继续小火焖煮 15-20 分钟，直到用筷子能轻松扎透土豆块。","调味收汁： 打开锅盖，加入 3g 盐（此时可尝一下汤汁，根据个人口味酌情微调）。转大火开始翻炒收汁，大约需要 3-5 分钟。直到汤汁变得浓稠，均匀地挂在排骨和土豆上即可关火。","点缀出锅： 盛盘出锅，在表面均匀撒上预处理好的 10g 葱花作为 UI 点缀即可。"],"tips":"","kcal":991.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%9C%9F%E8%B1%86%E7%82%96%E6%8E%92%E9%AA%A8/%E6%8E%92%E9%AA%A81.jpg"},{"id":"htc-1f6cfac235de433a","name":"奥尔良风味烤鸡腿","course":"main","category":"荤菜","path":"dishes/meat_dish/奥尔良风味烤鸡腿/奥尔良风味烤鸡腿.md","ingredients":["烤箱","烤盘","铝箔纸","手枪腿鸡腿","新奥尔良烤翅调料（推荐品牌 McCormick 味好美）","豉油调味汁（推荐品牌 日和，\"薄盐肠粉豉油调味汁\"）"],"amountText":"一份正好够 1 个人吃。\n\n每份：\n\n- 手枪腿鸡腿 2 只（每个手枪腿大约重 200g，共约 400g）\n- 新奥尔良烤翅调料 15 - 20 g\n- 水 ≥30 mL","steps":["解冻手枪腿鸡腿并洗净。","手枪腿鸡腿改花刀：在每只手枪腿鸡腿的\"枪管\"处，平行于\"枪管\"用小刀切 4-6 刀，下刀尽可能深。","拿一个锅，加入 15 - 20 g 新奥尔良烤翅调料粉、5 g 盐，≥30 mL 水。","将改完花刀的手枪腿鸡腿放入锅内，搅匀。","将整个锅放入冰箱冷藏层冷藏 2 - 4 小时，时间越长越入味。","在烤盘上放一张铝箔纸，将鸡腿取出，皮面向下放上去（不要弄破铝箔纸）。丢弃锅内剩余的液体。","放入烤箱中上层，按照如下参数烘烤：","_上层 230 ℃, 下层 230 ℃, 上下层烘烤, 20 分钟定时_","取出，将烤盘中的油脂倒到大碗里备用。（不要弄破铝箔纸）","对所有手枪腿鸡腿翻面。","放入烤箱上层，按照如下参数烘烤：","_上层 150 ℃, 下层 230 ℃, 上下层烘烤, 20 分钟定时_","取出，将烤盘中的油脂倒到大碗里备用。（不要弄破铝箔纸）","放入烤箱上层，按照如下参数烘烤：","_上层 60 ℃, 下层 60 ℃, 上下层烘烤, 15-20 分钟定时_","取出，将烤盘中的油脂倒到大碗里备用。（不要弄破铝箔纸）","取一个小碗，按照 10:1 - 2:1 体积比，加入大碗中的油脂和豉油调味汁。调味汁越多越咸，具体加入量取决于个人口味。","抓住手枪腿鸡腿根部，蘸取小碗中的液体，可使用餐巾纸或手套隔油。现在可以直接从烤盘铝箔纸上享用奥尔良风味烤鸡腿了。","若小碗中的液体中途用尽，重复上一步。"],"tips":"- 冷藏中途可以拿出搅匀。冷藏时间切勿过长。\n- 该指南基于的烤箱参数为_容积 25 L，功率 1400 W_。\n若烤箱功率低于/高于此值，可以适当延长/缩短烤箱定时，但请确保鸡腿是熟的。","kcal":955.0,"difficulty":"★★★★★"},{"id":"htc-c9c1689e47ff765c","name":"奶酪培根通心粉","course":"main","category":"荤菜","path":"dishes/meat_dish/奶酪培根通心粉/奶酪培根通心粉.md","ingredients":["通心粉","奶酪","肉类","洋葱","黄油","面粉","牛奶","大蒜"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n- 通心粉 100-125g\n- 奶酪 40-55g，若要烘烤额外准备 25g， 条状\n- 培根或其他肉类 100-125g\n- 洋葱 25g-40g 切成碎\n- 黄油 15g\n- 面粉 10g\n- 牛奶 125ml\n- 大蒜半瓣，切碎","steps":["奶酪要磨成碎末","洋葱切成条状","通心粉用微咸的水煮 6 分钟","中火","锅中放入黄油，等待融化","加入洋葱","洋葱软化后加入大蒜","大蒜香味出来后，加入肉类，等待 5 秒","小火","分四次加入牛奶，每次搅拌 5 秒后再加下一次","加入面粉并充分搅拌","加入奶酪并搅拌均匀","将通心粉和奶酪搅拌","如果不打算烘烤，可以直接吃了","烘烤：","预热烤箱至 180°C","将额外的 50g 芝士铺在通心粉之上","等待烤箱预热至 180°C 后，将通心粉放入","烤至表面金黄,约 24 分钟"],"tips":"本料理及其不健康，有大约 1300 大卡，80g 脂肪，不建议常吃。","kcal":728.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%A5%B6%E9%85%AA%E5%9F%B9%E6%A0%B9%E9%80%9A%E5%BF%83%E7%B2%89/oven.jpg"},{"id":"htc-0a5faf76b239b093","name":"姜炒鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/姜炒鸡/姜炒鸡.md","ingredients":["鸡","生姜","啤酒","生抽","老抽","盐","小米椒","美人辣","泡椒","大蒜"],"amountText":"- 鸡 = 半只（土鸡最好，预计 650g）\n- 食用油 = 50ml（茶油最好，没有就用菜籽油）\n- 生姜 = 半斤 (250g)\n- 啤酒 = 半瓶 250ml\n- 生抽 = 20ml\n- 老抽 = 10ml\n- 盐 = 3g\n- 小米椒 = 0-5 个 (0-50g)（根据辣口味调整）\n- 美人辣 = 0-5 个 (0-50g)（没有可以用小米椒代替）\n- 泡椒 = 5 个 (50g)\n- 大蒜 = 3 头 (50g)","steps":["鸡尽量剁成 1cm 的小块，洗净后滤干，再放生抽腌和料酒腌制 30 分钟","大先热锅到微微冒烟，放入食用油，等 5 秒","下入姜片后转中火炒 30 秒，","下入鸡块翻炒 3 分钟，炒干水分，炒出鸡油","放入各种剁碎的辣椒和大蒜子，加盐和老抽继续翻炒 30 秒","倒入啤酒，中小火焖 2 分钟","大火收汁盛盘"],"tips":"","kcal":1539.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%A7%9C%E7%82%92%E9%B8%A1/%E5%A7%9C%E7%82%92%E9%B8%A1.jpg"},{"id":"htc-95eb9c00a57faaa5","name":"姜葱捞鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/姜葱捞鸡/姜葱捞鸡.md","ingredients":["鸡腿肉","盐焗鸡粉","葱，姜"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 鸡腿 4 个， 约 400g\n- 盐焗鸡粉 5g\n- 姜 50g\n- 葱 1 根\n- 盐 5g\n- 糖 5g\n- 油 35ml","steps":["四个鸡腿清洗干净，放入碗中","碗中加入盐焗鸡粉和 5ml 油，搅拌均匀","让鸡腿静置腌制 15 分钟， 同时准备蒸锅并把水煮开","鸡腿腌制完成后， 放入水开后的蒸锅中，蒸制 20 分钟","将姜根据个人口味切成 1）姜蓉或 2）姜丝或 3）姜粒","将葱切成 0.5cm 小段","将葱姜放入蘸料碗，并加入盐和糖","将剩余的油倒入另一个锅中加热至六至七层热","将热油淋入葱姜碗中","鸡腿蒸好后将其撕碎成鸡丝，不需要特别细，大概 1cm 粗就可以","姜葱姜油淋在鸡丝上，搅拌均匀即可"],"tips":"- 参考: 白饭杀手来啦 #姜葱捞鸡-哔哩哔哩","kcal":549.0,"difficulty":"★★★"},{"id":"htc-127edac8e578c1e1","name":"孜然牛肉","course":"main","category":"荤菜","path":"dishes/meat_dish/孜然牛肉.md","ingredients":["牛柳或牛肩肉","青椒","孜然（颗粒>粉）","小米椒","生抽酱油","淀粉","油","盐","葱","捣药罐（可选）"],"amountText":"* 牛肉用量为 250 g/人\n* 青椒用量为 2 颗/人, 每颗 100g\n* 孜然用量为 20 g/人\n* 小米椒用量为 3 颗/人, 每颗 5g\n* 生抽酱油用量为 20 ml/人\n* 淀粉用量为 10g/人\n* 油用量为 15ml/人\n* 盐量用量为 3 g/人\n* 葱用量为 1 根/人, 每颗 20g\n\n使用上述条件，计算出计划使用的原材料比例，依口味调整。","steps":["首先将小米椒切碎，和孜然粒一起放入捣药罐捣碎成颗粒，这样更入味。如果时间紧张可跳过捣碎步骤","青椒切头去籽（喜欢辣的可不去），切成丝。葱切段。","牛肉提前解冻，过一边水洗干净，晾干或用厨用纸吸干，将牛肉顺着纹理切成片","然后进行腌肉，加入生抽，淀粉，油，均匀搅拌，静止 30 分钟。腌肉方法也可参考学习腌","热锅下油，放入葱，爆出香味后放入腌好的牛肉煸炒","牛肉变色后均匀放入孜然辣椒颗粒并炒熟","然后下入青椒丝，断生后放盐","大🔥炒 1 分钟后关火再翻炒 30 秒保证受热均匀即可出锅"],"tips":"","kcal":612.0,"difficulty":"★★★"},{"id":"htc-f727a804d3184577","name":"宫保鸡丁","course":"main","category":"荤菜","path":"dishes/meat_dish/宫保鸡丁/宫保鸡丁.md","ingredients":["手枪腿（或者鸡胸脯肉）","大葱","干辣椒（或者二荆条）","熟花生","生抽酱油","香醋","白糖","料酒","盐","鸡精","淀粉","植物油","芝麻油","油泼辣子","莴笋","生花生","豆瓣酱"],"amountText":"注意，这道菜默认一人版本，两人也够吃，理论上多人只需简单加倍即可。\n\n- 必须配料\n  - 手枪腿（或者鸡胸脯肉） = 1 支（约 350g）\n  - 大葱 = 1 根（约 180g）\n  - 熟花生 = 150g\n  - 姜片 = 10g\n  - 干辣椒（或者二荆条） = 10g（若选择二荆条，则需要大约 4 支）\n  - 生抽酱油 = 10g\n  - 白糖 = 2g\n  - 盐 = 2g\n  - 植物油 = 20g\n  - 淀粉 = 15g\n  - 料酒 = 15g\n- 进阶配料\n  - 老抽酱油 = 5g\n  - 花椒 = 5g\n  - 香醋 = 5g\n  - 鸡精 = 2g\n  - 芝麻油 = 10g\n  - 淀粉（用以勾芡） = 10g\n  - 豆瓣酱 = 10g\n- 可选配料\n  - 莴笋 = 约 250g\n  - 油泼辣子 = 5g\n\n使用上述条件，计算出计划使用的原材料比例，依口味调整。","steps":["手枪腿用剪刀去骨，鸡肉面用刀背拍打一遍，切条后切至 1.5cm 见方肉丁；泡于清水 10 分钟，捞出控干备用（若是鸡胸脯肉，则可以直接进行切丁以及之后的动作）","取大葱葱绿与姜片 5g 于碗中，倒入 50g 开水备用；葱白切 1.5cm 圆粒备用；取花生放入微波炉高火 5 分钟焙干备用","鸡丁中加入盐 2g，老抽酱油 5g，料酒 15g，淀粉 15g 搅拌均匀，至微微发干；缓慢加入部分葱姜水，搅拌鸡丁至粘手；保鲜膜密封，放入冰箱腌制 1 小时","干辣椒切段；起锅，大火烧热转小火；放入干辣椒焙干至微微发糊，捞起备用；花椒焙干至有香味，捞起备用","转大火，倒入 20g 植物油，7 成热（竹筷子起泡）下入鸡丁，煎至上面开始发白，用锅铲翻面，煎 30s 后翻炒均匀","下入葱粒翻炒，加入余下葱姜水不够 100g 再加一点清水（务必是热水）；盖上锅盖，转中小火焖 2 分钟；","转大火，下入熟花生，干辣椒和花椒；加入鸡精 2g，香醋 5g，白糖 2g，翻炒均匀；","淀粉 10g 加 50g 清水调成水淀粉，加入锅中，翻炒均匀，收汁到自己想要的浓度","关火，淋入芝麻油 10g，即可出锅","相较于简单版本，这里更加推荐使用二荆条与生花生。并且加入了莴笋陪衬花生的香脆与鸡肉的松软","莴笋去皮切至 1cm 见方的小块，备用；","二荆条切成 1cm 长段；","手枪腿用剪刀去骨，鸡肉面用刀背拍打一遍，切条后切至 1.5cm 见方肉丁；泡于清水 10 分钟，捞出控干备用（若是鸡胸脯肉，则可以直接进行切丁以及之后的动作）；","取大葱葱绿与姜片 5g 于碗中，倒入 50g 开水备用；葱白切 1.5cm 圆粒备用","鸡丁中加入盐 2g，老抽酱油 5g，料酒 15g，淀粉 15g 搅拌均匀，至微微发干；缓慢加入部分葱姜水，搅拌鸡丁至粘手；保鲜膜密封，放入冰箱腌制 1 小时","转中火，倒入 20g 植物油，放入生花生翻炒至其表面微微焦糊，捞起花生但是油留在锅内；","继续加热，7 成热（竹筷子起泡）下入鸡丁，放入豆瓣酱，翻炒大概 1 分钟；","加入备好的莴笋丁，继续翻炒 1 分钟；","下入葱粒翻炒，加入余下葱姜水不够 100g 再加一点清水（务必是热水）；加入二荆条段；盖上锅盖，转中小火焖 2 分钟；","转大火，下入先前捞起来备用的花生，花椒；加入鸡精 2g，香醋 5g，白糖 2g，翻炒均匀；","淀粉 10g 加 50g 清水调成水淀粉，加入锅中，翻炒均匀，收汁到自己想要的浓度","关火，淋入芝麻油 10g 与油泼辣子 5g 再翻炒 10s，即可出锅"],"tips":"辣椒依据个人口味酌量添加，怕辣可去籽；","kcal":1790.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%AE%AB%E4%BF%9D%E9%B8%A1%E4%B8%81/%E5%AE%AB%E4%BF%9D%E9%B8%A1%E4%B8%81.jpg"},{"id":"htc-d15091497996c3ef","name":"小炒肉","course":"main","category":"荤菜","path":"dishes/meat_dish/小炒肉.md","ingredients":["五花肉","朝天椒","小米椒","豆豉","豆瓣酱","老抽","淀粉","盐","葱","蒜"],"amountText":"每份：\n\n- 五花肉 500g\n- 朝天椒 4 条\n- 小米椒 4 颗\n- 豆豉 10g，根据个人口味加减 ±5g\n- 豆瓣酱 10g，根据个人口味加减 ±5g\n- 老抽 10ml\n- 淀粉 10g\n- 盐 1-2g\n- 葱 0.5-1 根\n- 蒜 2 瓣\n- 食用油 15ml","steps":["五花肉切片","把肉放入器皿内，加入淀粉、老抽、盐搅拌腌制半小时","葱切段","小米椒、朝天椒斜刀切好","热锅、倒油","油热后加入五花肉煸炒。炒至变色后盛出来","向锅中加蒜，煸出香味，加入豆豉，翻炒均匀","加入豆瓣酱翻炒均匀","加入炒好的五花肉继续的翻炒均匀","加入小米椒、朝天椒、葱段翻炒 40 秒","出锅。"],"tips":"","kcal":2873.0,"difficulty":"★★★"},{"id":"htc-3eaf0a4511855c63","name":"小炒鸡肝","course":"main","category":"荤菜","path":"dishes/meat_dish/小炒鸡肝/小炒鸡肝.md","ingredients":["生鸡肝","蒜苗（蒜苗指的是：大蒜幼苗发育到一定时期的青苗。有些地方叫做青蒜，特别说明一下。）","大葱、姜、料酒","食用盐、鸡精（味精）、五香粉（十三香）、胡椒粉","烧烤料或孜然粉（可选）","芝麻（可选）","食用油"],"amountText":"每次制作前需要确定计划做几份。\n一份正好够 2 个人吃。\n\n每份：\n\n- 生鸡肝 5 个（约 800g）\n- 蒜苗（约 200g，喜欢吃的可以多放）\n- 大葱 150g（分成两份，一份切段 100g，一份切片 50g）\n- 姜 120g（分成两份，一份切片 70g，一份切丁 50g）\n- 料酒 30ml\n- 食用盐 5g\n- 鸡精 5g（也可以是味精）\n- 五香粉 5g（十三香）\n- 胡椒粉 5g\n- 烧烤料或孜然粉 10g（可选）\n- 芝麻 5g （可选）\n- 食用油 30ml","steps":["鸡肝清洗，备用","蒜苗清洗，切段，备用","大葱清洗，取 100g 切段，取 50g 切片，备用","姜清晰，取 70g 切片， 取 50g 切丁，备用","第一步：焯水\n清洗后的鸡肝放入锅内，加入凉水淹没鸡肝，并放入 100g 切段的大葱、70g 切片的姜和 30ml 料酒\n开大火，待水沸腾调至中火并撇去浮沫后等待5-10分钟\n关火，捞出过凉水并清洗干净\n清洗干净后切片，备用","第二步：炒制\n开中火。锅内加入 30ml 食用油，等待 10 秒使油升温\n加入 50g 切片的大葱和 50g 切丁的姜，翻炒爆香\n爆香后加入切片的鸡肝，翻炒至微微发黄\n加入蒜苗，翻炒 30 秒，断生后调至为小火\n加入调味料\n食用盐 5g\n鸡精（味精） 5g\n五香粉（十三香） 5g\n胡椒粉 5g\n烧烤料或 10g （可选）\n调至为大火，快速翻炒 30 秒防止糊锅，关火\n盛出盘内，可以撒入 5g 芝麻作为装饰，如果不喜欢或者没有则可以不用添加。"],"tips":"- 焯水时，需要注意观察沸腾的水位线，不要让水溢出避免发生危险。\n- 焯完水的鸡肝建议用凉水冲洗，更推荐冰水，可以让口感更好。","kcal":760.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%B0%8F%E7%82%92%E9%B8%A1%E8%82%9D/%E6%88%90%E5%93%81.jpg"},{"id":"htc-824114aa00bd36da","name":"小炒黄牛肉","course":"main","category":"荤菜","path":"dishes/meat_dish/小炒黄牛肉/小炒黄牛肉.md","ingredients":["牛里脊","芹菜","小米椒","野山椒","香菜"],"amountText":"每份：\n\n- 牛里脊 400g\n- 芹菜 200g\n- 小米椒 30g\n- 野山椒 30g\n- 香菜 30g\n- 食用油 15ml\n- 酱油 6ml","steps":["牛里脊切成不超过 3cm 宽，3mm 厚的薄片，倒入 6ml 酱油，用手抓匀备用","芹菜切成不超过 5cm 的小段，备用","小米椒切成丝状，备用","野山椒切成颗粒，备用","香菜切成成不超过 3cm 的小段，备用","热锅，锅内放入 15ml 食用油，大火等待 30 秒让油温升高","放入小米椒和野山椒爆香","放入牛里脊和芹菜，然后大火翻炒 1 分钟","关火，撒上香菜，盛盘"],"tips":"- 操作时，全程需要开大火","kcal":619.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%B0%8F%E7%82%92%E9%BB%84%E7%89%9B%E8%82%89/%E5%B0%8F%E7%82%92%E9%BB%84%E7%89%9B%E8%82%89.jpg"},{"id":"htc-27b738de814e6ba5","name":"小米辣炒肉","course":"main","category":"荤菜","path":"dishes/meat_dish/小米辣炒肉.md","ingredients":["小米辣","花生油","五花肉/瘦肉","盐","生抽","蚝油","大蒜","姜","豆瓣酱","鸡精","白糖"],"amountText":"每份：\n\n- 小米椒 20 个，根据个人口味加减\n- 花生油 20ml\n- 五花肉/瘦肉 200g\n- 盐 1-2g\n- 生抽 10ml\n- 蚝油 10ml\n- 姜蒜 50g\n- 豆瓣酱 10g，根据个人口味加减\n- 鸡精 10g\n- 白糖 5g","steps":["将小米辣洗净，斜刀切大一点","肉的话，想切丝切丝，想切片切片，倒入调料（生抽、蚝油、盐）腌制 5 分钟","热锅倒油，先把肉炒好盛起","姜蒜爆香，倒入豆瓣酱翻炒，到入切好的小米辣，再倒入瘦肉，翻炒一下，放点生抽、鸡精、盐、糖翻炒"],"tips":"调料可以根据自己的喜好放，也可以加老抽，老抽更香！","kcal":620.0,"difficulty":"★★★"},{"id":"htc-2ed6cf0478f173fe","name":"小酥肉","course":"main","category":"荤菜","path":"dishes/meat_dish/小酥肉.md","ingredients":["去皮猪肉（根据喜好选择肥瘦）","植物油","老姜","小葱","料酒","盐","十三香","胡椒粉","味精","鸡精","花椒碎","花椒粒","生抽","鸡蛋","面粉","红薯淀粉"],"amountText":"### 主料\n\n- 猪肉 500 克\n\n### 辅料\n\n- 鸡蛋 2 个\n- 面粉 30 克\n- 红薯淀粉 120 克\n\n### 葱姜水\n\n- 老姜 20 克\n- 小葱 15 克\n- 料酒 15 克\n- 清水 80 克\n\n### 腌制调料\n\n- 盐 4 克\n- 十三香 2 克\n- 胡椒粉 3 克\n- 味精 5 克\n- 鸡精 5 克\n- 花椒碎 3 克\n- 花椒粒 3 克\n- 生抽 8 克","steps":["老姜切丝，小葱不用切。","根据计算公式倒入料酒、清水。","用手捏揉 5 分钟，使姜葱的味道充分溶解在水中。","将猪肉去皮洗净","切成长度 8~10 厘米，厚度 1.5 厘米的肉条。","根据上面的计算公式加入盐，十三香、胡椒粉、味精、鸡精、花椒碎、花椒粒、生抽。","倒入前面制作好的葱姜水","抓匀并且充分揉制 10 分钟，直至肉吸收所有水分并且变得粘手。","封上保鲜膜放冷藏室静置 30 分钟。","将面粉、红薯粉倒入腌制好的肉中，加入鸡蛋清。","充分揉制 15 分钟。","锅中倒入植物油，根据锅大小控制油量，油面高度 3 厘米以上。","大火将温加热至 150° 后，转小火保持温度。","将裹好粉的肉条用筷子夹入油锅中，捋成自己喜欢的形状，炸 3~5 分钟定型。目测颜色微黄，用锅铲翻动感受倒略微有些硬了就可以。具体时间受肉块大小、油温、裹粉程度影响。","捞出沥油。","tips: 如果对时间没把握可以稍微多炸一下，否则肉会带一点生味。 没有经验可以一条一条的下锅，防止粘连。","将油温升至 180° 放入初炸好的肉条，炸至金黄色即可捞出。"],"tips":"- 裹粉一定要把红薯粉揉散，不要有干的颗粒裹在里面，否则会炸！！！\n- 如果肉太多吃不完，可以只炸一遍然后放冰箱。后面再吃的时候拿出来复炸，口感基本没影响。","kcal":1939.0,"difficulty":"★★★"},{"id":"htc-801600c707bb7f6a","name":"尖叫牛蛙","course":"main","category":"荤菜","path":"dishes/meat_dish/尖叫牛蛙/尖叫牛蛙.md","ingredients":["牛蛙肉","泡姜","泡椒","野山椒（也可以用干红辣椒替代）","青红辣椒","大蒜","豆瓣酱（推荐郫县豆瓣）","盐巴","胡椒粉","生粉（干淀粉也可）","啤酒（推荐雪花）","料酒","藤椒油（可选）","猪油（可选）","葱花"],"amountText":"1 份\n\n每份：\n\n- 牛蛙肉块 800g （买 3 斤活蛙，建议挑小个头的，肉质鲜嫩）\n- 泡姜 20-30 克 （看个人口味，喜欢重口一点可以多放）\n- 泡椒 5-10 克 （看个人吃辣的承受能力，不能吃辣的建议减半为 2.5 克，微微辣）\n- 野山椒 10 克\n- 青红辣椒 20 克\n- 大蒜 30-50 克 （可以根据口味偏好调整，最好不低于 30 克）\n- 豆瓣酱 20-30 克 （重口选 30，想吃清淡点 20 克。PS 这菜不可能太清淡，哈哈）\n- 盐巴 15 克\n- 胡椒粉 10 克\n- 啤酒 400-500ml\n- 料酒 10ml\n- 藤椒油 5-10ml\n- 生粉 30 克 （干淀粉可以平替）\n- 猪油 20ml（没有猪油也可，用食用油替代）\n- 食用油 200ml\n- 葱花 5 克","steps":["牛蛙肉洗净后控干水分，加入 10 克以上的盐巴和 50ml 以上的啤酒，用手抓 5 分钟，去除牛蛙肉的腥味","然后对着清水冲洗，直至不再流出血水和杂质，控干水分，放到合适的器皿中，准备腌制","加入 5 克盐，30 克生粉，10ml 料酒，5 克胡椒粉，用手抓均匀，腌制 5-10 分钟","将泡姜 泡椒 野山椒 切丝或者片（根据自己刀工选择），青红辣椒切成圈圈 大蒜拨开即可","起锅烧热，加入 200ml 食用油（锅底比较平的可以再加 100ml）,烧至 6 成油温（有小气泡出现），将腌制好的牛蛙倒入，快速过油炸制，10 秒钟后捞出（不能超时太多，否则会导致蛙肉老柴）","捞出蛙肉后，控油，并将锅中的热油倒出到碗中，保留 30ml,加入 20ml 猪油（如果没有，则在锅中保留总共 50ml 食用油）","待油温 6 成热，加入泡姜、泡椒、野山椒、大蒜，超出香味，加入豆瓣酱 20 克，中火翻炒至出红油（时间控制在 30 秒），倒入 400ml 啤酒，","然后倒入炸过的牛蛙肉，用勺子推着翻，不要用力搅拌，加入 5 克胡椒粉，加入 5ml 藤椒油，中火慢焖 3 分钟","加大火力，大火收汁半分钟，加入青红辣椒圈，再煮 10 秒准备起锅","盛到盆里，撒上葱花，可以开动了！"],"tips":"- 控干水分的时候可以选择漏勺按压\n- 生粉抓揉的时候要均匀覆盖蛙肉","kcal":1643.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%B0%96%E5%8F%AB%E7%89%9B%E8%9B%99/%E5%B0%96%E5%8F%AB%E7%89%9B%E8%9B%99.jpg"},{"id":"htc-aa59c235ffc20cda","name":"尖椒炒牛肉","course":"main","category":"荤菜","path":"dishes/meat_dish/尖椒炒牛肉.md","ingredients":["牛肉","葱、姜、蒜","尖椒","酱油","盐","糖"],"amountText":"* 牛肉用量为 250 g/人\n* 葱的用量为 0.5 根/人\n* 姜的用量为 1 个/人\n* 盐的用量为 3 g/人\n* 糖的用量为 1.5 g/人\n* 酱油的用量为 9 ml/人\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["蒜剁成蒜泥","葱切段","姜切成姜片","尖椒切成段","牛肉放入碗中","加姜、盐、酱油、糖进行腌制 30-40 分钟","腌制完姜可以去掉","冷油下锅，待油变热至偶有气泡","加入蒜泥","蒜泥变金黄后加入尖椒","待尖椒表皮微皱，加入腌制好的牛肉翻炒","翻炒变熟之前加入葱，继续翻炒","翻炒至牛肉变熟，关火出锅"],"tips":"* 腌制可以加入小苏打使牛肉变嫩，牛肉苏打比例为 500g：3g。\n* 腌制的时候姜片可用料酒代替，料酒的用量为 3 g/人","kcal":449.0,"difficulty":"★★★"},{"id":"htc-16663c525e6b39c6","name":"山西过油肉","course":"main","category":"荤菜","path":"dishes/meat_dish/山西过油肉.md","ingredients":["猪里脊","蒜苔","盐","酱油","葱姜蒜","鸡蛋","淀粉","食用油","木耳","葱头","料酒","陈醋","花椒粉","鸡精"],"amountText":"本人饭量较大，这是本人一人量\n\n- 猪里脊 150 g\n- 蒜苔 6 根\n- 食用油 300ml\n- 葱姜蒜 50g\n- 生抽 20ml\n- 食盐 10g\n- 鸡蛋 1 个\n- 淀粉 10g\n- 木耳 20g\n- 葱头 100g\n- 其他调料 20g","steps":["木耳提前泡发好，如果着急可以用热水泡发。","猪里脊切片放入碗中，加 20ml 生抽、料酒、花椒粉，打入一个鸡蛋，拿自己的小手搅拌均匀，加入淀粉（建议红薯淀粉）拌匀，倒入 300ml 食用油封浆，腌制 15 分钟。","蒜苔切段大约 3cm，葱头切菱形块备用。","起锅烧油油要多一点，油温五成热，下入腌制好的肉片，将肉片打散，捞出控油备用。","将锅中多余油倒出，留 10ml 油炒菜，油温七成热","下入葱姜蒜爆香，先下蒜苔炒至断生，再下入木耳葱头，加入生抽，花椒粉，翻炒几下将之前炸好的肉片下入翻炒","加 10g 的盐，起锅前加 10ml 的醋和鸡精，起锅装盘。"],"tips":"- 炸肉片时，表面微焦即可，注意控制火候。\n- 起锅前也可以打个薄薄的水淀粉，口感更佳。","kcal":679.0,"difficulty":"★★★★"},{"id":"htc-c8feda2006c4d215","name":"巴基斯坦牛肉咖喱","course":"main","category":"荤菜","path":"dishes/meat_dish/巴基斯坦牛肉咖喱/巴基斯坦牛肉咖喱.md","ingredients":["普通的炒锅","电饭煲/电炖锅","Masala 粉（品牌可选 Shan）","牛肉","番茄","螺丝椒","原味酸奶","蒜粉","姜粉"],"amountText":"这里以 1kg 牛肉的所需要的配菜量作为标的，可以通过它计算出不同菜量。1kg 牛肉做出的咖喱大概够 5 个人吃。\n\n1kg 牛肉所需要的配菜量：\n\n- 番茄🍅 4 个\n- 螺丝椒 2 个（大个的）\n- 原味酸奶 1 盒\n- Masala 粉一包 50g\n- 蒜粉 5g\n- 姜粉 5g","steps":["全部螺丝椒切成段状，备用","全部番茄打成番茄蓉，备用","牛肉切成 2cm 的小块，洗净备用","炒锅中倒入一层油（用来防止番茄蓉沸腾蒸发）","倒入番茄蓉，持续搅拌 2-3 分钟，等待它越变越红","加入 5g 蒜粉，5g 姜粉和 1 包 50g 的 Masala 粉，搅拌均匀","加入牛肉和螺丝椒段，搅拌均匀","加入 1 盒酸奶（为了让整个酱汁变得粘稠），搅拌均匀","将整锅材料转移到电饭煲/电炖锅，并加入 250 ml 的水，开启炖肉/慢炖档，设定时间 2-3 个小时","等待完成，开锅检查牛肉软糯，就可以吃了"],"tips":"这道菜是从一个巴基斯坦的朋友那里偷师而来，特地整理了笔记，绝对正宗。\n\n通常配以 烙饼(roti)、馕(naan) 或 米饭 食用。\n\n如果想做 Chicken karahi 流程几乎是一样的，除了是先用油和各种花椒胡椒煎鸡肉变黄。","kcal":602.0,"difficulty":"★★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%B7%B4%E5%9F%BA%E6%96%AF%E5%9D%A6%E7%89%9B%E8%82%89%E5%92%96%E5%96%B1/%E5%B7%B4%E5%9F%BA%E6%96%AF%E5%9D%A6%E7%89%9B%E8%82%89%E5%92%96%E5%96%B1.png"},{"id":"htc-2bde2d31169c74e9","name":"带把肘子","course":"main","category":"荤菜","path":"dishes/meat_dish/带把肘子.md","ingredients":["带脚、爪猪前肘","红豆腐乳","甜面酱","精盐","红酱油","白酱油","料酒","蒜片","姜末","八角","桂皮","葱"],"amountText":"每份：三人量\n\n- 带脚、爪猪前肘: 一个（大约二斤五两 = 1250 克）\n- 红豆腐乳: 1 块 = 10 克\n- 甜面酱: 150 克\n- 精盐: 15 克\n- 红酱油: 35 克\n- 白酱油: 25 克\n- 料酒: 25 克\n- 蒜片: 50 克\n- 姜末: 10 克\n- 八角: 3 个\n- 桂皮: 5 克\n- 葱: 200 克","steps":["将肘子刮洗干净，肘头朝外、肘把（脚爪）朝里、肘皮朝下放在案板上。","用刀在正中由肘头向肘把沿着腿骨将皮剖开，剔去腿骨两边的肉（三面离肉），底部骨与肉相连，使骨头露出，然后将两节腿骨由中间用刀背（还是用斧头吧）砸断。","肘子放入煮锅煮至七成熟捞出（外观正常，内部淡红色），用干净抹布擦干水，趁热用红酱油涂抹肉皮。","取蒸锅一个，锅底放入八角、桂皮，先将肘把的关节处用手掰断，不伤外皮，再将肘皮朝下装进蒸锅内，装锅时根据肘子体型，将肘把贴住锅边窝着装进锅内，成为圆形。","撒入精盐，用消过毒的干净纱布盖在肉上，再将甜面酱（50 克）、葱（75 克）、红豆腐乳、红酱油、白酱油、姜、蒜等在纱布上抹开，用旺火蒸大约三小时（以蒸烂为准）。","蒸完取出，揭去纱布，扣入盘中，拣去八角，上桌时另带葱段和甜面酱小碟（或将甜面酱抹到肘面上，另带葱段小碟亦可）。"],"tips":"- 肘子七成熟要根据实际情况判断，有条件可询问家中长辈。\n- 蒸锅下半放水，上半放肘子，蒸时及时加水防止蒸干。","kcal":1037.0,"difficulty":"★★★★★"},{"id":"htc-ec5179fc88ee1bd5","name":"干煸仔鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/干煸仔鸡/干煸仔鸡.md","ingredients":["鸡腿","土豆","青椒","大蒜","盐","胡椒粉","生抽","老抽","料酒","淀粉","郫县红油豆瓣酱（注意区分，不是那种棕黄色的豆瓣酱）","白糖","花椒碎"],"amountText":"1-2 人份：\n\n- 鸡腿肉 400g\n- 土豆 200g\n- 青椒 60g\n- 蒜瓣 10g\n- 盐 3g\n- 鸡精 3g （可选）\n- 胡椒粉 2g\n- 生抽 5g\n- 老抽 2g\n- 料酒 5g\n- 淀粉 20g\n- 郫县红油豆瓣酱 40g\n- 白糖 30g\n- 花椒碎 2g","steps":["鸡腿去骨（如使用鸡腿排可忽略此步骤），鸡腿肉用刀背砸一砸，切成 2cm 的块。","鸡腿肉中加入盐、鸡精（可选）、胡椒粉、生抽、老抽、料酒，抓拌至粘手时加入淀粉拌匀，加入食用油防止粘连，腌制 30 分钟。","土豆去皮，切成 2cm 的块，沸水煮 5 分钟后捞出，控干水分，防止油炸时爆锅。","青椒去籽，切成 2cm 小片，放在笊篱中备用。","锅中加入宽油（根据锅的形状，能没过食材即可），油温烧至 180℃ 时，下入土豆块炸 3 分钟后捞出。","待油温再次升高到 180℃时，下入鸡块炸 2 分钟后捞出。","待油温再次升高到 180℃时，下入鸡块复炸 1 分钟后捞出。","待油温再次升高到 180℃时，下入土豆块复炸 1 分钟后，将锅中的油和土豆块经过笊篱过滤倒出，让笊篱上的青椒片断生。","锅中加入 5ml 食用油，小火煸炒蒜瓣至发黄，下入红油豆瓣酱煸炒出香，下入白糖炒融化，下入花椒碎，加 40ml 清水，不停搅拌至酱汁粘稠。","下入炸好的鸡块、土豆块、青椒片，搅拌均匀后出锅。"],"tips":"- 不舍得使用宽油油炸的话，可改用更少的油煎鸡块和土豆块。会增长用时，部分影响口感，但不会影响总体味道。\n- 参考资料：北大餐饮中心官方资讯","kcal":1300.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%B9%B2%E7%85%B8%E4%BB%94%E9%B8%A1/%E5%B9%B2%E7%85%B8%E4%BB%94%E9%B8%A1%E6%88%90%E5%93%81.jpg"},{"id":"htc-e4f312a87ba6fab8","name":"广式萝卜牛腩","course":"main","category":"荤菜","path":"dishes/meat_dish/广式萝卜牛腩/广式萝卜牛腩.md","ingredients":["牛腩","白萝卜","姜片","蒜瓣","葱","八角","桂皮","干辣椒","香叶","南乳","柱侯酱","蚝油","酱油","冰糖","盐","老抽"],"amountText":"一份正好够 3-4 人吃。\n\n- 牛腩 500g\n- 白萝卜 1 根\n- 姜片 8 片\n- 蒜瓣 5 片\n- 葱结 一把\n- 八角 2 片\n- 桂皮 1 小块\n- 干辣椒 2 个\n- 香叶 2 片\n- 南乳 1 块\n- 柱侯酱 30g\n- 蚝油 15g\n- 酱油 15g\n- 冰糖 10g\n- 盐 5g\n- 老抽 15g","steps":["萝卜滚到切块备用","牛腩整块焯水，加入 2 片姜和一把葱结，等水开之后煮 5-10 分钟，然后捞出切件","将牛腩切块，切成自己喜欢的大小（牛腩焯过水，待会儿焖的时候基本不会缩水了，大块的会焖相对就一点的时间）","准备焖牛腩的酱料，将南乳、柱侯酱、酱油、蚝油、糖、盐按上面的量调和（冰糖刚刚没了换成了白糖）","热锅下油，将姜蒜爆香，放入牛腩，炒至干身，加入调好的酱料，炒香，如果喜欢色泽浓一点的可以加一点老抽润色一下","调料充分混合之后倒入热水","将牛腩换到汤锅中，放入桂皮、八角、香叶和干辣椒，焖大概 2 个小时","牛腩焖到半软之后加入白萝卜继续焖 30 分钟","等到萝卜焖软之后就完成，一锅浓香的萝卜牛腩就完成了"],"tips":"","kcal":483.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%B9%BF%E5%BC%8F%E8%90%9D%E5%8D%9C%E7%89%9B%E8%85%A9/%E5%B9%BF%E5%BC%8F%E8%90%9D%E5%8D%9C%E7%89%9B%E8%85%A9.webp"},{"id":"htc-ca670c5a113ea88e","name":"徽派红烧肉","course":"main","category":"荤菜","path":"dishes/meat_dish/徽派红烧肉/徽派红烧肉.md","ingredients":["五花肉","白砂糖","食用油","生抽","蚝油","老抽","姜片","蒜头","料酒","葱","五香粉","盐"],"amountText":"每份：\n\n* 五花肉 300 g\n* 白砂糖 100 g\n* 食用油 200 g\n* 生抽 10 ml\n* 蚝油 5 ml\n* 老抽 5 ml\n* 姜片 2 片\n* 蒜头 3 颗\n* 料酒 100 ml\n* 葱 1 根\n* 五香粉 10 g\n* 盐 10 g","steps":["五花肉切块，每块 2-3 cm 大小","锅中加入 150 ml 食用油，倒入五花肉，煎炸 2 分钟 后，加入盐，翻炒五花肉，2 分钟 后出锅","锅中加入 50 ml 食用油，倒入白砂糖，翻炒到咖啡色","倒入五花肉，翻炒 30 S ，加入姜片、蒜头后翻炒 30 S","加入料酒，五香粉、葱，加入水没过五花肉，盖上锅盖煮 10 分钟","加入生抽、老抽、蚝油，中火煮 20 分钟","开锅，大火烧汁，端盘"],"tips":"* 葱是整根，不需要切碎\n* 步骤二加盐的目的是锁住五花肉的油脂\n* 制作过程，用部分五花肉做了水煮处理，跟未处理的一起做后续制作，发现未水煮的肉质更 Q 弹","kcal":3847.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E5%BE%BD%E6%B4%BE%E7%BA%A2%E7%83%A7%E8%82%89/1.jpeg"},{"id":"htc-36c6b1b2610cd383","name":"意式烤鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/意式烤鸡.md","ingredients":["鸡腿肉","盐","黑胡椒","橄榄油","蒜","柠檬汁","欧芹"],"amountText":"- 鸡腿肉用量通常来说为 1-2 个/人\n- 盐用量为 2 g/人\n- 黑胡椒用量为 0.5 g/人\n- 橄榄油用量为 5 ml/人\n- 蒜用量为 1 瓣/人\n- 柠檬汁用量为 5ml/人\n- 欧芹用量为 1 根/人\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["鸡腿肉涂上盐、黑胡椒、橄榄油和蒜末","放入预热至 180 度的烤箱中，烤 30-40 分钟或至熟","欧芹切成碎末备用","柠檬挤出汁备用","烤好的鸡肉取出，淋上柠檬汁","撒上欧芹碎即可"],"tips":"- 烤制时可以将鸡肉淋上蜂蜜或其他烤肉酱提升口感\n- 烤箱预热至 180 度，烤制时间根据鸡肉的大小和厚度而定，需确保鸡肉熟透\n- 鸡肉必须全熟才能吃，吃未全熟的鸡肉可能会导致食物中毒和感染细菌，如沙门氏菌和福氏杆菌等。","kcal":315.0,"difficulty":"★★★"},{"id":"htc-96dd22806c801283","name":"新疆大盘鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/新疆大盘鸡/新疆大盘鸡.md","ingredients":["花椒，香叶，香果，干线椒，大蒜，大葱","油，盐，生抽，蚝油，料酒（可拿啤酒），白糖","鸡肉（鸡腿肉最好），土豆，菜椒和甜椒（可以不用，加上配色好看）"],"amountText":"2 人食用\n\n- 两个火枪腿的鸡肉（这大约是 1kg ）\n- 土豆 2 个适中大小：750g\n- 大葱 100g\n- 菜椒甜椒各一个，各 50g\n- 白糖 20g\n- 干线椒 5 个\n- 大蒜 4 瓣\n- 油 50g","steps":["肉先剁好，块状，用清水+盐浸泡 5 分钟，去除血水，去腥，然后空干水","葱蒜辣椒土豆等洗干净，土豆削皮","葱白切长段，长度 4cm 一段，菜椒和线椒切块状","土豆切成滚刀土豆，即切一刀动滚动一下，一块土豆大概有 4cm*4cm 大小即可","炒糖色：先将油加入锅中，然后将白砂糖放入，用锅铲来回搅拌，将糖炒化，然后炒出焦黄色，此时将空干水的鸡肉倒入锅中翻炒，进行上色","放入花椒，香叶，香果，干线椒等进行翻炒","放入 5g 盐，生抽 7ml，蚝油 10g ，料酒 100g，倒入 1 升清水，料酒可以用啤酒代替","调至中火，将水烧开，调制中小火慢炖入味","当水收至鸡肉即将露出时，将土豆放在锅表面：注意不要翻动土豆，就盖在表面，不然翻到下面容易粘锅，继续盖锅盖炖，炖一会后将大葱，菜椒和甜椒放入，继续炖。","炖到汁收的差不多时可以进行翻面，将土豆与汤汁相吸，最后关火盛出。","另：此做法可以吃面，买粗面剂子，将粗面剂子压扁，然后用手拉成宽面，一定要是宽面，下好后可以放入到大盘鸡中，与汤汁搅拌味道极佳！"],"tips":"","kcal":1108.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E6%96%B0%E7%96%86%E5%A4%A7%E7%9B%98%E9%B8%A1/%E5%A4%A7%E7%9B%98%E9%B8%A1.jpeg"},{"id":"htc-2616a5a03457ab9f","name":"无骨鸡爪","course":"main","category":"荤菜","path":"dishes/meat_dish/无骨鸡爪/无骨鸡爪.md","ingredients":["鸡爪","姜","料酒","大葱","大蒜","小米辣","洋葱","生抽","蚝油","黑醋（推荐陈醋）","白糖","盐","花椒油","香菜","柠檬"],"amountText":"一份正好够 2-3 个人吃。\n\n- 鸡爪 1kg\n- 姜 4 片\n- 料酒 65g\n- 大葱 3 段（5cm 一段）\n- 大蒜 10 瓣\n- 小米辣 4 个少辣，6 个中辣，12 个大辣（推荐大辣）\n- 洋葱 （半个）\n- 生抽 75g = 15g * 5\n- 蚝油 30g = 15g * 2\n- 黑醋（推荐陈醋） 50g\n- 白糖 10g\n- 盐 3g\n- 花椒油 10ml\n- 香菜 3 颗\n- 柠檬 2 颗（以 1 颗为单位来调整酸度）","steps":["用剪刀 / 刀 把鸡爪上的指甲的部分全部剪掉 包括指甲下面的肉和骨头，让它一点指甲都不剩","用水把他们洗干净，放一边","把鸡爪放入大锅中，准备去腥味","大葱，料酒，姜 全放进去","加水没过鸡爪","大火煮开 中途可以把浮末捞起来","水开100度，沸腾后等 10 分钟","关火，捞出来，把水沥干，洗干净，放入盆里","这一步可以省略，此步骤大约花费 2 小时","放入冰箱，冷冻层 20 分钟","把全部放入不是冷冻层的冰箱，然后分批10个一批拿出来去骨","从手指（鸡爪的）最前端开始，每只手指都要用刀划开划到它的手背部分","再从手背部用刀分划开至整个手臂","把每只手指关节处都掰一掰按手指出声音时那种","按着它的手指最前端，往里推，每只手指都一样，先推到中间手掌手背部分","每只手指皮脱离后，从手掌开始往手臂部分推直到整个脱下来了","放入碗中，备用","小米辣 切均匀小颗","大蒜，洋葱，香菜切碎","柠檬对半切开，把柠檬汁挤入鸡爪的容器里","把全部调料倒入装鸡爪的容器，小米辣，大蒜，洋葱和香菜也放进去","抓拌均匀","放入冰箱一个晚上（6 个小时）","调配好后全部放入准备好的鸡爪"],"tips":"- 操作时，需要注意观察沸腾的水位线，如发现低于 3/4 的食材应加热水至没过食材。\n- 鸡爪去骨教程 ：bili_89324373958","kcal":815.0,"difficulty":"★★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E6%97%A0%E9%AA%A8%E9%B8%A1%E7%88%AA/%E6%97%A0%E9%AA%A8%E9%B8%A1%E7%88%AA.jpg"},{"id":"htc-c5fddf9813b2dc7a","name":"杀猪菜","course":"main","category":"荤菜","path":"dishes/meat_dish/杀猪菜.md","ingredients":["血肠","酸菜","排骨","料酒","辣椒","香叶","八角","葱结","香油","菜籽油","蒜"],"amountText":"这道菜适合 2-3 人一起吃。这道菜每份应该加入的材料有：\n\n- 血肠 200 克\n- 酸菜 500 克\n- 排骨 400 克\n- 料酒 10 克\n- 蒜瓣 5 个\n- 姜粉 5 克\n- 干辣椒 5 个\n- 香叶 2 片\n- 八角 1 个\n- 葱结 1 个\n- 香油 10 克\n- 菜籽油 10 克\n- 盐 5 克\n- 蘸料：辣椒油 5 克、生抽 10 克、蒜蓉 5 克、香油 2 克。","steps":["血肠用牙签多扎一些小孔，然后放水中小火煮十分钟，不要让水烧开，保持 80 度，否则血肠非常容易爆开。","煮好的血肠切块备用。","排骨放料酒焯水，控干水分备用。","锅内放入菜籽油，放蒜瓣，干辣椒，姜粉炒香。","放入排骨翻炒至表面金黄。","酸菜洗净拧干水分，放入锅中，加入香油翻炒，香油可以更好的去除酸味而且让酸菜更香，大火翻炒二分钟。","加入 600 毫升热水。","转入电压力锅，加香叶，八角，葱结，盐。","浓香模式压 40 分钟。","到时间后放气开盖。加入血肠和枸杞，盖上锅盖焖二分钟即可，血肠是熟的，不需再加热。","倒入盆中，按照上表调制蘸料，即可开吃。"],"tips":"","kcal":1657.0,"difficulty":"★★★★"},{"id":"htc-abbf66d7a0c12870","name":"枝竹羊腩煲","course":"main","category":"荤菜","path":"dishes/meat_dish/枝竹羊腩煲/枝竹羊腩煲.md","ingredients":["羊腩","腐竹","柱侯酱","腐乳","南乳","老抽","料酒","蚝油","清水","冰糖","葱段","姜片","香菇","洋葱或红葱头","蒜瓣","香叶","八角","桂皮","其余配菜例如马蹄、土豆或者萝卜可依据个人喜好自行添加"],"amountText":"每份：\n\n- 羊腩 500g\n- 炸腐竹 30g-50g\n- 柱侯酱 30g\n- 腐乳 40g\n- 南乳 35g\n- 老抽 5ml\n- 辣椒油 5ml\n- 清水 500ml\n- 冰糖 20g\n- 砂糖 10g\n- 小葱 5 根\n- 姜片 6-8 片\n- 香菇 7-8 个\n- 洋葱 1 个或红葱头 4 - 5 个\n- 蒜瓣 7-8 瓣\n- 香叶 1 片\n- 八角 4-5 个\n- 桂皮 10g","steps":["准备工作: 香菇提前浸泡 2 - 3 小时至变软。腐竹提前浸泡 30 分钟至变软","准备酱汁 1: 南乳、柱侯酱、20g 腐乳、老抽放入同个小碗中搅拌均匀","准备酱汁 2: 20g 腐乳、砂糖、辣椒油放入同个小碗搅拌均匀","泡好的香菇去除根部","泡好的腐竹切成 5cm 的小段，挤干水分","洋葱去皮切丝。也可以用去皮红葱头进行替代，口味更佳。","小葱切成大约 5cm 的葱段","羊腩冷水下锅，放入 2 - 3 片姜片，倒入凉水，大火煮至水滚后关火","捞出羊腩，放入准备好的冷水盆中放凉，使其更有嚼劲","锅烧热后放入冷油，放入 4 - 5 片姜片、洋葱/红葱头、葱白段、7 - 8 瓣蒜瓣进行爆香","放入冷却好的羊腩，用筷子搅拌大约 2 - 5 分钟直至出现金黄色","放入调好的酱汁 1 ，翻炒大约 2 分钟至颜色均匀","倒入清水至刚好没过食材","放入香菇、冰糖、香叶、八角、桂皮","加盖转小火炖 90 分钟","开盖加入腐竹，加盖转中火煮 20 分钟","开盖加入酱汁 2 搅拌均匀","关火，出锅前加入葱绿段或香菜"],"tips":"- 此菜属于粤菜，正宗做法多会添加马蹄。考虑到萝卜青菜各有所爱，也可根据个人口味替换成土豆、萝卜等其他食材\n- 参考资料：[枝竹羊腩煲 Lamb Stew with Bean Curd Sheet [by 點Cook Guide]](https://www.youtube.com/watch?v=ThVDpVoToDQ)","kcal":2391.0,"difficulty":"★★★★★"},{"id":"htc-1473dff6924a687c","name":"柱候牛腩","course":"main","category":"荤菜","path":"dishes/meat_dish/柱候牛腩/柱候牛腩.md","ingredients":["炖煮锅，高压锅（可选，但极度推荐！）","牛腩（首选坑腩，带筋的部位）","柱候酱（核心酱），郫县豆瓣酱，南腐乳，叉烧酱（可选），蚝油， 老抽，生抽","花雕酒，白酒","香叶， 花椒，八角，干辣椒，丁香，甘草，干辣椒，小米辣（可选），姜，蒜"],"amountText":"以下为一份两人食用的量：\n\n- 牛腩 500-600g\n- 姜 30g\n- 蒜半头\n- 小米辣 1 条（可根据口味调整用量）\n- 香叶 2 片\n- 花椒 0.5g\n- 八角 2 个\n- 干辣椒 3 个（可根据口味调整用量）\n- 丁香 3 个\n- 甘草 2 片\n- 南腐乳 2 块\n- 郫县豆瓣酱 15g\n- 冰糖 10g\n- 花雕酒 10g\n- 白酒 20g\n- 柱候酱 50g\n- 蚝油 20g\n- 老抽 5g\n- 生抽 60g\n- 叉烧酱 20g","steps":["先把辅料备好：\n碗 1：姜切成 1.5cm\\*1.5cm 的小块，半头蒜剥好皮，如果有小米辣切成 1cm 小段\n碗 2：放入 2 片香叶，0.5g 花椒，2 个八角，3 个干辣椒，3 个丁香， 2 片甘草\n碗 3: 放入 2 块南乳\n碗 4: 放入 15g 豆瓣酱\n碗 5: 放入 10g 冰糖\n碗 6：倒入花雕酒 10g 和白酒 10g\n碗 7：加入 50g 柱候酱，20g 蚝油，20g 叉烧酱，5g 老抽，60g 生抽","牛肉不用切，直接冷水下锅，开大火焯水，水沸腾时将牛肉捞出","冲洗牛肉表面的杂质后，切成 4cm\\*4cm\\*4cm 的大块，控干水后放入碗中备用","大火，热锅下油，把碗 1（姜、蒜、小米辣）倒入锅中，炒香","中小火，倒入碗 2（香料），翻炒均匀，大概 30 秒","中小火，放入碗 3（南乳），用锅铲把南乳压碎","中小火，放入碗 4（豆瓣酱），翻炒均匀，大概 30 秒","中小火，放入碗 5（冰糖），炒至融化","中小火，下入牛腩，炒至牛肉上色","大火，沿锅边淋入碗 6（酒），快速翻炒，炒至牛肉表面略微焦褐","倒入碗 7（酱料），快速翻炒，留意底层汁水，炒至不停冒小气泡，汤汁略微浓稠","将锅内全部食材转移至另一个炖煮锅或高压锅，加水淹过食材","根据使用的锅来选择炖肉的时间：\na. 普通炖煮锅：小火炖煮 3 个小时\nb. 高压锅：压 40 分钟","时间到后开盖调味，如果不够咸加盐或生抽（少量加，不断尝味道，直到合适），不够甜则同理加糖","调好味道后便可以把牛腩先捞出","如果要吃萝卜土豆，则削皮切成 2cm 厚片倒入锅中煮 10 - 15 分钟（或煮至想要吃的口感），如果是高压锅则在加压煮 5 分钟","煮好后捞出萝卜土豆和牛腩放一起","把汤汁过滤淋入碗中"],"tips":"- 参考: 柱候牛腩+茅根马蹄竹蔗水教程\n- 操作高压锅要注意安全哦！","kcal":980.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E6%9F%B1%E5%80%99%E7%89%9B%E8%85%A9/%E6%9F%B1%E5%80%99%E7%89%9B%E8%85%A9.jpeg"},{"id":"htc-b14f5054692bfa3e","name":"桂林十八酿","course":"main","category":"荤菜","path":"dishes/meat_dish/桂林十八酿/桂林十八酿.md","ingredients":["容器(Wrapper)—— 管状物即可：","青椒、苦瓜、茄子、田螺、豆腐、香菇、南瓜花","柚子、笋、冬瓜、香芋、蒜、番茄、豆芽、蛋、香菌","原则：万物皆可酿","馅料(Filling)—— 肉馅为主：","猪肉馅（基础款，肥瘦比例 3:7）","虾滑馅（fork 版本）","鱼肉馅","混合馅（猪肉 + 虾滑，猪肉 + 螺肉等自由组合）"],"amountText":"18 种容器 × 4 种馅料 = 72 种组合，实际常用组合约 20 余种。\n\n核心公式：**管状物 + 肉馅 + 煎/焖 = 酿**","steps":["所谓\"酿\"，就是找一个中空的管状食材作为容器，把调好味的肉馅塞进去，再煎或焖熟。","以两道已收录的酿菜为例：","青椒酿：青椒去籽挖空 → 塞入猪肉馅或虾滑 → 煎至虎皮色 → 酱汁焖煮","田螺酿：田螺焯水取肉 → 螺肉与猪肉剁碎混合 → 塞回螺壳 → 紫苏薄荷焖煮","换成其他管状食材，同样的工序再来一遍，就是一道新菜。苦瓜酿、茄子酿、豆腐酿……皆是如此。","酿心（馅料）同样可以变化：","猪肉馅：最基础通用的选择，肥瘦 3:7 口感最佳","虾滑馅：鲜甜弹牙，青椒酿里常用","螺肉猪肉混合馅：田螺酿的灵魂，螺肉与猪肉 1:1，加紫苏薄荷","混合馅：猪肉 + 虾滑混搭，鲜甜与油脂香兼得","一个容器配一种馅，换一个就是一道新酿。当地有\"万物皆可酿\"的说法，正是这个道理。","将\"容器\"与\"馅料\"解耦，二者独立变化、自由组合：","text","抽象层（Abstract Wrapper）：管状物（CylindricalContainer）","├── 青椒酿 extends CylindricalContainer","├── 苦瓜酿 extends CylindricalContainer","├── 茄子酿 extends CylindricalContainer","├── 螺蛳酿 extends CylindricalContainer","├── 豆腐酿 extends CylindricalContainer","├── 香菇酿 extends CylindricalContainer","├── 南瓜花酿 extends CylindricalContainer","├── 柚子酿 extends CylindricalContainer","├── 笋酿 extends CylindricalContainer","├── 冬瓜酿 extends CylindricalContainer","├── 香芋酿 extends CylindricalContainer","├── 蒜酿 extends CylindricalContainer","├── 番茄酿 extends CylindricalContainer","├── 豆芽酿 extends CylindricalContainer","├── 蛋酿 extends CylindricalContainer","├── 香菌酿 extends CylindricalContainer","└── ... 万物皆可酿","实现层（Filling Implementation）：肉馅（MeatFilling）","├── 猪肉馅 implements MeatFilling","├── 虾滑馅 implements MeatFilling","├── 鱼肉馅 implements MeatFilling","└── 混合馅 implements MeatFilling  // 猪肉 + 虾滑，猪肉 + 螺肉...","换一个 wrapper 就是一道新菜，换一种 filling 又是一个变体。"],"tips":"已有菜谱\n\n- 青椒酿 — 青椒酿肉 / 虾滑酿青椒（fork 版本）\n- 田螺酿 — 螺肉猪肉 1:1，配紫苏薄荷\n\n酿菜图鉴","kcal":468.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E6%A1%82%E6%9E%97%E5%8D%81%E5%85%AB%E9%85%BF/arch.png"},{"id":"htc-4217ebd7f1e5c453","name":"梅菜扣肉","course":"main","category":"荤菜","path":"dishes/meat_dish/梅菜扣肉/梅菜扣肉.md","ingredients":["五花肉","梅菜","五香粉","食用油","白砂糖","老抽","生抽","小米椒","蒜末","食用盐","鸡精"],"amountText":"每份：\n\n* 五花肉 200 g\n* 梅菜 30 g\n* 五香粉 2 g\n* 食用油 300 ml\n* 白砂糖 5 g\n* 老抽  30 ml\n* 生抽  20 ml\n* 小米椒  1 个\n* 蒜末 10 g\n* 食用盐 2 g\n* 鸡精 2 g","steps":["梅菜放到清水中，浸泡 1 小时","锅中倒入 50 ml 食用油，将整个五花肉猪皮朝下，放到锅中 1 分钟 ，取出挂掉猪皮 【可选】","锅中加入开水，放入五花肉，大火煮 20 分钟 （筷子可以插进五花肉），取出五花肉","在五花肉表面涂抹均匀老抽、五香粉、白砂糖，放置 15 分钟","起锅烧油，加入五花肉，中火油炸直至两面金黄色（3-5 分钟）","起锅烧油，倒入梅菜，加上小米椒、蒜蓉、鸡精、食用盐后翻炒，直至炒干梅干菜水分","五花肉切片（后端 0.5-1 cm）,放在大碗中，散上梅干菜","中火蒸 45 分钟","拿个盘子倒盖在五花肉大碗中，将五花肉倒在盘子中"],"tips":"* 制作过程中发现，脆皮五花肉真香 Orz~\n* 不喜欢吃甜的可以去掉白砂糖，不影响主流程\n* 倒数第二个步骤，可以根据个人喜好调整时间\n* 炒干梅干菜的作用是为了后续吸油（盲猜）","kcal":3756.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E6%A2%85%E8%8F%9C%E6%89%A3%E8%82%89/1.jpeg"},{"id":"htc-f43c7cdf6c27f066","name":"椒盐排条","course":"main","category":"荤菜","path":"dishes/meat_dish/椒盐排条.md","ingredients":["大排","鸡蛋","盐","椒盐粉","葱姜水","面粉","淀粉","吉士粉（增色增香，没有可以不放）","水","油"],"amountText":"每次制作前需要确定计划做几份。一份够 1 - 2 个人吃。\n\n- 大排 4 块（大约 360 克）\n- 鸡蛋 1 个 50 g\n- 盐 1 g\n- 椒盐粉 10 g\n- 葱姜水 100 ml\n- 面粉 80 g\n- 淀粉 80 g\n- 吉士粉 2-3 g（增色增香，没有可以不放）\n- 水 10 g\n- 油 10 g","steps":["大排洗干净，剔骨，用刀面拍松，切成厚片，再改成粗条。","加入椒盐粉，搅匀，待到出胶质了分次加入葱姜水，放入冰箱腌制 20 分钟。","制作炸糊。放入 80 g 面粉，20 g 淀粉（注意是 20 g 淀粉，剩下 60 g 备用），2 - 3 g 吉士粉，盐 1 g。","打入一个鸡蛋，搅拌，再分次加入水 100 g ，再加 10 g 油，反复搅拌。直到炸糊完全调开，略粘稠即可。","取出剩余的 60 g 淀粉，取出排条，裹上一层淀粉，再裹上面糊。","锅中加入油，能没过食材即可，加热到大约 150 ℃ - 160 ℃ 。下入排条炸成浅金黄色后捞出。刚下入排条时可能会有粘连，不要动。待排条定型后可用筷子翻动，即可分开。","待油温再次升高到 150 ℃ - 160 ℃ 时，下入排条复炸至金黄色后捞出。","撒上椒盐粉，搅拌均匀后出锅。"],"tips":"- 也可以用面包糠代替炸糊，但口感差距很大。\n- 炸糊也可以用来炸鸡腿、炸鱼等。\n- 参考：椒盐排条的做法","kcal":1290.0,"difficulty":"★★★★"},{"id":"htc-0d138afee09924fb","name":"水煮牛肉","course":"main","category":"荤菜","path":"dishes/meat_dish/水煮牛肉/水煮牛肉.md","ingredients":["牛肉","豆芽","鸡蛋","香菜","豆瓣酱","料酒","淀粉","干辣椒粉","姜","蒜","红辣椒","蚝油"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n这是一份的量：\n\n- 牛肉 300g\n- 豆芽 100g\n- 鸡蛋 1 个\n- 香菜 5 根\n- 豆瓣酱 10g\n- 料酒 10ml\n- 淀粉 15g\n- 干辣椒粉 5g\n- 姜 20g\n- 蒜 3 瓣\n- 红辣椒 1 根\n- 蚝油 8g","steps":["牛肉洗干净切片。","加入 15g 姜丝，1 个鸡蛋，15g 淀粉，8g 蚝油，10ml 料酒搅拌均匀，腌制 15 分钟。","香菜洗干净切好。","锅里倒油，加入豆瓣酱，5g 姜丝，蒜片。","倒入开水，煮成红汤。","豆芽洗干净去掉尾须，放进开水里焯熟。","将豆芽铺入碗底。","将牛肉片一片一片的放进红汤中，煮熟以后捞出。","将牛肉铺在豆芽上，撒上香菜梗。","撒上香菜叶，辣椒粉，辣椒圈。","另起锅烧热油，将热油淋在菜上面，就完成了。"],"tips":"- 参考: 水煮牛肉的详细步骤","kcal":431.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E6%B0%B4%E7%85%AE%E7%89%9B%E8%82%89/sznr1.jpg"},{"id":"htc-b898ff51880d2d8b","name":"水煮肉片","course":"main","category":"荤菜","path":"dishes/meat_dish/水煮肉片.md","ingredients":["猪里脊肉","食用盐","胡椒粉","生抽酱油","料酒","鸡蛋清","土豆淀粉","植物油","豆芽","凤尾","芹菜","蒜苗","大蒜","生姜","红泡椒","青花椒","干辣椒","红油豆瓣","鸡精","白砂糖","小葱","菜籽油"],"amountText":"- 里脊肉的用量为 300g\n- 小葱 2 根\n- 生姜 10g\n- 大蒜 20g\n- 红泡椒 20g（根据受辣程度选择 0-40 g）\n- 蒜苗 2 根\n- 芹菜 3 根\n- 红油瓣酱 5ml\n- 鸡精 1.5g\n- 生抽酱油 5g\n- 食用盐 5g\n- 胡椒粉 2g\n- 料酒 3g\n- 鸡蛋清  1 个\n- 土豆淀粉 7g\n- 植物油 280g（根据情况选择，想吃重油就多加 100g）\n- 菜籽油 200g（根据情况选择，想吃重油就多加 100g）\n- 绿豆芽 100g\n- 凤尾 1 根\n- 白砂糖 1g\n- 小米辣干辣椒 20g（根据受辣程度选择 0-40g）\n- 青花椒 5g（根据情况选择，想吃麻就多 5g）","steps":["里脊肉改刀成小块，再切成 2 毫米薄片（可根据自己的口感改进），放入碗中，加入清水清洗两遍来去除血水和杂质，捞出挤干水分备用。","碗中加入食用盐 1.5g，胡椒粉 1g，生抽酱油 5g，料酒 3g，然后朝着一个方向搅拌 2 分钟，使其入味。","另外准备一个碗，加入一个鸡蛋清，加入 7g 土豆淀粉，一个方向搅拌均匀，倒入肉中\n再次一个方向搅拌均匀（肉表面就形成了润滑膜，这样会使肉更加鲜嫩）\n最后再加入 30g 植物油轻轻搅拌（防止肉片粘连）。","绿豆芽 100g，凤尾 1 根（改刀成小条），芹菜 3 根切成小段，蒜苗 2 根拍散切成小段。","大蒜 20g 剁碎，生姜小块剁碎，红泡椒 20g 剁碎。","小米辣干辣椒 15g，青花椒 3g，锅内加入油滑锅，油稍许热了将多余的倒出备用留 50g 底油，下入干辣椒、花椒，开小火炒香，切记不要炒糊（颜色要变黑即可），倒出在菜板上剁细。","锅烧热，放入 100g 植物油烧至 6 成热，加入 2g 青花椒、干辣椒爆香，配菜下锅，加入 1g 食用盐，炒至断生，盛入碗中垫底备用。","锅洗干净，加入 150g 植物油烧至 6 成热，加入制作好的姜蒜红泡椒，爆香后加入豆瓣 10g，开小火把豆瓣爆香炒出红油即可。","加入 800 毫升清水（根据实际情况选择），大火烧开，转小火调味，加入食用盐 2.5g，鸡精 1.5g，1g 白砂糖提鲜，1g 胡椒粉，5g 水淀粉（根据实际情况选择）将汤汁收浓稠一点。","汤汁开后，开小火将腌制好的肉片分开依次下锅，然后开中火将肉片烫熟，用锅铲轻轻推动一下避免粘连，待汤汁烧开，肉片熟后捞出放入碗中配菜上，再将原汤倒入（不超过菜品）。","碗中均匀撒上刀口辣椒、蒜蓉和葱花。","锅洗干净，加入 200g 菜籽油，烧至 7 成热，然后一次性均匀泼在碗中肉片上（注意安全），美味完成。"],"tips":"- 垫底的蔬菜根据自己口味选择（蘑菇、白菜、油麦菜等）。\n- 刀口辣椒制作嫌麻烦也可以直接用干辣椒段和青花椒代替。\n- 特别注意肉的腌制（搅拌的时候朝着一个方向、血水处理干净），保证肉滑嫩（鸡蛋清、淀粉搅拌均匀）。\n- 水煮牛肉也可以按照这个做法。\n\n参考资料\n\n- 美食作家王刚R","kcal":361.0,"difficulty":"★★★★★"},{"id":"htc-401011c583625d48","name":"洋葱炒猪肉","course":"main","category":"荤菜","path":"dishes/meat_dish/洋葱炒猪肉.md","ingredients":["洋葱","猪肉片","蕃茄酱","麻油"],"amountText":"每份：\n\n食材\n\n- 洋葱 一颗 （是主角，喜欢吃洋葱可以多半颗～一颗）\n- 猪肉 (250g)\n- 蒜头 （3 瓣）\n\n调味料\n\n- 食用油 (15ml)\n- 黑胡椒 (1.25g)\n- 酱油 (30ml)\n- 糖 (15g)\n- 麻油 (5ml)\n- 番茄酱 (15ml)\n- 料酒 (15ml)\n\n备注：可以考虑购买[茶匙，大匙](https://www.sohu.com/a/127293243_570657)来精准确定用料的量。","steps":["洋葱切片，猪肉，蒜头拍碎，以及混合上述调味料备用","炒锅内倒入 1 大匙食用油（等待 10 秒让油温升高），倒入猪肉","炒至变色后下蒜头炒香盛起备用","原锅下洋葱翻炒 3~4 分钟后加入调味料炒匀","下刚盛起备用的猪肉翻炒至猪肉熟后","待猪肉熟后再翻炒 1、2 分钟即可起锅"],"tips":"- 猪肉可选猪肩肉片或是切好的肉丝看个人喜好\n\n参考资料\n\n- 爱料理","kcal":979.0,"difficulty":"★★★"},{"id":"htc-abe023d49637389d","name":"淄博烧烤","course":"main","category":"荤菜","path":"dishes/meat_dish/淄博烧烤/淄博烧烤.md","ingredients":["猪五花肉","小薄饼（市售现成）","大葱","芝麻酱","甜面酱","芝麻盐","烧烤炉","烤网","炭火或燃气"],"amountText":"每份为 1 个人吃的量，多人按比例加量即可。\n\n每份：\n\n- 猪五花肉 200g\n- 小薄饼 5 张\n- 大葱 1 根（约 100g）\n- 芝麻酱 20g\n- 甜面酱 15g","steps":["五花肉切成厚度不超过 2cm 长的块，并串成串。（五花肉可以预先腌制一下，味道更佳）","大葱切成 5cm 长的葱段，备用","芝麻酱加 10ml 温水调稀，与甜面酱混合均匀，备用（可以换成\"芝麻盐\"）","点燃炭火，等待炭火烧至通红无明火状态（约 15 分钟）","将五花肉串均匀摆在在烤网上，烤至*底面焦黄出油*后翻面","继续烤制约 2 - 3 分钟，至*两面焦黄、边缘微焦*后取下","取一张小薄面饼平铺，抹上 3 - 4g 混合酱料","放上烤好的肉片和 1 - 2 段大葱，卷起即可食用"],"tips":"- 五花肉切片时建议放入冰箱冷冻 30 分钟后再切，更易切块。\n- 炭火烤制风味优于燃气，有条件建议使用木炭。\n- 酱料可根据个人口味调整芝麻酱与甜面酱的比例，也可以换成芝麻盐。","kcal":650.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E6%B7%84%E5%8D%9A%E7%83%A7%E7%83%A4/%E6%B7%84%E5%8D%9A%E7%83%A7%E7%83%A4.jpg"},{"id":"htc-575da7e2ff66eabf","name":"清蒸鳜鱼","course":"main","category":"荤菜","path":"dishes/meat_dish/清蒸鳜鱼/清蒸鳜鱼.md","ingredients":["鳜鱼","大葱","小葱","生抽","红辣椒","姜片","食用油"],"amountText":"每份（约 2 人份）：\n\n- 鳜鱼 500g\n- 大葱 1 节\n- 小葱 2 根\n- 生抽 30g\n- 红辣椒 1 颗\n- 姜片 3 片\n- 食用油 20ml","steps":["食材处理：\n鳜鱼从腹部切开，去除鱼鳃和内脏，打去鱼鳞，用到在表皮上刮去粘液（这一步也可让热心摊主处理）\n鳜鱼身上打上花刀，放姜片，有条件的可以放点猪油，装盘在下面垫一个筷子，便于蒸制时受热均匀\n大葱划开后去除中间的芯，只保留外面两层\n小葱划开备用\n红椒去除辣椒籽和里层辣椒肉备用\n将准备好的大葱、小葱、辣椒码在一起，切成丝泡在水里备用","炒制过程：\n锅里加水，水量大一些，水热后放入鳜鱼，盖上锅盖，大火蒸制 8 - 10 分钟，蒸鱼四字窍门：汽大火足\n蒸鱼过程，另起一个过热油，油需要烧到冒烟\n蒸制结束后，倒掉蒸鱼的水，去除姜片，放上葱丝，浇上热油\n在倒入生抽或蒸鱼豉油即可上桌"],"tips":"- 注意事项：\n  1. 鳜鱼背部鱼鳍容易伤人，处理时候需要注意，最好用剪刀剪掉\n  2. 蒸制时间需要根据鱼的大小调整，蒸鱼的关键在于水多汽大火足","kcal":359.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E6%B8%85%E8%92%B8%E9%B3%9C%E9%B1%BC/%E6%B8%85%E8%92%B8%E9%B3%9C%E9%B1%BC%E6%88%90%E5%93%81%E5%9B%BE.jpg"},{"id":"htc-c57bcc7e9419062d","name":"湖南家常红烧肉","course":"main","category":"荤菜","path":"dishes/meat_dish/湖南家常红烧肉/湖南家常红烧肉.md","ingredients":["带皮五花肉","干小米椒🌶（根据个人情况而定）","姜","生抽","老抽","香叶","桂皮","八角","冰糖","料酒","盐","冰糖（锁油上色）","食用油","开水"],"amountText":"一份正好够 2 人吃。\n\n- 五花肉：500g\n- 食用油：10g\n- 香叶 5 片\n- 姜 3 片\n- 桂皮 1 小块\n- 冰糖 6 颗\n- 料酒 20 克\n- 生抽 5 克\n- 老抽 2 克\n- 盐 2 克\n- 八角 3 颗","steps":["带皮五花肉洗净冷水下锅，加入姜片 2~3 片去腥味，煮到沸腾捞出冷水冲净白沫","五花肉切块，尺寸 1.5cm*1.5cm 块状大小","热锅加入油，加入冰糖小火搅拌至焦糖色即可，加入切好的五花肉，中火翻炒上色","加入备好的姜片、八角、桂皮、生抽、老抽、料酒、干小米椒、盐，小火翻炒 1 分钟，加开水没过肉","加盖中火煮沸，转小火慢顿 30 分钟，慢炖期间，间隔 10 分钟搅拌一次防止粘锅","小火慢炖汤汁剩三分之一的时，调成中火收汁出锅。"],"tips":"","kcal":1348.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E6%B9%96%E5%8D%97%E5%AE%B6%E5%B8%B8%E7%BA%A2%E7%83%A7%E8%82%89/%E6%B9%96%E5%8D%97%E5%AE%B6%E5%B8%B8%E7%BA%A2%E7%83%A7%E8%82%89.jpeg"},{"id":"htc-6a4a7145b1369b5d","name":"湘祁米夫鸭","course":"main","category":"荤菜","path":"dishes/meat_dish/湘祁米夫鸭/湘祁米夫鸭.md","ingredients":["鸭子（必须新鲜现杀的）","糯米粉","粘米粉","蒸肉粉","细辣椒粉（吃辣则加）","白胡椒粉","五花肉（可加可不加）","姜蒜","盐","食用油","开水"],"amountText":"正常 3-4 人吃\n\n- 鸭子：1000g\n- 糯米粉：100g\n- 粘米粉: 300g\n- 蒸肉粉: 50g\n- 细辣椒粉: 50g\n- 白胡椒粉：5g\n- 五花肉：50g\n- 姜蒜：20g\n- 盐：10g\n- 食用油：10g\n- 开水：100g","steps":["将糯米粉、粘米粉、蒸肉粉、细辣椒粉、5 克盐、白胡椒粉倒一起搅匀","鸭子让热心摊主剁成蒸煮块，姜切片，蒜子剥皮，五花肉切片即可","热锅凉油煸炒五花肉出油，再加食用油烧热，下入鸭子煸炒","鸭子煸炒到表皮焦变色，下入姜蒜和盐继续煸炒香味","关小火倒入米粉翻炒，鸭肉均匀裹满米粉子，加入开水，少量多次的加，边加边翻炒","翻炒鸭肉和米粉有湿感，铲出入碗中，高压锅放水蒸 20-25 分钟","出锅前撒点葱花即可享用了"],"tips":"这是一道家乡菜。\n鸭子品种不限，这里买的是水鸭，价格 24。\n蒸 20 分钟，是老鸭的话，蒸一个小时以上。\n第一步中粘米粉是主要的粉子，糯米粉是加软糯口感，蒸肉粉是加五香味道，辣椒粉和胡椒粉是加复合香味。\n\n下面贴出重要步骤以供参考：","kcal":1332.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E6%B9%98%E7%A5%81%E7%B1%B3%E5%A4%AB%E9%B8%AD/%E6%B9%98%E7%A5%81%E7%B1%B3%E5%A4%AB%E9%B8%AD.jpg"},{"id":"htc-bb86c640c665f7c5","name":"澳门湿版免治牛肉饭","course":"main","category":"荤菜","path":"dishes/meat_dish/澳门湿版免治牛肉饭/澳门湿版免治牛肉饭.md","ingredients":["牛肉末（可以用稍微肥一点的猪肉末代替）","洋葱","鸡蛋","黄油（可用普通食用油代替）","小葱（可选）","生抽","老抽","番茄酱","白糖","料酒","黑胡椒","淀粉","米饭"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人吃。\n\n每份：\n\n- 牛肉末 200g\n- 洋葱 半个\n- 鸡蛋 1 个（用于制作水波蛋或半熟煎蛋）\n- 生抽 3 汤匙（1 汤匙用于腌制，2 汤匙用于料汁）\n- 老抽 半汤匙\n- 番茄酱 2 汤匙\n- 白糖 半汤匙\n- 料酒 1 汤匙\n- 淀粉 1 汤匙\n- 清水 50ml","steps":["将 200g 牛肉末放入碗中，加入 1 汤匙生抽、半汤匙白糖和 2g 黑胡椒，搅拌均匀，等待腌制 10 分钟。","将半个洋葱切成小丁，备用。","调制料汁：在碗中加入 2 汤匙生抽、2 汤匙番茄酱、1 汤匙料酒、1 汤匙淀粉、半汤匙老抽和 50ml 清水，搅拌均匀备用。","另起一锅，制作一个水波蛋或半熟煎蛋，备用。","热锅，放入 10g 黄油。待黄油融化后，放入洋葱丁，小火煎熟至散发香味。","加入腌制好的牛肉末，与洋葱一起翻炒至牛肉变色。","倒入调好的料汁，撒上 2g 黑胡椒，继续炒制直至汤汁变粘稠后关火。","将炒好的免治牛肉浇在热米饭上，放上提前准备好的水波蛋或半熟煎蛋。","（可选）表面撒上 5g 切好的小葱花作装饰。"],"tips":"- 如果没有黄油，使用普通食用油也可以，但黄油会增加独特的奶香味。\n- 吃的时候将半熟的蛋黄戳破，与牛肉和米饭拌匀食用，口感最佳。","kcal":1011.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E6%BE%B3%E9%97%A8%E6%B9%BF%E7%89%88%E5%85%8D%E6%B2%BB%E7%89%9B%E8%82%89%E9%A5%AD/%E6%BE%B3%E9%97%A8%E6%B9%BF%E7%89%88%E5%85%8D%E6%B2%BB%E7%89%9B%E8%82%89%E9%A5%AD.jpg"},{"id":"htc-f13ea0db41d81b53","name":"烤鸡翅","course":"main","category":"荤菜","path":"dishes/meat_dish/烤鸡翅.md","ingredients":["鸡翅中","盐","黑胡椒粉","酱油","料酒","烤箱"],"amountText":"- 鸡翅用量为 3-4 个/人\n- 盐的用量为 2 g/人\n- 黑胡椒粉的用量为 1 g/人\n- 酱油的用量为 3 ml/人\n- 料酒的用量为 3 ml/人\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["鸡翅放入碗中","加盐、黑胡椒粉、酱油、料酒进行腌制 30-40 分钟","将烤箱预热至 200℃","将腌制好的鸡翅均匀地放在烤盘上","将烤盘放入烤箱中层，烤 15-20 分钟","取出烤盘，将鸡翅翻面，再烤 15-20 分钟，直到熟透"],"tips":"- 可以在腌制鸡翅时加入蜂蜜、酱油、姜蒜粉、五香粉等作为调味料，提升口感和香气\n- 烤鸡翅时，建议将烤盘底部垫上一层锡纸，便于清洁烤盘","kcal":187.0,"difficulty":"★★★"},{"id":"htc-91b68386ebf30740","name":"煎烤羊排","course":"main","category":"荤菜","path":"dishes/meat_dish/煎烤羊排/煎烤羊排.md","ingredients":["羊排","桂皮","花椒","八角","白芷","香叶","盐","料酒","辣椒粉","孜然粒","烧烤撒料","孜然粉","白芝麻","糖","高压锅","炒锅 / 煎锅"],"amountText":"每次制作前需要确定计划做几份。一份正好够 3 - 4 个人吃。\n\n每份：\n\n- 羊排 750g（建议选择带一些肥肉的）\n- 桂皮 2g\n- 花椒 5g\n- 八角 1 颗\n- 白芷 6g\n- 香叶 5 片\n- 盐 25g（注：若计划喝煮羊排的汤，则此处的盐在炖煮步骤中省略，在最后的煎烤步骤中加入）\n- 料酒 10ml\n- 辣椒粉 5g\n- 孜然粒 2g\n- 烧烤撒料 2g\n- 孜然粉 2g\n- 白芝麻 2g\n- 糖 1g","steps":["将羊排按照骨头分布，切成块状。","炒锅中加入冷水，放入全部羊排块，水沸腾后继续焯水 2 - 3 分钟，捞出备用。","将焯好水的羊排、桂皮、花椒、八角、白芷、香叶、料酒放入锅中（高压锅或普通锅）。","加入饮用水没过所有食材。如果使用高压锅，上汽后压 30 分钟。如果使用普通锅，炖煮 80 分钟。","将炖煮完成的羊排捞出，沥干水分，放入无油无水的炒锅 / 煎锅中。","中大火煎 6 - 7 分钟，直至羊排中的油脂被煎出，*表面呈金黄酥脆状态*。","锅中保留煎出的羊油，加入辣椒粉、孜然粒、烧烤撒料、孜然粉、白芝麻，翻炒均匀。","加入糖和盐（如果在炖煮步骤中未添加），翻炒均匀。","翻炒均匀后即可关火，盛盘。"],"tips":"- 花椒和白芷是这道菜的关键调料，不可缺少。\n- 炖煮时间不宜过长，羊排过于软烂则在煎制时容易碎裂。\n- 煎制时利用羊排自身煎出的油脂来炒香调料，风味更佳。\n- 焯水、炖煮、煎制过程中会产生较多羊油，处理时请注意不要直接倒入下水道，以防堵塞。","kcal":1850.0,"difficulty":"★★★★"},{"id":"htc-6401f4adb586cfaa","name":"牛排","course":"main","category":"荤菜","path":"dishes/meat_dish/牛排/牛排.md","ingredients":["平底锅（有条件的推荐铸铁平底锅）","锡箔纸（可选）","厨房纸（可选）","汤匙","牛排，参见如何选择不同种类的牛排","橄榄油（推荐特级初榨橄榄油）","黄油","盐（推荐大颗粒海盐）","黑胡椒粉（推荐粗颗粒现磨黑胡椒）","大蒜","香料（可选，推荐迷迭香或者百里香，尽量使用新鲜的植物枝条而不是这些香料磨成的粉）","预制牛排酱汁（可选）","配菜（ 可选，按喜好准备，这里推荐芦笋，口蘑，小番茄，小土豆，选其中的 1-2 种即可）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 牛排 450-500g（两片牛排）\n- 黑胡椒粉 2g\n- 盐 5g\n- 大蒜 1 个（约 25-30g，实际用量约为 5-10g）\n- 橄榄油 10-15ml\n- 黄油 20-25g\n- 口蘑 5-10 个\n- 小土豆 5-10 个（每个约 20g）\n- 小番茄 5-10 个（每个约 15g）\n- 百里香 2g（若使用新鲜百里香枝条，取 3-6 根，每根约 10cm 长即可）","steps":["从冰箱中取出牛排解冻。\n如果牛排处于冰冻状态，需提前一晚转移至冷藏室，并在烹饪前半小时放置在常温中。\n请勿将牛排置于水中或加热解冻。","将小番茄，小土豆和口蘑洗净，对半切开备用。","将大蒜剥皮，留 5-8 个较大的蒜瓣，用刀背压扁备用。","牛排的预处理\n对于肉眼牛排（见如何选择不同种类的牛排），使用厨房剪刀竖直插入到肉眼牛排中心的结缔组织，剪 1-2 刀。这是因为肉眼牛排的“肉眼”（即这块结缔组织）在高温下会剧烈收缩导致牛排变形，使得牛排无法均匀受热。\n对于西冷牛排，如果您不喜欢西冷牛排边上的油脂，可以用刀慢慢将其剔除。\n随后，使用厨房纸包裹牛排，将牛排上附着的水全部吸干，直至牛排放在案板上拿起后不留下明显水渍即可。","注：本过程适用于制作 2-3cm 厚、5-7 成熟的牛排。如果您喜欢不同的熟度，考虑将前半部分煎制时间在此基础上增加或缩短 20-30%。","将炉灶打开高火（见附录对于火力大小的说明），同时锅中加入橄榄油，热锅 15-30 秒。","腌制牛排。将海盐和黑胡椒均匀的洒在牛排的全部表面并用手涂抹，揉搓，使得盐和胡椒颗粒尽量嵌入到肉中。注意，腌制完成后牛排需要立即下锅，不推荐提前腌制牛排。这是因为外表涂抹的盐会析出牛肉中的水分，影响烹饪的同时丧失风味。","热锅至油温 6-8 成（参见油温判断技巧），将牛排由近及远的缓慢放入锅中。","如果您使用了土豆作为配菜，可以将土豆放入碗中，然后放进微波炉加热 10 分钟，或者放入开水煮 3-5 分钟。","单面煎制 1.5 分钟（这个时间适用于 2-3cm 厚大约的牛排。如果您的牛排更薄，考虑将这个时间缩短为 1 分钟。如果您的牛排更厚，考虑将这个时间增加至 2-2.5 分钟。）","翻面，再煎制 1.5 分钟。\n对于西冷牛排和菲力牛排，您需要使用筷子或者锅铲将牛排竖起来，煎它的侧面约 30 秒。","将炉灶切换至中火，随后按顺序快速加入黄油、大蒜、百里香。用锅铲推动黄油在锅中快速涂抹直至完全融化。将大蒜压在牛排下以增加风味。","将平底锅倾斜地放在灶上，使得油全部流到锅的一侧。","将香料和大蒜放置在牛排上，用汤匙舀起锅中的油，不断地淋在牛排上。这个过程持续 30 秒，随后将牛排翻面，再重复这个过程 30 秒。\n您可以通过观察油淋在牛排表面时的状态来判断当前的火候。如果油淋在牛排上时冒泡并且油的颜色没有变成深褐色，则油温合适。\n如果您的牛排没有擦干净或使用了不推荐的方式解冻，或者使用盐进行了提前腌制，这个时候锅中会出现大量水，导致牛排最后是被“煮熟”的，从而丧失风味。\n如果牛排表面出现大量的油泡并且油的颜色变成深褐色，则说明油温过高，您需要将锅移开灶台，稍等片刻再继续淋油。","将牛排盛出放在案板上，用锡箔纸包裹，等待 5-10 分钟。这个过程（称为醒肉）的作用是利用牛排自身的温度继续加热，锁住水分。","将配菜（土豆，番茄，蘑菇）倒入锅中，开中火煎 5 分钟。","取出牛排，用刀切成宽度 1.5cm 宽度的肉条，此时您可以观察到牛肉的熟度。","取出配菜，装盘，淋上锅中剩余的油或者牛排酱汁（可选）"],"tips":"火候的控制\n\n煎制牛排是控制火候的艺术。限于篇幅，这里简单给出一些定量评估火力的方法和本文中用到的与火候相关的术语。更多内容参见油温判断技巧。\n\n- 对于电磁炉：\n  - 高火：功率 1.8Kw - 2.2kw。\n  - 中火：功率 800w - 1.4kw。  \n  - 小火：功率 200w - 600w。\n- 对于燃气灶：\n  - 高火：旋转气阀至最大出气速度的 70%-90%。\n  - 中火：旋转气阀至最大出气速度的 40%-60%。\n  - 小火：旋转气阀至最大出气速度的 10%-30%。\n\n关于调味\n\n牛排的调味不一定需要遵循本指南的规范。通常来说，大蒜、黑胡椒和黄油是必须的，但如果您不喜欢迷迭香或百里香等唇形科植物等味道，您可以自由尝试其他牛排调味料进行调味。市面上也有售卖的多种烤肉调味盐可供选择。笔者曾发现一种中西结合的做法，即将小米辣切开与蒜片加入橄榄油中煎，并作为调味在最后淋到牛排上，也独具风味。","kcal":1605.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E7%89%9B%E6%8E%92/%E7%89%9B%E6%8E%92.jpg"},{"id":"htc-ddc763f709d2b5b6","name":"猪皮冻","course":"main","category":"荤菜","path":"dishes/meat_dish/猪皮冻/猪皮冻.md","ingredients":["猪皮","大料、花椒、白芷、桂皮、丁香、香叶、小茴香"],"amountText":"每份：\n\n* 主料:猪皮 1kg、水 4kg\n* 调料：盐 13g、味精 10g、鸡精 15g、生抽 50ml、老抽 20ml、葱 10g、葱 10g、姜片 20g\n* 香料包：八角 10g、花椒 5g","steps":["将猪皮，剁成不超过 10cm 小块，用清水浸泡 12 小时，然后冷水下锅，加入姜 10g、料酒 50ml 后，汆烫 5-10 分钟，捞出放入冷水中","将焯过水的猪皮，放到案板上，将里面的白肉部分全部剔除，然后再切成成不超过 3mm 的长条，放入盆中","加入白醋 20g，盐 5g，用力搓洗 3 分钟，再用清水洗净，这时的猪皮已经基本没什么腥味","锅内加入 4kg 水，放入猪皮，葱 10g，姜片 10g，八角 10g，花椒 5g，大火烧开后，小火煲煮 90 分钟至猪皮软烂","再加入盐 8g、味精 10g、鸡精 15g、生抽 50ml、老抽 20ml 调味后，倒入盘中，将葱姜，八角拣出，晾凉至果冻状","放冰箱冷藏即可，食用时，切成小块或者厚片"],"tips":"- 操作时，需要注意，做猪皮冻，直接下锅煮就“废”了，也是最忌讳的，一定要用白醋和盐不断搓洗猪皮，这样保证煮好的猪皮晶莹剔透，而且还没腥味\n- 参考资料：铭哥说美食","kcal":1630.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E7%8C%AA%E7%9A%AE%E5%86%BB/%E7%8C%AA%E7%9A%AE%E5%86%BB.jpg"},{"id":"htc-b43bc0d5b054c4a8","name":"猪肉烩酸菜","course":"main","category":"荤菜","path":"dishes/meat_dish/猪肉烩酸菜.md","ingredients":["猪五花肉或猪肉排骨","东北酸菜","大葱","姜","蒜","盐","生抽酱油","五香粉","料酒","大料"],"amountText":"按照 3-5 个人吃的量：\n\n* 猪排骨或者五花肉（总共） 1500 克\n* 东北酸菜 1000 克\n* 大葱 1 根\n* 姜 100 克\n* 蒜 4 瓣\n* 盐 10 克\n* 生抽酱油 15 克\n* 五香粉 10 克\n* 料酒 20 毫升\n* 大料 2 颗","steps":["大葱切段；生姜 50 克切段， 50 克切末；大蒜切末，备用。","全部酸菜切丝，用水冲洗 2 ～ 3 遍备用。","-冲洗次数取决于个人口味，喜欢酸味，可以冲洗 2 遍。害怕酸味，可以冲洗 3 ～ 4 遍。不能不冲洗，否则会过酸。","排骨和五花肉入锅，倒入冷水淹没。放入全部葱段， 50 克生姜段和料酒 20 毫升。大火煮开后，等待 5 分钟。关火，将排骨和五花肉捞出，冷水冲洗掉浮沫，备用","煮好的五花肉切片或者切块，备用。","将之前的锅洗干净，并且擦干（不然加入油会崩出来）。","锅中加入油，开中火，放入姜蒜末爆香，放入五花肉和排骨。将五花肉和排骨煎至金黄，倒入 10 克五香粉和 15 克 生抽酱油，用铲子翻动 1 ～ 2 分钟。","将冲洗好的酸菜丝加入锅中，翻炒 3 分钟。","倒入纯净水至刚好没过食材，加入 2 颗大料，转大火，直到锅中水沸腾。转中火，盖锅盖焖煮。","等待 1.5 ～ 2 小时，直至五花肉软烂 （可以用筷子轻松扎穿）","掀开锅盖，开大火收汤，翻动锅中食材直至锅中剩余水分只覆盖锅底，转小火，准备调味。","调味：加入食用盐 10 克，搅拌均匀。","关火，出锅。"],"tips":"- 大火收汤时，注意不要糊锅，可以适当翻动来检查水位。\n- 调味的技巧，最后加盐时，可以一点一点加入，搅拌后品尝味道，直到可以接受的口味\n- 本菜品有酸菜的特殊风味","kcal":1817.0,"difficulty":"★★★★★"},{"id":"htc-f37f90893ddaa1c1","name":"甜辣烤全翅","course":"main","category":"荤菜","path":"dishes/meat_dish/甜辣烤全翅.md","ingredients":["空气炸锅","鸡全翅","生抽","老抽","蒜粉","胡椒粉","糖","甜椒粉","辣椒粉","蚝油","水","油","锡纸盘","保鲜膜"],"amountText":"一份为一人餐，多人餐请等比例增加。\n\n一份：\n\n- 鸡全翅 4 个\n- 生抽 45ml\n- 老抽 15ml\n- 蒜粉 10g\n- 胡椒粉 5g\n- 糖 10g\n- 甜椒粉 10g\n- 辣椒粉 5g\n- 蚝油 15ml\n- 水 20ml\n- 油 10ml","steps":["将 4 个新鲜鸡全翅取出，在翅中两根骨头之间用刀划开表皮，正反面各一刀","将 4 个鸡全翅放入碗中，加入生抽 45ml ， 老抽 15ml ， 蒜粉 10g ， 胡椒粉 5g ， 糖 10g ， 甜椒粉 10g ，辣椒粉 5g ， 蚝油 15ml ， 水 20ml 以及油 10ml","用勺子将酱汁均匀的抹在鸡全翅上，尤其是翅中的刀口处，大约花费 3 分钟","用保鲜膜盖住防油腌制中鸡全翅的碗，放入冰箱冷藏格静置 120 分钟","取出鸡全翅，锡纸盘中放入鸡全翅 4 个，将碗中残余酱料均匀倒在鸡全翅上","锡纸盘放入空气炸锅的烤篮上，用 200 摄氏度烤 25 分钟","打开空气炸锅，小心取出锡纸盘，将鸡全翅翻面","继续 200 摄氏度烤 25 分钟","取出即可食用"],"tips":"- 本例中鸡全翅口感为微辣，需增加辣度请增加辣椒粉用量，但不宜超过 30g\n- 鸡全翅指包含翅尖，翅中和翅根的鸡翅\n- 本品效果微焦，如不喜欢焦褐色外观可 不向锡纸盘中倒入残余酱汁并 每面只烤制 20 分钟\n- 实际烤制效果请根据自己空气炸锅的功率判断\n- 甜椒粉起增加色泽和风味作用，本身不能作为辣味剂\n- 腌制时间可自由掌控，建议在 60 分钟到 180 分钟之间为宜\n- 刚出锅的锡纸盘比较烫，请用夹子夹取或使用湿抹布之类的隔热材料拿取","kcal":775.0,"difficulty":"★★★"},{"id":"htc-dccabcb0d4a405aa","name":"田螺酿","course":"main","category":"荤菜","path":"dishes/meat_dish/田螺酿/田螺酿.md","ingredients":["大田螺（乒乓球大小，约 20-25 个，上午买回放一下午吐沙）","猪肉（250g，肥瘦比例 3:7 的前夹肉最佳）","新鲜薄荷叶（一小把，点睛之笔）","紫苏叶（一小把，与田螺是绝配）","生姜（1 小块）","葱（2 根）","桂林三花酒","生抽","食盐","食用油","酸笋（可选，50g）","大蒜（可选，4-5 瓣）","干辣椒（可选，3-4 个）","蚝油（可选）","淀粉（可选）","白胡椒粉（可选）"],"amountText":"每份（2-3 人）：\n\n- 大田螺 20 个（约 1000g）\n- 猪肉 250g\n- 新鲜薄荷叶 10g\n- 紫苏叶 10g\n- 生姜 1 小块（约 15g）\n- 葱 2 根（约 30g）\n- 桂林三花酒 15ml\n- 生抽 30ml（其中 15ml 调馅、15ml 调味汤汁）\n- 食盐 5g\n- 食用油 30ml\n- 酸笋 50g（可选）\n- 大蒜 5 瓣（可选，约 20g）\n- 干辣椒 4 个（可选）\n- 蚝油 10ml（可选）\n- 淀粉 10g（可选）\n- 白胡椒粉 2g（可选）","steps":["上午买回田螺，放入清水盆中，静置一下午吐沙","可在水中滴几滴香油（或者芥末~）加速吐沙","用刷子将田螺外壳刷洗干净（这一步可以时间久一些）","用老虎钳或菜刀剪去田螺尾部（约剪掉 1/3 到一半）","大锅烧水，水开后放入田螺焯烫 1-2 分钟（时间不可太久，螺肉会老）","捞出后用牙签挑出螺肉，去掉螺盖和黑色泥肠","螺壳用水冲洗干净，甩干水分备用","螺肉用盐抓洗干净，剁成碎粒（不要剁成泥，保留颗粒感才有嚼头）","猪肉剁成肉末","薄荷叶、紫苏叶切碎，姜切末，葱切葱花","将螺肉碎、猪肉末、薄荷碎、紫苏碎、姜末、葱花放入碗中","加入三花酒 15ml、生抽 15ml、食盐 3g","可选加入：蚝油 10ml、白胡椒粉 2g、淀粉 10g","朝一个方向搅拌至馅料粘稠上劲","图省事上面的所有东西直接放入打肉机直接打。","将馅料用筷子塞入田螺壳中，尽量塞满塞紧，但不要撑破螺壳","依次酿完所有田螺","热锅，倒入 30ml 食用油，可选放入酸笋和干辣椒炒出香味","倒入清水或高汤约 300ml，加生抽 15ml、食盐 2g，大火烧开","将酿好的田螺放入锅中，盖上锅盖，中小火焖煮 10 分钟","焖煮过程中不要频繁翻动，等肉馅六七成熟定型后再轻轻翻动","开盖，放入剩余的新鲜薄荷叶和紫苏叶，再焖 2-3 分钟","大火收汁至汤汁浓稠，即可出锅"],"tips":"- 食用方法：先吮吸壳内汤汁，再用牙签挑出或用嘴猛吸出肉馅——\"嗦螺贴唇猛吸气\"\n- 螺肉和猪肉最佳比例为 1:1\n- 薄荷是这道菜的精华，紫苏配田螺是绝配，两者至少要有其一\n- 没有三花酒可用料酒代替，但风味会打折扣\n- 焯水时间一定要短，久了螺肉变老发硬\n- 搭配冰镇漓泉啤酒是阳朔当地的标准吃法\n- 参考资料：阳朔田螺酿_百度百科","kcal":533.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E7%94%B0%E8%9E%BA%E9%85%BF/%E6%88%90%E5%93%81.jpeg"},{"id":"htc-e708c271324aa14e","name":"番茄红酱","course":"main","category":"荤菜","path":"dishes/meat_dish/番茄红酱.md","ingredients":["碎牛肉","蒜瓣","胡萝卜","芹菜","洋葱","橄榄油","糖","食盐","胡椒粉","番茄酱","牛奶","干罗勒或百里香（可选）"],"amountText":"每份：\n\n- 碎牛肉 500g\n- 蒜瓣 2 个\n- 胡萝卜 半根\n- 芹菜 一根\n- 洋葱 半个\n- 橄榄油\n- 糖 2g\n- 食盐 10g\n- 黑胡椒粉 5g\n- 番茄酱 300g\n- 牛奶 300ml","steps":["将胡萝卜、芹菜、洋葱切碎，蒜瓣切片。","加入 10ml 橄榄油，热油下锅蔬菜，大火翻炒开始略微变色后盛出。","锅内加油 10ml，加蒜翻炒 10 秒，加入碎牛肉、糖、盐、胡椒粉和香料将牛肉炒脆（有颗粒感）。","加入炒好的蔬菜们和番茄酱继续翻炒，搅拌均匀。","分多次缓缓倒入牛奶，中小火煮 30 分钟，完成。"],"tips":"- 考虑各个品牌的番茄酱内含盐量不同，建议在炒牛肉时少放盐，煮的时候尝一下再调味\n- 煮酱料期间请搅动，以免粘锅。如果酱料变粘稠就可以出锅啦！\n- 可根据个人口味，将碎牛肉替换成一半碎猪肉一半碎牛肉，牛奶替换成鸡汤或饮用水。","kcal":1955.0,"difficulty":"★★★★"},{"id":"htc-6e1381b6647edbee","name":"瘦肉土豆片","course":"main","category":"荤菜","path":"dishes/meat_dish/瘦肉土豆片/瘦肉土豆片.md","ingredients":["纯瘦肉","土豆","蒜苗","生粉（玉米淀粉或其他淀粉）","生抽","老抽","食用盐"],"amountText":"1 人食用版本\n\n- 纯瘦肉 200g\n- 土豆 200g\n- 蒜苗 2 根（约 20 g）\n- 生粉 5g\n- 生抽 10g\n- 老抽 3g\n- 食用盐 2g","steps":["土豆去皮、对半切开，再切成约 2mm 的薄片，备用","蒜苗洗净，切成约 1cm 的段，备用","瘦肉洗净切成约 2mm 的薄片，放入碗中，加入 5g 生粉、5g 生抽、3g 老抽腌制十分钟，备用","瘦肉腌制时，烧一锅开水，将土豆片放入锅中，焯水，约 5 分钟","热锅，锅内放入 10ml - 15ml 食用油。等待 10 秒让油温升高","放入瘦肉，翻炒至变色，倒入蒜苗一起炒，蒜苗炒约 20 秒","放入土豆，保持翻炒，加入 2g 食用盐、5g 生抽，","炒约 3 分钟，盛盘"],"tips":"- 土豆片焯水注意不宜太久，防止土豆片变软\n- 腌制瘦肉要搅拌均匀","kcal":585.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E7%98%A6%E8%82%89%E5%9C%9F%E8%B1%86%E7%89%87/%E7%98%A6%E8%82%89%E5%9C%9F%E8%B1%86%E7%89%87.jpg"},{"id":"htc-3a4b1f2e6d2d06c0","name":"白菜猪肉炖粉条","course":"main","category":"荤菜","path":"dishes/meat_dish/白菜猪肉炖粉条.md","ingredients":["五花肉","白菜","土豆干粉条","十三香","鸡精","食用盐","老抽","生抽"],"amountText":"每份：\n\n- 五花肉 300g\n- 大白菜 500g\n- 土豆干粉条 50g\n- 十三香 10g\n- 鸡精 5g\n- 食用盐 15g\n- 老抽 5ml\n- 生抽 5ml","steps":["锅内烧水，水开后放入干粉条，煮 5 分钟后同水一起倒出容器中，盖上盖子继续浸泡泡 备用（第一步先做这个，期间可以进行以下步骤）","五花肉切 3mm 的肉片，备用","大白菜嫩叶与白菜帮子分开切成 2 份菜片，备用","热锅，锅内放入 10ml - 15ml 食用油。等待 10 秒让油温升高","放入五花肉，保持翻炒至肉变色","加入老抽，炒 1 分钟，给肉上色","加入白菜帮子，加入食用盐、生抽，炒一分钟（如果粘锅，烹入 10ml 水）","加水没过所有食材，加入鸡精 ，十三香，沸腾后，将火调小然后等待 20 分钟","粉条滤水切成小段放入碗中 备用","加入白菜嫩叶，炒匀后将粉条放在菜上方，加盖再煮 5 分钟","尝味、关火，收汁"],"tips":"- 土豆干粉条煮制时间长，可以放在第一步，期间进行其他步骤\n- 最后一步尝味，如果发现有味道淡、未熟，继续加盖煮一段时间","kcal":1880.0,"difficulty":"★★★"},{"id":"htc-77665869d6f51479","name":"空气炸锅脆皮现腌炸鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/空气炸锅脆皮现腌炸鸡/空气炸锅脆皮现腌炸鸡.md","ingredients":["新鲜鸡翅中","生抽","蒜粉","paprika（红甜椒粉）","洋葱粉","黑胡椒粉","中筋面粉","淀粉（玉米淀粉或土豆淀粉均可）","食用油（用于喷涂或刷涂）","空气炸锅","酸奶或牛奶（可选，帮助肉质更滑嫩）","鸡蛋（可选，帮助形成更饱满的外壳）","泡打粉（可选，帮助形成更酥脆的外壳）"],"amountText":"每次制作前需要确定计划做几份。本菜谱按 1 份（6 个鸡翅中，约 300g）编写，适合大多数空气炸锅一层平铺。\n\n1 份：\n\n- 鸡翅中 6 个（约 300g）\n- 生抽 15ml\n- 酸奶或牛奶 5ml（可选）\n- 鸡蛋 1 个（可选，用于裹浆）\n- 蒜粉 13g\n- paprika 10g（红甜椒粉）\n- 洋葱粉 5g\n- 黑胡椒粉 5g\n- 中筋面粉 60g\n- 淀粉 30g\n- 泡打粉 1g\n- 食用油 5ml","steps":["鸡翅中清洗后擦干水分，每个鸡翅两面各划 2 刀，方便入味。","调制腌料：生抽 15ml、蒜粉 8g、红甜椒粉 5g、洋葱粉 3g、黑胡椒粉 3g，牛奶或希腊酸奶 5ml（可选，让鸡肉更滑嫩）搅拌均匀。","将腌料和鸡翅中一起放到大 zip 保鲜袋里充分搅拌按摩，在冰箱里静置一晚。","裹粉：中筋面粉 60g、淀粉 30g、蒜粉 5g、红甜椒粉 5g、洋葱粉 2g、黑胡椒粉 2g、泡打粉 1g（可选，让外壳更酥脆）搅拌均匀。","裹浆（可选）：鸡蛋 1 个，牛奶或水 5ml，充分打散。","裹粉：将鸡翅中抖干水分，放入裹粉中轻轻按压，抖落多余的粉，一旁静置 10 分钟。","裹浆（可选）：如想要更饱满的外壳，可以再裹一层浆，然后重复裹粉步骤。\n将裹粉静置后的鸡翅放入裹浆，然后轻轻抖落多余的浆。\n再次放入裹粉，轻轻按压，抖落多余的粉。\n一旁静置 20 分钟（如有条件可以更久一点，外壳更牢固不易脱落）。","空气炸锅预热到 180°C，预热 5 分钟。","炸篮内刷薄油，鸡皮面朝下，鸡翅上喷或者刷薄油。","设定空气炸锅 180°C，先炸 10 分钟。","打开炸篮翻面，在鸡翅表面补喷或者刷薄油，再以 180°C 炸 6 分钟。","观察鸡皮颜色，并用牙签扎一下最厚的部分，看是否有血水流出。","如需要再以 200°C 炸 1-2 分钟补脆上色（可迭代进行，先炸 1 分钟观察再决定是否继续）。"],"tips":"- 本菜谱也可以用来炸带骨鸡腿，只需相应调整配料的用量和炸制的时间。\n- 蒜粉、红甜椒粉和洋葱粉可以根据个人口味调整用量。\n- 想做辣味：在裹粉中加入辣椒粉 3g，或在出锅后撒辣椒面 2g。\n- 想做孜然味：在出锅后撒孜然粉 2g 和白芝麻 2g。\n- 不建议鸡翅叠放，会导致接触面受热不足，外壳不够脆。","kcal":700.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E7%A9%BA%E6%B0%94%E7%82%B8%E9%94%85%E8%84%86%E7%9A%AE%E7%8E%B0%E8%85%8C%E7%82%B8%E9%B8%A1/%E5%A4%96%E7%84%A6%E9%87%8C%E5%AB%A9%E7%9A%84%E8%84%86%E7%9A%AE%E7%A9%BA%E6%B0%94%E7%82%B8%E9%94%85%E7%82%B8%E9%B8%A1.jpeg"},{"id":"htc-eaaaaa89ddc317c1","name":"粉蒸肉","course":"main","category":"荤菜","path":"dishes/meat_dish/粉蒸肉.md","ingredients":["五花肉 500g（肥瘦相间）","蒸肉米粉 100g（推荐使用李锦记或自制）","生抽 15ml","老抽 10ml","料酒 15ml","郫县豆瓣酱 10g（可选）","姜末 10g","蒜末 10g","白砂糖 5g","土豆 300g（或南瓜 300g，作为垫底食材）","清水（蒸锅用）2000ml"],"amountText":"每次制作前需要确定计划做几份。一份正好够 3 个人吃。\n\n每份：\n\n- 五花肉 250g\n- 蒸肉米粉 50g\n- 生抽 7.5ml\n- 老抽 5ml\n- 料酒 7.5ml\n- 郫县豆瓣酱 5g（可选）\n- 姜末 5g\n- 蒜末 5g\n- 白砂糖 2.5g\n- 土豆或南瓜 150g\n- 蒸锅用水 1000ml","steps":["将五花肉洗净，切成长约 5cm、宽约 3cm、厚度约 0.5cm 的肉片","将姜、蒜切成颗粒直径不大于 1mm 的细末","取一大碗，放入切好的五花肉、15ml 生抽、10ml 老抽、15ml 料酒、10g 郫县豆瓣酱、10g 姜末、10g 蒜末、5g 白砂糖","用筷子搅拌均匀后，盖上保鲜膜，室温(20°C - 25°C)静置腌制 30 分钟","腌制完成后，加入 100g 蒸肉米粉，继续翻拌 2 分钟，确保每片肉都均匀裹粉","土豆去皮，切片厚度控制在 0.8cm，片面积约为 5cm x 5cm，重量控制在 300g","在直径 20cm 的深碗底部铺满土豆片，尽量无重叠","将拌好粉的五花肉均匀铺在土豆片上，压实","蒸锅中加入 2000ml 清水，开火加热至水面持续冒泡(100°C)","将装好食材的碗放入蒸锅内，盖好锅盖","保持中火蒸 60 分钟（火力保持在可持续沸腾的程度，约 600W 热功率）","时间结束后，用筷子插入肉块中央，若能轻松穿透并无明显阻力，则表明蒸熟","若未达到此状态，则继续加热 10 - 15 分钟，直至肉质软烂，油脂渗出","取出盛盘，即可食用"],"tips":"- 如需自制米粉，可将大米 150g 放入锅中，中小火炒至微黄色（约 8 分钟），再加入干辣椒 1g、花椒 1g、八角 0.5g，炒香后用料理机打碎，过筛备用\n- 蒸制期间如水量低于锅底高度 1cm，应立即补充 500ml 热水（90°C 以上），以维持蒸汽充足","kcal":1606.0,"difficulty":"★★★★"},{"id":"htc-39425dec38664a3b","name":"糖醋排骨","course":"main","category":"荤菜","path":"dishes/meat_dish/糖醋排骨/糖醋排骨.md","ingredients":["排骨","白砂糖","食用油","生抽","蚝油","老抽","鸡精","姜片","芝麻","番茄酱","香醋","五香粉"],"amountText":"每份：\n\n- 排骨 300 g\n- 白砂糖 30 g\n- 食用油 300–350 ml  （油量需根据锅具大小调整，如用于深炸则以足以覆盖排骨 2/3 为准）\n- 生抽 5 ml\n- 蚝油 5 ml\n- 老抽 5 ml\n- 鸡精 2 g\n- 姜片 2 片\n- 芝麻 2 g\n- 番茄酱 10 g\n- 香醋 5 ml\n- 五香粉 0.5 g","steps":["排骨与姜片放入冷水中，大火加热至水沸腾、出现大量泡沫后转中火，待水持续沸腾时再转小火焯水 2–3 分钟，捞出备用。","用开水反复清洗排骨 2–3 遍，确保彻底去除血沫。","在锅中倒入足够量的食用油进行深炸（油量依据锅具大小而定，建议约 300 ml 供一般家庭使用），待油温升至约 170°C 后，下排骨炸制 3–5 分钟，直至表面略呈金黄色，捞出控油。","另取干净锅，置于小火上加热 50 ml 热水，加入白砂糖 30 g，轻轻搅拌直至糖完全溶解，并略呈淡黄色。此步骤的重点在于观察糖溶解情况，无需过分依赖颜色变化。","将炸好的排骨倒入炒制糖水的锅中，迅速翻炒 30 秒后，依次加入香醋 5 ml、生抽 5 ml、蚝油 5 ml、鸡精 2 g、番茄酱 10 g、五香粉 0.5 g，再次翻炒 30 秒，使调料均匀裹覆排骨，然后加入开水至刚好没过排骨。","用大火将锅中液体煮沸后，加入老抽 5 ml 进行上色，并快速收汁；若排骨块较大，可转小火焖煮 5–10 分钟以便更好地入味，切勿采用中火长时间炖煮 20 分钟，以免损伤口感。","起锅装盘，撒上芝麻 2 g，即可享用。"],"tips":"- 炸排骨时可根据实际情况轻撒少量干淀粉于排骨表面，以提升酥脆口感。\n- 焯水时注意火力变化：冷水下锅后先用大火至水沸腾、泡沫丰富，再转中火，最后转小火焯水；焯水后应使用开水清洗，避免因温差过大导致肉质变柴。\n- 步骤四的关键在于确保白糖完全溶解，无须过分依赖颜色变化判断。\n- 收汁时应快速翻炒，使排骨均匀裹上调料，避免长时间煮炖造成口感损失。","kcal":1022.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E7%B3%96%E9%86%8B%E6%8E%92%E9%AA%A8/1.jpeg"},{"id":"htc-788feaed2146ba64","name":"糖醋里脊","course":"main","category":"荤菜","path":"dishes/meat_dish/糖醋里脊.md","ingredients":["里脊肉","醋","白糖","淀粉","鸡蛋","生抽","料酒","蚝油","番茄酱","白胡椒粉","盐"],"amountText":"每份：\n\n- 里脊肉 500g\n- 醋 10g\n- 白糖 30g\n- 淀粉 50g\n- 鸡蛋 50g\n- 生抽 10ml\n- 料酒 20g\n- 蚝油 10g\n- 番茄酱 30ml\n- 白胡椒粉 5g\n- 食盐 10g","steps":["腌肉：将猪里脊肉先切厚片，用刀背拍一拍，把肉拍松一点。切成一个手指头粗的条，加料酒，生抽，蚝油，食盐，白胡椒粉，一个鸡蛋，将肉用手抓匀，腌制 20 分钟以上。","调酱：番茄酱+10g 醋+30g 白糖+150ml 清水，搅拌至糖融化，备用。","裹粉：先把粉全部裹好再来炸，这样在炸的时候就不会手忙脚乱。准备一个大碗，里面放淀粉，把每一根肉条都满满裹上淀粉。","炸制：油温 160 摄氏度下里脊，可以拿一个干筷子放在油里面试一下，周围冒小泡就可以下锅。","炸到表面微黄可以捞出，全程中火。然后等油温升高到 200 摄氏度，把里脊倒进去重新炸一次，只需 40 秒，表皮就会很脆，马上捞出。","裹酱：另外拿一个锅，锅里放底油，把调好的酱汁倒进去，煮到冒泡，把炸好的里脊放进去，翻炒，让每一根都裹上酱汁。","下炸好的里脊肉翻炒，关火盛出。"],"tips":"- 里脊要多炸几遍，注意火候，否则达不到外焦里嫩的效果！\n- 下厨房\n- 百度百科","kcal":1573.0,"difficulty":"★★★★"},{"id":"htc-18f5ac325209fad4","name":"红烧猪蹄","course":"main","category":"荤菜","path":"dishes/meat_dish/红烧猪蹄/红烧猪蹄.md","ingredients":["猪蹄","香叶","姜","葱","老抽","桂皮","冰糖","料酒","生抽","盐","八角","食用油"],"amountText":"一份正好够 3-4 人吃。\n\n- 猪蹄：2~3 根\n- 食用油：30ml\n- 香叶 2 片\n- 姜 5 片\n- 葱半根\n- 桂皮 1 块\n- 冰糖 7-8 粒\n- 料酒 30 ml\n- 生抽 20 ml\n- 老抽 20 ml\n- 盐 8 克\n- 八角 4 个","steps":["冷水锅中放入热心摊主剁好的猪蹄，加入 20 ml 料酒与葱姜，煮 15 分钟去掉血腥","热锅冷油，倒入 30ml 食用油，放入 7-8 粒冰糖，开小火，熬成糖色，期间用锅铲把冰糖压碎，大概熬 2 分钟","熬成糖色后，放入焯过水的猪蹄，继续小火，翻炒猪蹄，直至所有猪蹄两面微黄","加入香叶 2 片、桂皮 1 块、八角 4 个、生抽 20 ml、老抽 20 ml、料酒 10 ml、姜 3 片、盐 8 克，转中火、继续翻炒 1 分钟","加入开水或者冷水，水需要没过猪蹄，盖上锅盖，大火烧开，烧开之后关火","把锅内的食材全部倒入高压锅中，高压锅中需要 15 分钟（如果同学没有高压锅，可放在锅中大火转小火熬制即可）","15 分钟之后，把高压锅的食材倒入炒锅中，开大火收汁，此时可用筷子尝下味道、淡的话可以加 2~3g 盐","大火收汁时长根据锅中的水来算，一般 30 秒即可，多留点也无碍、红烧猪蹄汤也是很下饭的"],"tips":"","kcal":639.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E7%BA%A2%E7%83%A7%E7%8C%AA%E8%B9%84/%E7%BA%A2%E7%83%A7%E7%8C%AA%E8%B9%84.jpg"},{"id":"htc-373d56f2f32aba5c","name":"南派红烧肉","course":"main","category":"荤菜","path":"dishes/meat_dish/红烧肉/南派红烧肉.md","ingredients":["注：如果有可能，请尽量把刀磨的锋利一些。","工具：锅（砂锅为宜，铝锅其次，高压锅也可以，最好不要铁锅、铜锅）","主料：五花肉","辅料：油、冰糖、老抽、料酒、香叶、八角、生姜、盐、葱、开水、凉水、蒜、花椒"],"amountText":"一份正好够 2-3 人吃（1 人食用建议所有剂量减半）。\n\n- 猪五花肉：1000g（约 2 斤）。*注：生肉烹饪后缩水脱脂严重，此分量最终出肉量约满足 2-3 人正常饭量。如仅 1 人食用，建议所有食材剂量减半。*\n- 油：100-150ml，色拉油、猪油、花生油都可以\n- 姜： 6 片\n- 小葱：约 30g（3-4 根），葱白切段备用\n- 大蒜：约 25g（5-6 瓣），中间切开备用\n- 冰糖：50g（约大拇指甲盖大小的碎单晶冰糖 15 块）。如果上一步炒糖色已经使用了 50g，此处的 50g 为炖煮时二次调味使用，可根据对\"南派甜口\"的接受度调整至 30g。\n- 白砂糖：30g\n- 老抽：15ml\n- 料酒：总量 30ml（其中 20ml 用于前期焯水去腥，10ml 用于后期炖煮提鲜）\n- 凉水：没过食材的量即可，看锅大小准备\n- 开水：没过食材的量即可，看锅大小准备\n- 香叶：4 片\n- 八角：3 个\n- 盐：2-3g\n- 花椒：10g","steps":["建议在此之前查看炒糖色教程","猪五花肉先不切小块，切成能放入锅中的大块（约 5–6cm 宽）即可","生姜切片（每片厚度约 3mm ）","开水烧开","凉水自来水即可","小葱小葱白色的部分葱白切成小段（小葱最佳，大葱也可以）","蒜中间切开，不要拍扁，否则难以捞出以至最后收汁时影响味道","请将辅料分为两个\"预备包\"：\nA包（去腥用）：2 片姜、2 段葱段。\nB包（炖煮用）：剩下的 4 片姜、葱白、蒜瓣、花椒、八角、香叶，统一放入一个小碗中备用。","凉水锅中放入五花肉大块，加入 20ml 料酒 与 A包（2 片姜、2 段葱段），煮 15 分钟去掉血腥，捞出来后洗干净；","将焯过水的五花肉捞出，稍微放凉（不烫手即可），切成边长约 3cm × 3cm × 3cm 的正方体块（焯水后肉质收紧，此时切块比生肉时更容易且成品大小更均匀。3cm 切块最终成品约为 2.5cm，是最适宜入口且容易烧透的尺寸）","另起锅炒糖色，注意：在此菜谱中，请采用其中提到的\"操作 2\"来制作，即在糖液起密集小泡时，迅速将 B包（生姜、葱白、蒜、花椒、八角、香叶）倒入锅中爆香。","爆出香味后（约 5-10 秒内），先不要加开水，而是立刻将焯过水的五花肉倒入锅中大火翻炒，让肉块均匀裹上糖色并煸炒出油脂。待闻到肉香后，再倒入开水至没过全部肉，盖上锅盖，转中小火炖煮 50 分钟-60 分钟（高压锅则为 40 分钟）；","加入 10ml 料酒；","盖上锅盖煮至沸腾后，每隔 25 分钟打开盖子将浮在表面的油和沫捞出；","当水的高度减至肉最高的高度与锅底高度的 3/5 时，转中火，并捞出除肉和水以外的所有辅料，开始收汁；","打开锅盖，待汤汁快没有的时粘稠状出锅（切记不可收干）；"],"tips":"","kcal":3248.0,"difficulty":"★★★★"},{"id":"htc-0eb9f4426ab5d8da","name":"简易红烧肉","course":"main","category":"荤菜","path":"dishes/meat_dish/红烧肉/简易红烧肉.md","ingredients":["注：如果有可能，请尽量把刀磨的锋利一些。","主料：大肉、鸡蛋（可选）、豆皮（可选）","辅料：生姜、冰糖、生抽、老抽、料酒、香叶、八角、盐、水、葱（记得要开水）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2-3 个人吃。\n\n如果只有 1 人食用，可以考虑食材减半。\n\n- 猪五花肉：约 3~4 斤\n- 姜： 6 片\n- 冰糖：15 克（约 7 块）\n- 生抽：10ml\n- 老抽：15ml\n- 料酒：5ml\n- 开水：没过食材的量，需要 600ml-900ml\n- 香叶：3 片\n- 八角：2 个\n- 鹌鹑蛋（可选，没有鹌鹑蛋，可以用同等重量的鸡蛋代替）：0-2 个\n- 豆皮（可选）：0-80g\n- 盐：2-3g","steps":["猪五花肉切大块（约 4.5cm ，冷冻半小时至一小时更好切）","豆皮切 2cm 的宽度","生姜切片（每片厚度约 3mm ）","水烧开","鹌鹑蛋煮熟并用叉子/牙签扎孔（尽量多些好入味）","大葱大葱白色的部分葱白","冷水锅中放入切好的猪五花肉，加入料酒与葱姜，煮 15 分钟去掉血腥","锅中放入两片生姜提味","开中小火后直接加入五花肉，不需要放入食用油，每块五花肉六个面都煎一下，煎至出油即可","将煎出的油倒出备用，并将五花肉推至一边，加入 15g 冰糖，翻炒至冰糖融化；","融化后将五花肉与冰糖炒至融合上色，加入\n生抽 10ml\n老抽 15ml\n料酒 5ml\n翻炒至上色；","加入烧好的开水炖煮 40 分钟（刀工差的同学切的过大请自觉延长炖煮时间），并放入\n生姜 2 片\n香叶 3 片\n八角 2 个","盖上锅盖煮至沸腾后，加入煮好扎好孔的鹌鹑蛋和豆皮，开中小火，等待 40 分钟。（中途可适当翻搅防止粘锅）；","打开锅盖，待汤汁快没有的时候开大火收汁（切记不可收干）；","加入 2-3g 盐，翻炒一下，就可以出锅了。"],"tips":"","kcal":2775.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E7%BA%A2%E7%83%A7%E8%82%89/000.jpg"},{"id":"htc-0d42f08d156d6500","name":"红烧鸡翅","course":"main","category":"荤菜","path":"dishes/meat_dish/红烧鸡翅.md","ingredients":["新鲜鸡翅（推荐选择鸡翅中，肉质更嫩）","姜片（推荐使用生姜，去腥效果更佳）","葱段（推荐使用大葱白部分，香味更浓郁）","大蒜","香叶","八角","干辣椒（可选，不吃辣可省略）","冰糖","黄酒或料酒（二选一即可，黄酒风味更醇厚）","生抽","老抽","盐","白糖","胡椒粉（推荐白胡椒粉，辛辣味较淡）","白芝麻（熟）","小葱花（点缀用）"],"amountText":"每次制作前需确定计划做几份，一份够 3-4 人食用。\n\n每份：\n\n- 新鲜鸡翅 500g（约 8-10 个，单个鸡翅约 50-60g）\n- 姜片 4-5 片（约 10g，切片厚度约 2mm）\n- 葱段 2-3 段（约 15g，每段长度约 3cm）\n- 大蒜 3-4 瓣（约 15g）\n- 香叶 1 片\n- 八角 1 个\n- 干辣椒 2 个（可选，约 5g，不吃辣可省略）\n- 冰糖 15g（颗粒状冰糖）\n- 黄酒或料酒 35ml\n- 生抽 15ml\n- 老抽 5ml\n- 盐 3g\n- 白糖 2g\n- 胡椒粉 1g\n- 白芝麻 3g\n- 小葱花 5g\n- 食用油 10-15ml","steps":["将鸡翅洗净。用刀在鸡翅厚处划三刀，背面扎一刀，便于入味。","如果鸡翅不新鲜，可在打完花刀之后用姜水泡 10-20 分钟。","将 10g 姜片（3-4 片）、15g 葱段（2-3 段）备好；3-4 瓣大蒜（约 15g）用刀拍散（无需剁碎）；1 片香叶、1 个八角、2 个干辣椒（可选）整理好备用。","起锅开火，锅中加入清水没过所有鸡翅，冷水下锅放入处理好的鸡翅，加入 20ml 黄酒或料酒、2 片姜片（约 5g），开大火烧至沸腾，沸腾后保持大火继续煮 2-3 分钟，撇去浮沫。","煮好后将鸡翅捞出，用温水清洗 2 遍，彻底去除血沫，控干水分备用。","另起锅，开火烧热后放入 10-15ml 食用油。","待油温至 5 成热，加入 15g 冰糖，开大火将冰糖熬至完全融化，冰糖融化变色后转小火，继续炒至冰糖呈枣红色，立即放入控干水分的鸡翅，快速翻炒 1-2 分钟，使每只鸡翅均匀裹上糖色。","加入准备好的 1 片香叶、1 个八角、2 个干辣椒（可选）、剩下的 2 片姜片（约 5g）、15g 葱段、拍散的大蒜，继续煸炒 30 秒至香料香味完全释放。","沿锅边淋入 15ml 料酒或黄酒，15ml 生抽，快速翻炒 10 秒。","加入温水（水温约 50-60℃），水量以稍微没过所有鸡翅为准。","加入 5ml 老抽、3g 盐、2g 白糖、1g 胡椒粉，用炒勺轻轻搅拌均匀。","盖上锅盖，开中火烧煮 7-8 分钟。","打开锅盖，用筷子将锅中的香叶、八角、姜片、葱段、大蒜捡出丢弃。","转大火，保持不断翻炒，将汤汁烧至粘稠状态（约 1-2 分钟）。","关火，将鸡翅盛入盘中，淋上锅中剩余的粘稠汤汁。","最后撒上 3g 白芝麻和 5g 小葱花，完成制作。"],"tips":"- 如果闻着有腥味，可以增加一倍香料用量。","kcal":1016.0,"difficulty":"★★★"},{"id":"htc-dba23a8f0c47ddb1","name":"羊排焖面","course":"main","category":"荤菜","path":"dishes/meat_dish/羊排焖面/羊排焖面.md","ingredients":["带皮羊排肉","青椒","甜椒","青椒","大葱","花椒","干辣椒","生姜","白砂糖","老抽"],"amountText":"1 人份 * 2 顿 = 2 人份\n\n- 带皮羊排 500g\n- 青椒，甜椒 各 2 个","steps":["羊肉冷水下锅焯水，水开了之后把血沫撇掉，捞出羊肉。","切好生姜（ 4 片)，放入干辣椒与花椒在碗里备用。","在炒锅加入油。（多一点也没关系）","油热之后，放入白砂糖，给羊肉炒出焦糖色。","羊肉水份炒干之后，放入盐、老抽，以及备好的调味料。","加入清水没过羊肉，大火煮沸之后，让其继续煮 10 分钟，之后小火炖煮 30 分钟。","在此期间，可以和面。和面的量以及操作方法在附加内容里讲解 *（注 1）。","放入青椒，甜椒，大葱，以及面皮进行翻炒。","翻炒均匀之后，即可出锅。","*注 1：可以用超市的面条代替，但是尽量选择宽面。"],"tips":"(和面小指南 之 材料）\n\n- 中筋面粉 300 g\n- 盐 3 g\n- 水 180 ml\n\n(和面小指南 之 操作）\n\n- 先把材料混合均匀，加水边和边搅拌，然后把面团和到光滑\n- 醒面（ 10 分钟）\n- 再次和面到光滑\n- 醒面（ 5 分钟）\n- 把面团揉成条，切成 6 到 8 个小剂子\n- 抹上油，等待 5 分钟\n- 把面团剂子擀成面皮\n- 放入锅中焖煮 4 分钟（一片一片操作）","kcal":1616.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E7%BE%8A%E6%8E%92%E7%84%96%E9%9D%A2/%E7%BE%8A%E6%8E%92%E7%84%96%E9%9D%A2.jpg"},{"id":"htc-a086e2764c0abd41","name":"老妈蹄花","course":"main","category":"荤菜","path":"dishes/meat_dish/老妈蹄花/老妈蹄花.md","ingredients":["猪蹄（尽量选择猪前蹄：肉多筋多骨头少）","葱","姜","料酒","生抽","白芷","当归（可选）","鸡精","盐","蒜","小米椒","白胡椒粉","生抽","香醋","花椒油","油泼辣子（可选）","白芸豆（没有可用海带）"],"amountText":"- 猪蹄：3 根\n- 白芸豆：200g\n- 当归：2g\n- 白胡椒粉：5g\n- 姜片：30g\n- 当归：2g\n- 蒜末：8g\n- 鸡精：2g\n- 生抽：25g\n- 葱花：10g","steps":["200g 白芸豆提前一晚清水浸泡备用","准备猪前蹄，买菜的时候让师傅从中间劈开，用喷火枪去除毛囊，拿回家清洗","冷水锅中加入猪蹄、大葱段、姜片、料酒，焯水十分钟，撇去浮沫，捞出洗干净备用","高压锅中放入猪蹄、当归、白芷、白胡椒粉、姜片，上汽后压三十分钟，放入白芸豆，再压十分钟，这个时候如果汤底是奶白色，那么恭喜是正确的（如果中途需要加水，只能加热水）","揭盖后加入盐、鸡精、葱花调味","调制灵魂汁子：放入葱、蒜、小米椒，白胡椒粉、生抽、香醋、油泼辣子、花椒油、猪蹄原汤","灵魂汁子，浇给"],"tips":"","kcal":1425.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E8%80%81%E5%A6%88%E8%B9%84%E8%8A%B1/result3.jpg"},{"id":"htc-c40321c423784be7","name":"老式锅包肉","course":"main","category":"荤菜","path":"dishes/meat_dish/老式锅包肉/老式锅包肉.md","ingredients":["猪通脊肉","大葱","姜","蒜","胡萝卜（可无）","香菜","白醋（建议使用 9 度的醋，这样才会有较为突出的老式锅包肉特有的醋香）","白糖","料酒","盐","味精","土豆淀粉","中筋面粉","小苏打","白熟芝麻（可无）","食用油"],"amountText":"每份（约 2 人份）：\n\n- 猪通脊肉 300g\n- 料酒 5ml\n- 大葱 50g\n- 姜 30g\n- 蒜 3-4 瓣\n- 胡萝卜 10g（可无）\n- 香菜 10g\n- 小苏打 5g（可无）\n- 盐 5g\n- 生抽 4g\n- 白醋 55g\n- 白糖 65g\n- 玉米淀粉 1.5g（可用土豆淀粉代替）\n- 方法一：土豆淀粉 170g\n- 方法二：土豆淀粉 210g 和 中筋面粉 70g\n- 食用油 1000ml（用于炸制）\n- 白熟芝麻 5g（可无）","steps":["处理猪肉：\n将猪通脊肉切成厚度 8mm 的均匀肉片，去除白色筋膜。\n用清水冲洗肉片，去除血水。\n可选：加入小苏打 5g，抓匀，静置 5 分钟。\n用清水冲洗 1-2 次，去除多余小苏打。","腌制肉片：\n在肉片中加入盐 3g、料酒 5ml，拌匀，腌制 15 分钟。","挂浆：\n方法一（推荐）：\n将土豆淀粉 170g 加入过量清水，搅匀，静置 60 分钟，等待淀粉沉降分层。\n倒出上层全部的的清水，保留底部淀粉浆（形如非牛顿流体）。\n放入肉片，放入 5ml 清水，放入 3ml 食用油，搅拌均匀。\n方法二：\n将土豆淀粉 210g 和中筋面粉 70g 混合。\n少量多次加入清水，搅拌至酸奶状，提起可拉丝，浆糊能在盆中堆积。\n加入食用油 10ml，小苏打 1g，搅拌均匀。\n将腌制好的肉片放入浆糊中，拌匀，使每片肉均匀裹上浆。","调制糖醋汁：\n混合白糖 65g、白醋 55g、生抽 4g、盐 2g，搅拌均匀，备用。\n可选：水 4g、玉米淀粉 1.5g，用于糖醋汁更加粘稠。","准备配菜：\n大葱、姜、胡萝卜切丝，香菜切段，蒜切片。","炸制肉片：\n第一次炸制：\n锅中加入食用油，加热至 170℃（六成热）。\n将肉片逐片放入油中，炸至表面定型，表面挂浆不粘筷子，肉上浮，颜色浅黄，约 30 秒（取决于肉片大小），捞出备用。\n第二次炸制：\n油温升至 200℃（七成热）。\n将所有肉片放入油中，炸至外壳金黄酥脆，约 30 秒，捞出备用。\n第三次炸制（可选）：\n油温升至 220℃（八成热）。\n将肉片快速复炸，直到能看到肉片黄里透红，约 30 秒（取决于油温维持能力），增强酥脆度，捞出沥油。","炒制：\n锅中留 20ml 底油， 倒入调好的糖醋汁，大火加热至沸腾，熬至汤汁粘稠，约 30-60 秒。\n可选：盛出 1/2 的糖醋汁，可以让后面翻炒更加方便\n放入炸好的肉片、葱丝、蒜片、胡萝卜丝、香菜段，浇上前面盛出的糖醋汁，快速翻炒 3 次，使汤汁均匀裹在肉片上。","出锅装盘：\n将锅包肉盛入盘中，撒上白熟芝麻（可无），即可上桌。"],"tips":"- 注意事项：\n  1. 肉片厚度应为 8mm，过厚过薄都会影响口感。\n  2. 炸制时控制油温，避免外壳过深或不酥脆，这点非常重要。\n  3. 熬糖醋汁时，注意熬至粘稠但不结块，避免变成糖浆。\n\n- 参考资料：\n  - 老饭骨版本\n  - 老东北美食版本\n  - 村驴版本","kcal":882.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E8%80%81%E5%BC%8F%E9%94%85%E5%8C%85%E8%82%89/%E8%80%81%E5%BC%8F%E9%94%85%E5%8C%85%E8%82%89.jpg"},{"id":"htc-1e8e59b9e7658bad","name":"肉饼炖蛋","course":"main","category":"荤菜","path":"dishes/meat_dish/肉饼炖蛋.md","ingredients":["猪肉末","鸡蛋","料酒","生抽","白胡椒粉","芝麻香油"],"amountText":"- 猪肉末 300g\n- 鸡蛋 2 个\n- 料酒 10ml\n- 生抽 20ml\n- 白胡椒粉 5g\n- 芝麻香油 10-15ml","steps":["在碗中加入猪肉末、料酒、生抽、白胡椒粉、鸡蛋和芝麻香油，搅拌均匀。","将调好味的猪肉末铺在盘子里，肉末中间用勺子挖一个洞，往洞中打入 1 个鸡蛋。","锅中加水至 1/4 高度，水烧开后，将盘子放入锅中，盖上锅盖，蒸 15 分钟。"],"tips":"- 在取出肉饼炖蛋时，注意盘子很烫，请小心操作。","kcal":1124.0,"difficulty":"★★★"},{"id":"htc-68c7a9333f5e4d58","name":"腐乳肉","course":"main","category":"荤菜","path":"dishes/meat_dish/腐乳肉.md","ingredients":["带皮五花肉","红腐乳（推荐咸亨牌玫瑰腐乳）","冰糖","老抽","料酒","香葱（可选）","生姜","清水","食用油"],"amountText":"每次制作前需要确定计划做几份。一份大约够 2 个人吃。\n\n每份：\n\n- 带皮五花肉 400 g\n- 红腐乳 30 g（约 2 块）\n- 腐乳汁 15 ml\n- 冰糖 25 g\n- 老抽 5 ml\n- 料酒 15 ml\n- 葱白 15 g\n- 葱花 5 g\n- 生姜 10 g\n- 清水 500 ml\n- 食用油 10 ml","steps":["五花肉切成长宽 2.5 cm 的小块","冷水放料酒姜片，五花肉放入开火慢慢加入到水沸腾后捞出","玫瑰腐乳块和腐乳汁碾成泥，加冰糖、老抽调成酱汁","热锅冷油爆香葱姜，下肉块煸到金黄","倒入腐乳酱炒匀加热水焖煮","小火慢炖 40 分钟","大火收汁，看到汤汁冒浓稠鱼眼泡时关火"],"tips":"- 建议用单晶冰糖\n- 腐乳自带咸鲜，不用额外放盐\n- 大火收汁时要不断晃动锅体避免粘底\n- 参考资料：【步骤图】腐乳肉的做法_腐乳肉的做法步骤_菜谱_下厨房","kcal":1190.0,"difficulty":"★★★★★"},{"id":"htc-c61aa113077b5cef","name":"芥末罗氏虾","course":"main","category":"荤菜","path":"dishes/meat_dish/芥末罗氏虾/芥末罗氏虾.md","ingredients":["罗氏虾","蒜","青芥末","生抽","生粉","胡椒粉","白糖","蚝油","盐","小米辣（不吃辣可不放或替换成红菜椒）","黄油","食用油"],"amountText":"每份（约 2 人份）：\n\n- 罗氏虾 250g\n- 蒜 1-2 个\n- 青芥末 20g，用于碗汁\n- 生粉 10g，用于碗汁\n- 生抽 30g，用于碗汁\n- 胡椒粉 5g，用于碗汁\n- 白糖 3g，用于碗汁\n- 蚝油 15g，用于碗汁\n- 盐 3g，用于碗汁\n- 小米辣 1-2 个\n- 黄油 20g\n- 食用油 80ml","steps":["处理虾：\n将虾从背部切开，去除虾线和沙袋，也可从腹部切开，炸出来会胀开，成菜比较漂亮\n用清水洗干净，控干水分后可拍上生粉，也可不拍","蒜蓉及碗汁处理：\n将 2 颗大蒜切成蒜末\n准备碗汁，放入生抽、蚝油、白糖、胡椒粉、盐，依据个人口味挤入芥末，加清水稀释后加入生粉化开","炒制过程：\n锅热倒入食用油，大概能覆盖锅底\n放入控干水分的罗氏虾，慢慢煎制\n虾油煎出来后（表现为锅中出现大量气泡），加入准备好的蒜蓉及小米辣\n闻到蒜蓉的香味后，加入黄油\n黄油融化后翻拌均匀，加入准备好的碗汁\n盖锅盖焖煮 2 分钟汤汁浓稠后出锅"],"tips":"- 注意事项：\n  1. 黄油入锅后不宜炸制太久，融化翻拌均匀即可烹入碗汁","kcal":579.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E8%8A%A5%E6%9C%AB%E7%BD%97%E6%B0%8F%E8%99%BE/%E8%8A%A5%E6%9C%AB%E7%BD%97%E6%B0%8F%E8%99%BE%E6%88%90%E5%93%81.jpg"},{"id":"htc-77632e4f909da58f","name":"茭白炒肉","course":"main","category":"荤菜","path":"dishes/meat_dish/茭白炒肉/茭白炒肉.md","ingredients":["茭白","瘦肉","淀粉","食用油","鸡精","姜","蒜","料酒","盐"],"amountText":"每份：\n\n* 茭白 2 根\n* 瘦肉 100 g\n* 淀粉 15 g\n* 食用油 30 ml\n* 鸡精 5 g\n* 姜 1 片\n* 蒜 1 个\n* 料酒 5 ml\n* 盐 2 g","steps":["茭白切片，每片厚度 0.5 cm","瘦肉切条，厚度 0.3-0.5 cm，加入料酒、生粉、盐、水搅拌","姜切片、蒜头剁碎","起锅水烧开，放入茭白，水煮 60-90 S 后取出沥干","起锅，倒入 15 ml 油，倒入瘦肉，反复翻炒 60 S 取出","起锅，倒入 15 ml 油，倒入姜、蒜翻炒 30S，加入茭白继续翻炒 30 S","继续加入瘦肉翻炒 60 S，加入 20 ml 水，加入盐、鸡精后翻炒 60S 出锅"],"tips":"* 最后一个步骤，可以考虑加蚝油、生抽代替盐上色","kcal":515.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E8%8C%AD%E7%99%BD%E7%82%92%E8%82%89/1.jpeg"},{"id":"htc-1157639fe340eb72","name":"荔枝肉","course":"main","category":"荤菜","path":"dishes/meat_dish/荔枝肉/荔枝肉.md","ingredients":["瘦肉","凤梨","鸡蛋","食用油","白砂糖","淀粉","生抽","鸡精","姜末","芝麻","番茄酱","香醋"],"amountText":"每份：\n\n* 鲜香菇 2 朵\n* 蟹味菇 30 g\n* 瘦肉 150 g\n* 凤梨 100 g\n* 鸡蛋 1 个\n* 食用油 500 ml\n* 白砂糖 5 g\n* 淀粉 100 g\n* 生抽 5 ml\n* 鸡精 5 g\n* 姜末 5 g\n* 芝麻 2 g\n* 番茄酱 20 g\n* 香醋 2 ml","steps":["瘦肉切块（每块 2-3 cm ），放入大碗中，加入鸡蛋 1 个 、生粉 50 g 、生抽 3 ml 、鸡精 2 g","充分搅拌，直至生粉包裹住瘦肉块（太稀则继续加生粉，太干则加水），然后加入 5 ml 油，在充分搅拌后备用","在准备一个碗，加入番茄酱、鸡精 3 g 、生抽 2 ml 、姜末、白砂糖、生粉 10 g \\香醋、凉水 200 ml ,充分搅拌后备用","切一个凤梨, 准备 6 个 （每个 1.5-2 cm）凤梨块","起锅烧油，倒入 500 ml 油，一直烧油直到听到油炸声","将瘦肉一个一个放入锅中（切记不可以整碗倒入），保证每个肉不要粘在一起","全部放入瘦肉后，每 30 S 用勺子来回两面翻转瘦肉块，直至瘦肉块表面金黄","取出瘦肉，一分钟后倒入油锅中继续炸，直至瘦肉块表面出现焦黄后，取出放入大碗备用","起锅，倒入汤汁，30 S 后倒入瘦肉块、凤梨块，充分翻炒后 出锅","摆上芝麻"],"tips":"* 更多情况下，福州当地会选用马蹄（解腻）和马铃薯（洗油），因为疫情期间买不到，所以选用了凤梨\n* 闽菜以甜为主，如果吃不惯的可以放弃白糖\n* 可以通过勺子敲打瘦肉块，听到声响来判断是否炸透瘦肉","kcal":681.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E8%8D%94%E6%9E%9D%E8%82%89/1.jpeg"},{"id":"htc-48dd3251882e1522","name":"荷兰豆炒腊肠","course":"main","category":"荤菜","path":"dishes/meat_dish/荷兰豆炒腊肠/荷兰豆炒腊肠.md","ingredients":["荷兰豆","腊肠","生抽","食用油"],"amountText":"下面是一人份。\n\n每份：\n\n- 荷兰豆大约 50 个\n- 腊肠约 100 g\n- 食用油 10ml\n- 生抽 10ml","steps":["把荷兰豆去掉蒂，有时间的也可以同时把尾部去掉","买腊肠之前可以问老板是生的还是熟的，如果是生的，需要提前蒸一下，如果是熟的可以直接使用","把荷兰豆清洗一下，然后焯一下水，大概 45s，荷兰豆焯至变色即可，捞出过凉水备用","热锅，锅内放入大约 10ml 食用油。等待 10 秒让油温升高","放入腊肠，保持翻炒至腊肠*微微卷边*，注意这里一定要保持小火，小到不能小的那种，不然容易糊","放入荷兰豆，转为中大火，翻炒 30s 放入生抽，接着再翻炒 20-30s 即可"],"tips":"- 在制作过程中没有放盐，是因为腊肠本身会有一些味道，同时生抽也会有一些咸味。\n- 腊肠虽然味道不错，但属于不太健康的食物，建议少放。","kcal":606.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E8%8D%B7%E5%85%B0%E8%B1%86%E7%82%92%E8%85%8A%E8%82%A0/1.png"},{"id":"htc-5b50c173e66f4a3c","name":"萝卜炖羊排","course":"main","category":"荤菜","path":"dishes/meat_dish/萝卜炖羊排.md","ingredients":["羊排","白萝卜","大葱","花椒","白芷（可选）","姜","料酒或者黄酒","食用盐","冰糖","水"],"amountText":"每份：\n\n- 羊排 400g\n- 白萝卜一根\n- 大葱一根\n- 花椒 10 粒\n- 姜 10g ，一般买一头姜，从中切大约 4 片即可\n- 料酒或者黄酒 30ml-40ml\n- 食用盐 10g\n- 冰糖 2-4 粒\n- 水：没过食材的量，需要 1000ml","steps":["萝卜去皮、滚刀切成 3-5cm 的大块，备用","羊排在购买时可以让卖家切好，因为家用刀一般难以切动，备用","羊肉冷水下锅，加入一半的料酒，一半的葱姜，煮 10 分钟去掉血腥，（可选）把焯的过程中出现的血沫子可以用勺子盛出来","另起一锅冷水，放入切好的白萝卜，放入一半的冰糖，等水开后煮 5 分钟去掉白萝卜的辣味","盛出来焯好的羊排，放入高压锅中，加水没过所有食材后再增加大约 300ml 的水","将剩余的葱姜料酒，花椒，冰糖，白芷（可选），盐放入锅中，盖锅等待上汽后计时，中火炖大约 15 分钟。\n如没有高压锅，则放入普通锅中，炖大约 40 分钟到 1 小时。","关火，等待高压锅放气完毕，开盖，加入之前焯好的萝卜，调味，加入 3-10g 的食盐或者水，品尝汤的咸淡，","再开火，中火，高压锅上汽再炖 10 分钟，普通锅盖盖再炖 20 分钟","关火，盛盘"],"tips":"- 操作时，需要注意观察沸腾的水位线，如发现低于 2/3 的食材应加热水至没过食材。","kcal":1259.0,"difficulty":"★★★★"},{"id":"htc-aed4362137768ec1","name":"葱烧鸡腿","course":"main","category":"荤菜","path":"dishes/meat_dish/葱烧鸡腿.md","ingredients":["鸡腿 2 个（约 500g）","大葱 1 根","小葱 3-4 根","生抽（推荐海天金标）","老抽（上色用，可选）","蚝油（可选）","白砂糖","料酒或花雕酒","盐","白胡椒粉","食用油","生姜 3-4 片（可选，主要用于去腥提香）","花椒 10 粒（约 1g，可选，提麻香）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 鸡腿 2 个（去骨后净肉约 350g）\n- 大葱 1 根（约 100g）\n- 小葱 3-4 根（约 30g）\n- 生抽 15ml\n- 老抽 5ml（上色用，没有可以全用生抽）\n- 蚝油 10ml（可选，没有就多放 5ml 生抽）\n- 白砂糖 5g\n- 料酒 10ml\n- 盐 2-3g\n- 白胡椒粉 1g\n- 食用油 15-20ml","steps":["鸡腿去骨：用剪刀从鸡腿大的那头伸进去，贴着骨头把肉剪开，再沿骨剪两下把骨肉分离，最后把骨头整根抽出。比用刀去骨更安全。","去骨后的鸡腿肉切成 2-3cm 的丁。","大葱切厚片（约 0.5cm 厚），小葱切 1cm 长的小段。","鸡腿丁加入 10ml 料酒、5ml 生抽、2g 盐、1g 白胡椒粉抓匀，腌制 10 分钟。","取一个小碗调好料汁：10ml 生抽 + 5ml 老抽 + 10ml 蚝油 + 5g 糖，搅匀备用。","热锅，锅内放入 15-20ml 食用油。","放入姜片和花椒，保持小火炸到姜片微微焦黄、花椒颜色变深。","用漏勺把姜片和花椒捞出丢弃，留底油。","保持中大火，将腌好的鸡腿丁平铺下锅，不要急着翻动。","等待 2-3 分钟让鸡腿丁底部煎出焦壳，再翻炒到所有面都变色、鸡肉完全断生。","下入大葱片，保持中大火翻炒 1 分钟炒出葱香。","倒入调好的料汁，翻炒均匀后盖上锅盖。","等待 2 分钟让料汁和葱香完全融合到鸡肉里。","开盖，下入小葱段和 2g 熟白芝麻（可选），翻炒 5-10 秒即可关火出锅。"],"tips":"鸡腿去骨技巧（剪刀法）\n\n1. 把鸡腿洗干净，用厨房纸吸干表面水分。\n2. 从鸡腿较粗的一头找到骨头的末端。\n3. 用剪刀尖贴着骨头剪开外层的皮和肉，沿着骨头一侧剪到底。\n4. 把鸡腿翻个面，沿骨头的另一侧继续剪。\n5. 用手指把肉和骨头之间的连接处剥开。\n6. 找到骨头的关节处剪断，把骨头整根抽出。\n\n整个过程不需要用刀，比传统的\"片开剔骨\"法安全很多，新手也能一次成功。\n\n关于\"只需葱和鸡腿\"\n\n这道菜的核心是葱和鸡腿，但只靠这两样会缺少层次。视频中使用的姜、花椒、蚝油、老抽、白芝麻都是为了让葱香和鸡香更立体。\n\n- 极简版：只用葱 + 鸡腿 + 盐 + 生抽 + 糖也能做出来，但葱香会比较单一。\n- 推荐版：加上姜、花椒、蚝油，香味会丰富很多。\n- 完美版：再加点老抽上色 + 熟白芝麻点缀，卖相和口感都能上一个台阶。\n\n储存与回热\n\n1. 冷藏保存：密封后放冰箱冷藏，可保存 2 天。\n2. 冷冻保存：放凉后分装冷冻，可保存 1 个月。\n3. 回热方式：微波炉中火加热 2 分钟，或回锅加一点点水翻炒。","kcal":850.0,"difficulty":"★★"},{"id":"htc-c76a2b7f954a8466","name":"蒜苔炒肉末","course":"main","category":"荤菜","path":"dishes/meat_dish/蒜苔炒肉末.md","ingredients":["五花肉薄片","蒜苔","食用盐","生抽","食用油","蒜瓣"],"amountText":"1 人食用版本\n\n- 蒜苔 1 扎（每扎蒜苔约 190g）\n- 五花肉薄片 4 片（约 20g）\n- 食用油 10ml\n- 蒜瓣 2 瓣\n- 生抽 15ml\n- 食盐 2g","steps":["蒜苔切成 5cm 小段，备用","五花肉切成 5mm * 5cm 丝状，备用","蒜瓣拍碎切成末，备用","热锅，锅内放入 10ml 食用油。等待 10 秒让油温升高","放入蒜末，中火翻炒 10 秒 将蒜末炒出香味","放入五花肉和 5ml 生抽，中火翻炒 30 秒 将肉炒熟并上色","将蒜苔放入锅内并加入 10ml 生抽，翻炒 30 秒","锅内加入 20g 水，中火翻炒 5 分钟 将蒜苔炒至稍稍变软","最后加入 2g 食盐，中火翻炒 30 秒，即可出锅装盘"],"tips":"- 加入食盐前可尝一下咸淡，自行决定是否增减盐量\n- 选用五花肉薄片是因为切肉简单且不用腌制即可入味","kcal":258.0,"difficulty":"★★"},{"id":"htc-4541e6c817a96916","name":"虎皮肘子","course":"main","category":"荤菜","path":"dishes/meat_dish/虎皮肘子.md","ingredients":["猪前肘","食用植物油","冰糖","盐","老抽","生抽","白醋","香叶","肉桂皮","豆蔻","花椒","大料","淀粉","葱","姜","蒜","水","料酒"],"amountText":"- 1 汤匙 = 15ml\n- 1 茶匙 = 5ml\n\n|原料|数量|单位|\n|:---:|:---:|:---:|\n|猪前肘|1|个|\n|食用植物油|能浸没猪肘 3/5 以上|以猪肘高度计|\n|冰糖|200|ml|\n|盐|1-2|茶匙|\n|老抽|1|茶匙|\n|生抽|1|汤匙|\n|白醋|1|汤匙|\n|香叶|3|片|\n|肉桂皮|2-3|克|\n|豆蔻|3|个|\n|花椒|8-12|个|\n|大料|2-4|个|\n|淀粉|1|汤匙|\n|葱|2|棵|\n|姜|6|克|\n|蒜|6|粒|\n|料酒|2|汤匙|","steps":["猪肘解冻后水泡 1 小时去除血水。","如有火焰喷枪，则使用火焰喷枪灼烧猪肘皮表面至棕黑色以去除猪毛，破坏汗腺。注意不要长时间炙烤同一个位置以避免烧焦，当猪肘皮几乎完全呈现棕黑色时则停止灼烧。","如无火焰喷枪，将铁锅烧至 200 以上，将猪肘直接放入锅内，用锅铲或筷子使猪肘皮充分接触铁锅表面，当猪肘皮与铁锅接触位置呈现出棕色时，更换位置继续烫猪肘皮，直到整个猪肘被充分烫过。注意再次过程中注意铁锅温度，不要使铁锅红热。","使用清洁球在水中刷洗猪肘，将其表面烧焦的部分去除。刷洗结束后，猪肘再次呈现出未被灼烧前的状态。","将猪肘置于铁锅中，加尽量多的冷水，具体视铁锅深度与猪肘大小而定，在保证可以拿得动铁锅及其内容物的情况下，能浸没猪肘 3/4 以上为最佳。","取 1 棵葱的葱白，分成 3 段，放入锅中。","取 3 粒蒜，分别用刀身拍扁，放入锅中。","取 3 克姜，放入锅中。","将 2 汤匙料酒加入锅中。","锅中水烧开后，等待五分钟，随后将猪肘取出，捡出锅中所有配料，更换容器保留所有肉汤备用。","向锅中加入冷油。用量取计算表：以之前水量为参考，能浸没猪肘 3/5 以上为佳。开中火加热。","当油温达到五成时，转为小火，放入猪肘油炸。","在油炸过程中烹饪者应注意人身安全。","在油炸过程中，使用锅铲或其他耐高温厨具将锅中的油均匀淋到猪肘未被浸没的部分，如果条件允许应以 3 分钟的间隔翻转猪肘，使其油炸均匀。","油炸过程持续大约 20 分钟，当观察到猪肘皮已经全部呈现出浅棕色，而瘦肉部分已经微焦，则可捞出备用。","炸制完后的油可用于制作其他油炸类食物，但注意不要使用太多次。","取计算表中的 200 ml 冰糖，炒糖色备用。","将猪肘加入高压锅内，加入所有肉汤、糖色、香叶、肉桂皮、豆蔻、花椒、大料、老抽、生抽、白醋。如果喜欢甜口，可以再额外加入 2-3 克冰糖。","取 1 棵葱的葱白，分成 3 段，放入锅中。","取 3 粒蒜，分别用刀身拍扁，放入锅中。","取 3 克姜，放入锅中。","盖上锅盖，加压炖煮 40 分钟。","在炖煮期间调制水淀粉。取碗 1 个，加入 1 汤匙淀粉，100ml 水，搅拌使其成为白色悬浊液","炖煮时间结束后，打开高压锅锅盖，捡出锅中所有的配料，只保留猪肘。","将高压锅中剩余的肉汤转移至铁锅内，猪肘转移至盘子或盆内","将铁锅置于灶台上，开大火。在收汁过程中可以用筷子头蘸取锅内汤汁判断咸淡，并根据口味添加盐。注意，汤汁多的时候味道会比汤汁少的时候味道更淡，加入盐时需要考虑这一点。","当肉汤沸腾时，注意观察剩余肉汤余量","当剩余肉汤少于原肉汤体积的 1/2 时，再次搅拌之前调制好的水淀粉，并加入一半","等待肉汤沸腾，加入剩下的一半","等待肉汤沸腾，沸腾后等待 1-2 分钟关火，此时锅内的肉汤呈红棕色粘稠状","用汤匙舀起肉汤均匀地淋在猪肘上，尽量使猪肘的每一处都淋到汤汁。如果在猪肘被完全淋到前汤汁已经用完则可直接上桌，否则剩余汤汁不需要再淋，可直接上桌。"],"tips":"- 参考资料：Bilibili老饭骨的视频教程","kcal":1018.0,"difficulty":"★★★★★"},{"id":"htc-fba50d40b0800bbf","name":"蚂蚁上树","course":"main","category":"荤菜","path":"dishes/meat_dish/蚂蚁上树.md","ingredients":["红薯粉丝","猪肉末（或牛肉末）","郫县豆瓣酱","生抽","老抽","食用油","蒜末、姜末","小葱（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 红薯粉丝 80g（干重）\n- 猪肉末 150g\n- 郫县豆瓣酱 15g\n- 生抽 10ml\n- 老抽 5ml\n- 食用油 10ml\n- 蒜末 10g\n- 姜末 5g\n- 清水 300ml（用于煮粉丝）","steps":["红薯粉丝提前泡软，泡水时间为 20 分钟，备用","将蒜、姜分别剁碎，备用","锅烧热，加入 10ml 食用油，加入蒜末、姜末炒香","加入猪肉末翻炒至肉色发白且微微出油","加入郫县豆瓣酱，炒至红油析出","加入生抽和老抽，翻炒均匀","倒入 300ml 清水，煮沸","放入泡软沥干的粉丝，用筷子轻轻拨动防止粘连","中小火煮约 5 分钟，直至粉丝完全吸收汤汁、呈现微微收干状态","依据口味可撒入小葱末，关火装盘"],"tips":"- 粉丝不建议煮太久，易断且口感变差；若时间过长汤汁应适当减少\n- 郫县豆瓣酱含盐量较高，可根据口味酌情减少生抽用量\n- 可加入 0.5g 白胡椒粉调味，风味更佳","kcal":791.0,"difficulty":"★★★"},{"id":"htc-a7f8fdd45ba301f7","name":"血浆鸭","course":"main","category":"荤菜","path":"dishes/meat_dish/血浆鸭/血浆鸭.md","ingredients":["鲜仔鸭肉","鲜鸭血（宰杀鸭子时加醋接鸭血，用筷子顺时针搅拌防凝固）","姜","蒜仔","葱","辣椒","酒（或者白酒、啤酒、米酒皆可）","生抽","料酒","盐","鸡精"],"amountText":"每份（建议 2-4 人份）：\n\n- 鲜仔鸭肉 2000g\n- 鲜鸭血 250ml\n- 姜 6 片 （根据个人吃辣喜好程度可多放 1-3 片姜）\n- 蒜仔 6 瓣\n- 香葱 2 根，切好备用\n- 辣椒 1000g（根据个人吃辣喜好程度可选青椒，线椒，美人椒等，喜欢吃辣可增加 5-8 个小米辣或朝天椒，切好备用）\n- 酒（任选其一）：\n  - 高度白酒 50ml + 水 150ml\n  - 啤酒 200ml\n  - 米酒 200ml\n- 生抽 10ml\n- 料酒 30ml\n- 盐 8g\n- 鸡精 5g","steps":["鲜仔鸭肉切成约 3cm 小块，加料酒、姜片，去除血水。","炒锅烧热，放入约 100ml 食用油，大火待油烧开，放入腌制好的鲜鸭肉，不断翻炒。","待鸭肉完全变色（肉眼可见泛白），放入酒，再加入 200ml 开水，刚好淹没鸭肉即可，盖上锅盖中火煮 15 分钟。","水开之后，打开锅盖放入姜蒜，翻炒一遍，盖上锅盖持续加热 10 分钟。","打开锅盖放入辣椒，不断翻炒，待至肉眼可见辣椒炒软，放入鲜鸭血，此时需要不断翻炒，确保每块鸭肉和每片辣椒都有鸭血的浸润（此乃血浆鸭的精髓）。","翻炒至肉眼可见鸭血均为黑色，加入盐，鸡精，香葱，（喜欢食用山胡椒油的朋友也可以在此时放入 3-6 滴山胡椒油）再次翻炒一到二次即可。","出锅盛盘，上桌食用。"],"tips":"- 操作时，需要注意观察水位线，调整炉火大小，以防水烧干粘锅。\n- 放入鲜鸭血时，需要不断翻炒搅拌，防止鸭血抱团凝固成块。","kcal":2482.0,"difficulty":"★★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E8%A1%80%E6%B5%86%E9%B8%AD/%E8%A1%80%E6%B5%86%E9%B8%AD%28%E7%89%B9%E8%BE%A3%29.jpg"},{"id":"htc-90f04c224709ac2c","name":"西红柿土豆炖牛肉","course":"main","category":"荤菜","path":"dishes/meat_dish/西红柿土豆炖牛肉/西红柿土豆炖牛肉.md","ingredients":["牛肉","小料","葱","姜","料酒","花椒","八角","香叶","白糖 or 冰糖","酱油（可选）","老抽","黑胡椒粉（或白胡椒粉）","土豆","西红柿","洋葱"],"amountText":"- 牛肉 500-700g\n- 小料\n  - 葱一根，姜四片，料酒\n  - 花椒 3g\n  - 八角一个（半）\n  - 香叶两片\n  - 油 15ml （若用牛腩可根据喜好减少为 10ml）\n- 调味品\n  - 白糖 or 冰糖\n  - 酱油（千禾酿造生抽无添加），老抽\n  - 黑胡椒粉（白的也行）2g\n- 土豆两三个（看喜好，锅能盛了为准）\n- 西红柿拳头大小中等个头两三个\n- 比拳头大一点的洋葱一个","steps":["备菜:\n土豆去皮、切成 5cm 大块，备用\n西红柿切十字花刀，开水烫后去皮，把中间的芯去掉，切 3cm 小块备用\n葱切 4g 的葱花出来，剩下的掰成 5-8cm 大段\n牛肉泡凉水半小时去血水，或凉水下锅煮至表面变白捞出，期间撇去浮末\n洋葱切 0.5-1cm 小粒","制作\n全程中火\n凉水没过牛肉，放入高压锅，放入葱段，姜片，放入 20g 料酒，上汽压 20 分钟\n取出牛肉后，切 5cm 大块，挑出姜，汤盛到一个大碗里一会炖煮用\n倒油，油四到五成热以后下花椒八角香叶，出香味之后糊之前挑出不用\n下入牛肉，葱姜，炒香，炒多久都无所谓，看着有点要糊可以舀 10ml 汤，此下同理\n炒香后加入生抽 15ml，料酒 15ml，胡椒粉，5-10g 番茄膏番茄酱或一个番茄罐头，加入洋葱炒至透明\n（可选）可以加一点点盐使洋葱出水不容易糊，不要加太多，后面再调味\n加入西红柿炒至西红柿化开软烂，倒入剩下的汤","炖煮\n中火开锅后，全程小火\n出锅前 30-40 分钟 加土豆并调味\n依据个人口味边尝边加糖盐，合适为止\n筷子戳牛肉软烂后出锅！"],"tips":"- 炖煮时保证汤加入的时候是温热的\n- 炖煮时不要扣盖否则土豆会烂\n- 炖煮时时不时翻动避免糊底\n- 砂锅炖煮会更好吃，可以在炒锅里炒完倒到煮锅里炖，如果用砂锅开锅之前不要用大火避免裂开\n- 酱油总量不要太多，汤汁浓缩的时候会变咸，稀的时候稍微淡点没事，炖煮时候觉得不够也可以再加酱油\n- 不要用鸡精味精，会抢夺牛肉的鲜味","kcal":827.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E8%A5%BF%E7%BA%A2%E6%9F%BF%E5%9C%9F%E8%B1%86%E7%82%96%E7%89%9B%E8%82%89/abaaba_1.png"},{"id":"htc-24562260b0e14389","name":"西红柿牛腩","course":"main","category":"荤菜","path":"dishes/meat_dish/西红柿牛腩/西红柿牛腩.md","ingredients":["西红柿","牛腩","燃气灶（西红柿去皮用）","高压锅/砂锅/普通铝锅（铁锅）","2cm 两段葱段、两片姜片，葱花、姜各 10g","生抽、白胡椒粉，白糖，料/黄酒，八角三小片","牛腩（挑选肥瘦相间的口感比较好）"],"amountText":"每份：\n\n- 西红柿 3-4 个（每个约 200g）\n- 牛腩 500g\n- 食用油 20-30ml","steps":["牛腩切条、切块成长宽高均 2cm ，冷水下锅，开锅煮制 2 分钟去除血水，捞出冲洗干净","另起锅 2L 水烧开，加入 2cm 两段葱段、两片姜片、八角、料/黄酒 5-10ml，放入焯好的牛肉，盖盖炖制（砂锅 1 小时，高压锅炖肉模式 45 分钟），筷子能轻松插透就证明炖好了","西红柿去皮：西红柿头部滑十字至腰线，筷子/刀叉从果蒂捅入，煤气灶小火，一边转动一边烤，及时拿下来查看，起皮后撕下来，切块。越小越好\n撕皮小心烫，去皮后的西红柿特别滑，慢切注意安全","起锅烧油，油温 7 成热，葱、姜各 10g，番茄下锅，炒透炒出番茄红色，加入煮好的牛腩和原汤，原汤刚刚没过牛肉即可","根据个人口味放入盐、糖、生抽调味盖盖","开锅后大火继续炒制 3-5 分钟","待番茄汁呈中等粘稠程度后关火，散入葱花，盛盘"],"tips":"- 用火注意安全、用火注意安全、用火注意安全\n- 用砂锅/铝锅炖肉时，水开后转中小火/小火，使用高压锅见学习使用压力锅\n- 教程中的番茄去皮方式是目前为止本人实践最快的方式\n- 绝对不用番茄酱和少加佐料，尽可能还原食材的原味","kcal":1569.0,"difficulty":"★★★★★"},{"id":"htc-6f41690d80c8a8b2","name":"豆豉鲮鱼油麦菜","course":"main","category":"荤菜","path":"dishes/meat_dish/豆豉鲮鱼油麦菜/豆豉鲮鱼油麦菜.md","ingredients":["油麦菜","甘竹牌鲮鱼罐头","蒜","生抽","白糖","食用油"],"amountText":"每份（约 2 人份）：\n\n- 油麦菜 500g\n- 鲮鱼罐头 1 罐（250g 上下）\n- 蒜 4 瓣\n- 生抽 20g\n- 白糖 3g\n- 食用油 15ml","steps":["食材处理：\n油麦菜洗净后切段\n鲮鱼罐头打开后，把鲮鱼主刺去除，切成小段后备用\n大蒜切成末","炒制过程：\n锅热倒入食用油，油热后加入洗净的油麦菜，炒到萎蔫出水后盛出备用，倒掉炒制出的水分\n重新热锅后，加入鲮鱼罐头中的油，放入蒜末煸香\n蒜末煸香后加入鲮鱼罐头中的豆豉，翻拌后加入切碎的鲮鱼块，再次翻拌\n翻拌均匀后加入油麦菜，加入生抽和糖调味\n调味加入后简单翻拌即可出锅装盘"],"tips":"- 注意事项：\n  1. 鲮鱼罐头本身带味道，加入生抽后够味，无需下盐","kcal":416.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E8%B1%86%E8%B1%89%E9%B2%AE%E9%B1%BC%E6%B2%B9%E9%BA%A6%E8%8F%9C/%E8%B1%86%E8%B1%89%E9%B2%AE%E9%B1%BC%E6%B2%B9%E9%BA%A6%E8%8F%9C%E6%88%90%E5%93%81.jpg"},{"id":"htc-ba3ce0d2e7674607","name":"豉汁排骨","course":"main","category":"荤菜","path":"dishes/meat_dish/豉汁排骨.md","ingredients":["肋排","阳江豆豉","蒜蓉","姜末","生抽","老抽","蚝油","白砂糖","生粉","食用油","清水","葱花（可选）","白芝麻（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2-4 个人吃。\n\n每份：\n\n- 肋排 500 g\n- 阳江豆豉 15 g\n- 蒜蓉 10 g\n- 姜末 5 g\n- 生抽 15 ml\n- 老抽 3 ml\n- 蚝油 10 g\n- 白砂糖 5 g\n- 生粉 8 g\n- 食用油 20 ml（不打算淋热油为 10 ml）\n- 清水 30 ml","steps":["将排骨用冷水浸泡 10 分钟泡去血水，换水重复 2 次，用厨房纸吸干","将豆豉放入水中浸泡 5 分钟","将所有食材混合（食用油放 10 ml），腌制 8-30 分钟","水开后上锅蒸 18 分钟","焖 2 分钟","锅中倒入 10 ml 热油，加热到 180-200 ℃","均匀撒上葱花和白芝麻，热油浇在撒料上"],"tips":"- 豆豉浸泡后稍微剁碎会更入味\n- 蒸制时间随排骨大小调整，以筷子能轻松插入软骨处为准\n- 传统的豉汁排骨不放撒料和淋热油\n- 吃剩的汤汁可以用来拌饭或者拌面","kcal":1513.0,"difficulty":"★★★★"},{"id":"htc-945e60912113bba4","name":"豉汁蒸白鱔","course":"main","category":"荤菜","path":"dishes/meat_dish/豉汁蒸白鱔/豉汁蒸白鱔.md","ingredients":["白鱔（白鳝）","豆豉","蒜头","姜","葱","生抽","老抽","糖","麻油","生粉（可选）","红椒（可选，装饰用）"],"amountText":"一人份量\n\n每份：\n\n- 白鱔 250g （约一条小白鱔，已去内脏并切成段）\n- 豆豉 1 汤匙\n- 蒜头 2 瓣 （剁碎）\n- 姜 3 片 （切丝）\n- 葱 1 根 （切段或丝）\n- 生抽 1.5 汤匙\n- 老抽 0.5 茶匙\n- 糖 0.5 茶匙\n- 麻油 0.5 茶匙\n- 生粉 1 茶匙 （可选，用于腌制）\n- 水 1 汤匙 （调酱汁）\n- 红椒 10g （切丝，装饰用）","steps":["检查与清洗白鱔：\n购买时已请鱼贩去内脏、刮去黏液并切成约 5 厘米长的段。\n回家后检查白鱔，冲洗干净，确保无残留黏液或杂质。\n可选：用 3g 盐和 1 茶匙生粉轻搓白鱔段，腌制 5 分钟后冲洗干净，去腥并增加嫩滑口感。","准备酱汁：\n在小碗中混合 1 汤匙豆豉、2 瓣蒜末、1.5 汤匙生抽、0.5 茶匙老抽、0.5 茶匙糖、0.5 茶匙麻油和 1 汤匙水，搅拌均匀。\n若喜欢更浓郁的豉汁，可多加 0.5 汤匙豆豉。","摆盘：\n将已切好的白鱔段平铺在耐热盘中，尽量不重叠。\n将姜丝均匀撒在白鱔上。\n将调好的豉汁均匀淋在白鱔上。","蒸制：\n在蒸锅或电蒸炉中加入水 (500ml)，烧开。\n将装有白鱔的盘子放入蒸锅，盖上锅盖。\n用中大火蒸约 8-10 分钟 （视白鱔段大小调整时间），至白鱔熟透但不过老 （肉质变白，无血水）。","装饰与完成：\n蒸好后取出，撒上葱丝和红椒丝 （可选） 作装饰。\n可再淋热麻油提升香气。\n趁热上桌，搭配白饭享用。"],"tips":"- 注意事项：\n  - 确保白鱔新鲜，购买时选择活鱼，肉质更鲜嫩。\n  - 鱼贩切段时可指定长度 （约 5 厘米为宜），方便蒸制和食用。\n  - 蒸制时间不宜过长，以免白鱔肉质变韧。\n\n- 变种做法：\n  - 可加入辣椒或 XO 酱，增加辣味和层次感。\n  - 若喜欢更软嫩的口感，可在腌制时加入米酒。","kcal":472.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E8%B1%89%E6%B1%81%E8%92%B8%E7%99%BD%E9%B1%94/%E8%B1%89%E6%B1%81%E8%92%B8%E7%99%BD%E9%B1%94.jpeg"},{"id":"htc-280e1f88f772ec3c","name":"贵州辣子鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/贵州辣子鸡/贵州辣子鸡.md","ingredients":["农村玉米鸡","土豆","大蒜","香叶","姜","老抽","花椒 or 麻椒","糍粑辣椒（花溪党武的辣椒，遵义的子弹头，条子椒，大方的皱椒混合之后打碎的辣椒）","豆瓣酱","啤酒","蒜苗","酒糟","食用油"],"amountText":"每份：\n\n- 鸡三到四个人的量是四斤，人多可以依次累加\n- 啤酒半瓶\n- 姜手指头大小两个\n- 糍粑辣椒 500g，会是拳头大小两坨\n- 蒜苗三根\n- 香叶 2 片\n- 大蒜两个\n- 土豆两个\n- 菜籽油两斤，开始炸鸡会用很多\n- 老抽 20 ml","steps":["在锅中加入和锅一半高度的油，将切成长条的土豆先炸至表面金黄然后捞出备用，等油温上至烤手时候将切好的鸡块放入锅中炸，并放入切好的生姜片和花椒","刚开始炸鸡的时候，油是浑浊的，因为鸡块里面有水的原因，等到油炸至清澈，鸡块就炸好了，然后捞出备用","现在锅里面的油可以捞三分之一出来，现在用不到这么多的油","将锅中剩余的油加热，加入糍粑辣椒，豆瓣酱，生姜片，炒出红油状，将炸好的鸡块翻炒均匀","等到鸡块都上色，加入老抽，倒入啤酒，啤酒一定要盖过鸡块，加上香叶盖上盖，闷十分钟，期间间隔翻炒","然后加入土豆条，大蒜（不用切，一颗一颗的最好），然后再闷 20 分钟","最后加入酒糟翻炒均匀再加入切好的蒜苗，就可以出锅了"],"tips":"- 操作时，需要注意翻炒，因为糍粑辣椒会糊掉","kcal":1441.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E8%B4%B5%E5%B7%9E%E8%BE%A3%E5%AD%90%E9%B8%A1/%E8%B4%B5%E5%B7%9E%E8%BE%A3%E5%AD%90%E9%B8%A1.jpg"},{"id":"htc-41754f839cbffa65","name":"辣椒炒肉","course":"main","category":"荤菜","path":"dishes/meat_dish/辣椒炒肉.md","ingredients":["青椒（吃辣的话推荐用杭椒，螺丝椒，不吃辣的用尖椒，甜椒）","猪瘦肉","盐","生抽","蚝油","大蒜","姜","酱油（可选）","豆豉（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n* 青椒的数量 = 份数 * 3 个。\n* 肉量 = 份数 * 200g。\n* 盐量 = 份数 * 3g。\n* 生抽 = 份数 * 3ml。\n* 蚝油 = 份数 * 3ml。\n* 大蒜 = 份数 * 5g。\n* 生姜 = 份数 * 5g。\n* 酱油 = 份数 * 2ml。\n* 豆豉 = 份数 * 3g。\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["将青椒洗净，去除青椒把以及青椒籽，再用滚刀手法切好备用。","大蒜用刀拍一下，再横切成蒜瓣，生姜切碎成姜末。","将猪瘦肉切成肉片（顺着猪肉的纹理切，即刀和肉的纹理呈水平线，出来的肉片，纹路呈“川”字）。","将切好的猪肉洗净，放入空碗，再加入计算好的生抽、蚝油、盐搅拌均匀，腌制 10 分钟。","热锅，不用倒油，把切好的青椒放入锅中，大火干煸至虎皮状后，再加 2g盐继续翻炒 1 分钟 后捞起。","不用洗锅，大火热锅，加入份数 * 8ml油，等待 30s，加入蒜瓣、姜末翻炒 15s。","加入腌制好的猪肉倒入锅内翻炒 2 分钟，再加入干煸过的青椒翻炒 1 分钟。","根据个人口味喜好加入豆豉，最后加入酱油，继续翻炒 30s。","出锅，盛盘。"],"tips":"辣椒只能选择青椒，螺丝椒为最优解，切勿选择其他品种辣椒！","kcal":425.0,"difficulty":"★★★"},{"id":"htc-34fadc2fa767931c","name":"酱排骨","course":"main","category":"荤菜","path":"dishes/meat_dish/酱排骨/酱排骨.md","ingredients":["排骨","五香粉","料酒","食用油","白砂糖","老抽","生抽","蚝油","小米椒","蒜","姜"],"amountText":"每份：\n\n* 排骨 300 g\n* 五香粉 20 g\n* 料酒 10 ml\n* 食用油 30 ml\n* 白砂糖 15 g\n* 老抽 10 ml\n* 生抽 10 ml\n* 蚝油 5 ml\n* 小米椒 1 个\n* 蒜 2 粒\n* 姜 2 片","steps":["起锅烧热水，放入排骨、姜片、料酒，煮开后用勺子舀去白色油沫，2-3 分钟后出锅","冷水清洗排骨，清洗 2-3 遍","小火起锅，加入食用油，加入白砂糖 ，轻轻搅拌到糖水变成黄色","倒入排骨翻炒 30 S 后，加入生抽、蚝油、五香粉、蒜、小米椒后翻炒 30 S 后，加入清水没过排骨","大火煮 30 分钟，加入老抽上色，再煮 10 分钟","起锅摆盘"],"tips":"* 增加味道的可以考虑加入豆瓣酱、番茄酱等\n* 大火煮时间可以根据每个人情况做调整\n* 煮排骨期间，可以顺道放入 2-3 个 鸡蛋一起煮，做成简易版卤蛋","kcal":1351.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%85%B1%E6%8E%92%E9%AA%A8/1.jpeg"},{"id":"htc-aaa0f1f21191196b","name":"酱牛肉","course":"main","category":"荤菜","path":"dishes/meat_dish/酱牛肉/酱牛肉.md","ingredients":["牛腱子肉","香叶","姜","葱","老抽","桂皮","冰糖","花椒","料酒","生抽","盐","八角","黄豆酱"],"amountText":"每份：\n\n- 牛腱子肉 2000 克\n- 香叶 1 片\n- 姜 3 片\n- 葱半根\n- 老抽 15ml\n- 桂皮 1 块\n- 冰糖 7-8 粒\n- 花椒 15 粒\n- 料酒 30ml\n- 生抽 15ml\n- 盐 8 克\n- 八角 4 个\n- 黄豆酱 15ml","steps":["牛腱子肉清洗干净，用清水浸泡 1 小时，去除血水","用牙签或者叉子在牛腱子肉表面扎孔，加料酒、花椒、姜片后，用保鲜膜紧密包裹容器，腌制 4-6 小时","牛腱子肉切成 8cm，不超过 10cm 的肉块","牛腱子肉放入锅中，加入冷水至水面没过牛肉，开锅至水沸腾开始计时，同时捞出浮沫。3 分钟后停火，捞出牛肉，用温水洗净","将洗净后的牛腱子肉放入砂锅或炖锅，加水没过牛腱子肉，开大火，放入除盐之外其他未使用的配料","水开之后，大火转为小火，持续加热 90 分钟，加盐","加盐后，继续小火 90 分钟（注：每 30 分钟确认水位线，要求至少达到牛肉面高度的 80%）","加热 180 分钟后，捞出牛腱子肉，捞出牛腱子肉，用保鲜膜紧密包裹，放入冰箱冷藏数小时","取出后沿牛肉纹路切片，上桌食用，其他牛腱子肉建议不切片冷藏"],"tips":"- 操作时，需要注意观察沸腾的水位线，如发现低于 2/3 的食材应加热水至没过食材（约每 30 分钟确认一次）。\n- 用保鲜膜紧密包裹牛肉，放入冰箱冷藏数小时，可以使得切片肉质紧实不散。\n- 用牙签或者叉子在牛肉表面扎孔可以破坏筋膜，便于入味。\n\n参考资料\n\n- 下厨房app中的食谱","kcal":2265.0,"difficulty":"★★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%85%B1%E7%89%9B%E8%82%89/%E9%85%B1%E7%89%9B%E8%82%89.jpg"},{"id":"htc-249efab791e10293","name":"醉排骨","course":"main","category":"荤菜","path":"dishes/meat_dish/醉排骨/醉排骨.md","ingredients":["排骨","白砂糖","食用油","鱼露","芝麻","番茄酱","香醋","蒜头","葱","地瓜粉","鸡蛋黄"],"amountText":"每份：\n\n* 排骨 200 g\n* 白砂糖 10 g\n* 食用油 500 ml\n* 鱼露 5 ml\n* 芝麻 5 g\n* 番茄酱 5 g\n* 香醋  5 ml\n* 蒜头 2 粒\n* 葱 1 根\n* 地瓜粉 30 g\n* 鸡蛋黄 1 个","steps":["排骨中加入 5 g 地瓜粉和水进行搅拌，清洗 2-3 遍后放入大碗备用","排骨中加入鱼露、地瓜粉、鸡蛋黄 充分搅拌","将排骨一个一个放入锅中（切记不可以整碗倒入），保证每个不要粘在一起","全部放入后，每 30 S 用勺子来回两面翻转瘦肉块，直至排骨表面金黄","取出排骨，一分钟后倒入油锅中继续炸，直至瘦肉块表面出现焦黄后，取出放入大碗备用","准备一个小碗，加入蒜末、香醋、白砂糖、鱼露、番茄酱、葱花、芝麻搅拌均匀，倒入 5 ml 热油","将汤汁浇灌入排骨，在充分搅拌后倒入盘中"],"tips":"* 鱼露，又称鱼酱油，是一种广东，福建等地常见的调味品。效果类似于生抽\n* 本次制作过程中，由于疫情原因没有雨露，只能用老抽代替，所以排骨颜色偏黑，正常是金黄色","kcal":934.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%86%89%E6%8E%92%E9%AA%A8/1.jpeg"},{"id":"htc-bcbc233bc07cafa4","name":"青椒土豆炒肉","course":"main","category":"荤菜","path":"dishes/meat_dish/青椒土豆炒肉/青椒土豆炒肉.md","ingredients":["青椒","土豆","猪肉（五花肉）","葱","姜","蒜","盐","酱油","土豆淀粉"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 青椒 2 个（共约 200g）\n- 土豆 2 个（共约 300g）\n- 猪肉 200g\n- 葱 1 根（约 10g）\n- 姜 1 块（约 5g）\n- 蒜 3 瓣（约 12g）\n- 盐 7g\n- 酱油 6-10ml\n- 食用油 10-15ml\n- 土豆淀粉 5g\n- 水 15g","steps":["青椒去除根蒂切小块，土豆去皮切 2mm 薄片，猪肉切 4mm 薄片，葱横纵切 3mm 小段，姜蒜去皮拍散剁碎末；土豆淀粉加入约 15g 水搅拌均匀至水淀粉。","起锅烧油，加热至 7 成热放入猪肉片，缓缓翻滚炒至去肉红色，加入约 3ml 酱油，翻炒肉片均匀上色，放入约 2g 盐。","转 5 成油温，加入葱姜蒜炒 5 秒，然后加入土豆片，转 7 成油温均匀翻炒，加入约 5ml 酱油和 2g 盐，炒至土豆断生，表面轻微焦黄。","转 8 成油温加入青椒，大火煸炒出锅气（有白烟冒出），反复均匀翻炒 1 分钟上色，最后在锅周围倒入水淀粉转 4 成火勾芡。","在外观*呈粘稠状态*后关火，盛盘"],"tips":"","kcal":1288.0,"difficulty":"★★★","photoUrl":"https://user-images.githubusercontent.com/49046468/205808925-b0ab8f98-0325-4136-8094-3f2ae8c547d5.jpg"},{"id":"htc-f3bcbbe6cbfb3505","name":"青椒酿","course":"main","category":"荤菜","path":"dishes/meat_dish/青椒酿/青椒酿.md","ingredients":["青椒（6-8 个，选笔直、肉厚的，不要用灯笼菜椒）","猪肉（250g，肥瘦比例 3:7 的前夹肉最佳）","葱（2 根）","生姜（1 小块）","生抽","老抽","食盐","食用油","淀粉（可选，涂青椒内壁防粘、勾芡收汁）","大蒜（可选，3-4 瓣）","蚝油（可选）","料酒（可选）","鸡蛋（可选）","白胡椒粉（可选）","白糖（可选）"],"amountText":"每份：\n\n- 青椒 8 个（约 400g，选笔直肉厚的尖椒）\n- 猪肉馅 250g（肥瘦比例 3:7）\n- 葱 2 根（约 30g）\n- 生姜 1 小块（约 10g）\n- 生抽 30ml（其中 15ml 调馅，15ml 调酱汁）\n- 老抽 5ml\n- 食盐 3g\n- 食用油 30ml\n- 淀粉 10g（可选，其中 5g 涂青椒内壁、5g 水淀粉勾芡）\n- 大蒜 4 瓣（可选，约 15g）\n- 蚝油 10ml（可选）\n- 料酒 10ml（可选）\n- 鸡蛋 1 个（可选）\n- 白胡椒粉 2g（可选）\n- 白糖 5g（可选）","steps":["猪肉洗净剁成肉馅（或用绞肉机），姜切末，葱切葱花","肉馅中加入姜末、葱花、生抽 15ml、老抽 5ml、食盐 3g，搅拌均匀","可选加入：料酒 10ml、蚝油 10ml、鸡蛋 1 个、淀粉 5g、白胡椒粉 2g、白糖 5g","朝一个方向搅拌肉馅至粘稠上劲，腌制 10 分钟","青椒洗净，去蒂，用筷子小心挖去内部的籽和白筋，保持青椒完整不破","可选在青椒内壁撒干淀粉约 5g，摇晃均匀，帮助肉馅粘附不脱落","将腌好的肉馅用筷子或裱花袋塞入青椒中，尽量填满但不要太紧以防撑破","全部酿好后备用","碗中加入生抽 15ml、老抽 5ml、清水 100ml，搅拌均匀","可选加入淀粉 5g，使汤汁更浓稠","热锅，倒入 30ml 食用油，油温五六成热时放入酿好的青椒（肉面朝下先煎）","中小火慢煎，翻面使青椒各面都煎至表皮起皱呈虎皮色，盛出备用","锅留底油，可选放入蒜末爆香","倒入调好的酱汁，烧开后放入煎好的青椒","转中小火，盖上锅盖焖煮 5-8 分钟，至汤汁浓稠、青椒变软","开盖大火收汁至汤汁油亮包裹青椒，即可出锅装盘","虾滑酿青椒在广西也很常见，属于正统吃法，非邪修~","虾仁 250g 去虾线，用刀背拍成虾泥（保留一定颗粒感，口感更好，直接买成品虾滑得了，买那种三角形的裱花一样直接塞进去）","虾滑馅调味：姜末 5g、食盐 2g、淀粉 5g、生抽 10ml","可选加入：料酒 5ml、白胡椒粉 1g、蛋清半个","朝一个方向搅拌至虾滑上劲，腌制 10 分钟","后续酿入、煎制、焖煮步骤与猪肉版本一致","虾滑易熟，焖煮时间可缩短至 4-5 分钟"],"tips":"- 青椒选笔直的比弯的好塞馅料，肉厚的尖椒比薄皮的口感更好\n- 馅料朝一个方向搅拌才能上劲，口感更 Q 弹\n- 青椒内壁涂干淀粉是防粘的关键，煎时肉馅不会脱落\n- 煎至虎皮色是风味来源，不要跳过\n- 酱汁可依个人口味调整，喜欢更辣的可加桂林辣椒酱\n- 虾滑和猪肉馅可以混合使用，比例随意，虾肉增加鲜甜，猪肉提供油脂香\n- 汤汁拌饭极佳，不要收太干","kcal":1403.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%9D%92%E6%A4%92%E9%85%BF/%E6%88%90%E5%93%81.jpeg"},{"id":"htc-e1297263237b454a","name":"香干肉丝","course":"main","category":"荤菜","path":"dishes/meat_dish/香干肉丝.md","ingredients":["猪里脊（可以买超市切好且称重好的肉丝）","香干","盐","生抽","淀粉","大蒜","青椒","鸡精"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n* 香干 = 份数 * 75g\n* 青椒的数量 = 份数 * 5 个\n* 肉量 = 份数 * 100g\n* 盐量 = 份数 * 3g\n* 生抽 = 份数 * 5ml\n* 淀粉 = 份数 * 5g\n* 大蒜 = 份数 * 5g（大约 3 个蒜瓣）\n* 鸡精 = 2g\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["肉丝（没有肉丝，自己切）用生抽(3ml)，生粉混合均匀待用。","将青椒洗净，再用滚刀手法切好备用。","大蒜横切成片，香干切丝。","淀粉与水(10ml)混合，搅拌均匀。","干净锅 15ml 油，不用等油热就倒入肉丝慢慢划散，肉丝熟了，立马捞出，留油到锅里。","将蒜片和香干放入锅中，加入 2ml 生抽，翻炒均匀。","2-3 分钟，看火大小，将青椒丝放入锅中混合，翻炒。","1 分钟后，放入肉丝混合。","倒入淀粉与水的混合物勾芡，加入盐 3g，鸡精 2g，翻炒 2-3 分钟出锅。","成品。","注意，不同的锅具或者灶台，会影响翻炒的时间，建议，不确定是否熟了，可以试吃下。"],"tips":"辣椒选择青椒，螺丝椒为最优解，喜欢辣的可以加入小米椒切细碎，同青椒一起加入！","kcal":472.0,"difficulty":"★★★"},{"id":"htc-a2902089367ef836","name":"香干芹菜炒肉","course":"main","category":"荤菜","path":"dishes/meat_dish/香干芹菜炒肉/香干芹菜炒肉.md","ingredients":["豆干","香芹/芹菜","猪肉","大蒜","辣椒：青椒或者红椒都可以","花椒：可选","盐","鸡精：可选","老抽","蚝油","食用油"],"amountText":"注意，此数值大约是 2 个人的量。\n\n每份：\n\n- 豆干：150g\n- 香芹：4 根\n- 猪肉：200g\n- 蒜头：2 瓣\n- 辣椒：4 个\n- 花椒：6 粒（不喜欢可以不放，或者放花椒水）\n- 盐：5g\n- 鸡精：3g\n- 老抽：8ml\n- 蚝油：5ml\n- 食用油：10-15ml","steps":["芹菜去叶切段、切成不超过 4cm 的条状，备用","香干切条，宽约小拇指，备用","蒜头切片或者剁成蒜泥都行，备用","辣椒切圈或者斜切成条都行，备用","热锅，锅内放入 10ml - 15ml 食用油。等待 10 秒让油温升高","放入花椒、大蒜爆香（可以吃姜的也可以额外放入一些姜片/姜丝）","加入猪肉炒至变色，再加入 8ml 老抽上色翻炒均匀（有豆瓣酱的，可以放入 3ml 豆瓣酱一起翻炒）","加入香干翻炒均匀（大约 2 分钟）","加入辣椒翻炒均匀（大约 1-2 分钟）","加入芹菜，放入 5g 盐翻炒 1 分钟","加入 3g 鸡精、5ml 蚝油翻炒均匀，即可出锅"],"tips":"- 如果没有买到香芹，或者用的芹菜比较粗，可以考虑焯水，放入滚水中 1 分钟捞出，冷水冲洗（保持爽脆）\n- 如果买到的豆干比较硬、紧实，也可以切条后再焯水\n- 香干芹菜炒肉教程","kcal":741.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%A6%99%E5%B9%B2%E8%8A%B9%E8%8F%9C%E7%82%92%E8%82%89/%E9%A6%99%E5%B9%B2%E8%8A%B9%E8%8F%9C%E7%82%92%E8%82%89.jpg"},{"id":"htc-683225505a87b9d9","name":"香煎五花肉","course":"main","category":"荤菜","path":"dishes/meat_dish/香煎五花肉/香煎五花肉.md","ingredients":["五花肉条（推荐长宽高为 20cm\\*6cm\\*5cm）","生菜","酱油，盐，味精，料酒，姜蒜，油，豆瓣酱"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人吃。\n\n每份：\n\n- 五花肉条（推荐长宽高为 20cm\\*6cm\\*5cm）\n- 生菜一朵\n- 食用油 5ml","steps":["将五花肉条沿长边切片，每片厚 1mm-1.5mm，备用","将切好的五花肉放置碗中，依次加入 8g 酱油，1g 盐，1g 味精，10g 料酒，两片姜，两朵拍扁的大蒜腌制 10 分钟","将生菜叶直接用手扒下来，洗干净，备用","热锅，倒入 5ml 食用油。油轻微冒烟后下入五花肉。单面煎制焦黄色后翻面，另一边同理。","五花肉出锅后，装盘。","将豆瓣酱抹到菜叶上，卷着五花肉即可食用"],"tips":"- 操作时，小心被溅出的油烫到","kcal":2985.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%A6%99%E7%85%8E%E4%BA%94%E8%8A%B1%E8%82%89/%E9%A6%99%E7%85%8E%E4%BA%94%E8%8A%B1%E8%82%89.jpg"},{"id":"htc-4f1a2679eb840431","name":"香菇滑鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/香菇滑鸡/香菇滑鸡.md","ingredients":["大鸡腿","干香菇","姜","葱","蒜"],"amountText":"每份：\n\n- 大鸡腿 2 个\n- 干香菇 5 粒\n- 姜 2 片\n- 葱 2 颗\n- 蒜 2 瓣\n- 温水(30-40 ℃) 150ml\n- 料酒 15ml\n- 生抽 30ml\n- 盐 1.5g\n- 老抽 15ml\n- 糖 15ml\n- 香油 5ml","steps":["温水泡发干香菇","姜切小块，葱切段，蒜对半切小粒","鸡腿去骨（不去骨也可，只是略影响程序员吃饭的效率而已），切成小块","泡发的香菇一分为四，香菇水留着备用","鸡腿肉焯水 1 分钟，去除血沫和杂质","鸡腿肉中加料酒 15ml、生抽 15ml、盐 1.5g、老抽 15ml，抓匀","油温 3 成，下入鸡腿肉煸炒，等鸡腿肉金黄后盛出备用","锅留底油，下入葱、姜、蒜炒香，香菇入锅，大火翻匀","等待 20 秒会有香菇香味从锅中飘出，此时下入煸炒过的鸡腿肉，下入香菇水（全部，本程序员认为的灵魂操作）、糖 15ml、生抽 30ml","转中火不盖盖，咕嘟 2 分钟收浓汤汁，淋入香油 5ml，撒上葱花后即可关火、装盘"],"tips":"- 鸡腿去骨操作较复杂，本人经验可供参考：\n  - 鸡腿于案板摆正，骨头正对程序员，从头部划一刀至最底部，刀口要深，确保有碰到骨头\n  - 用手扒拉肉到两边\n  - 用刀尖隔开骨头上沾着的肉\n  - 鸡腿翻面，刀紧贴骨头插入，挑断骨头与肉的连接点\n  - 用刀尖切断最后的粘连即可","kcal":608.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%A6%99%E8%8F%87%E6%BB%91%E9%B8%A1/%E9%A6%99%E8%8F%87%E6%BB%91%E9%B8%A1.jpg"},{"id":"htc-36958538b5b1ee45","name":"香辣鸡爪煲","course":"main","category":"荤菜","path":"dishes/meat_dish/香辣鸡爪煲/香辣鸡爪煲.md","ingredients":["鸡爪","葱","姜","料酒","香叶","八角","生抽","老抽","蒜","小米椒","辣椒面（可选）","蚝油","五香粉","盐","鸡精"],"amountText":"- 一斤鸡爪\n- 香叶 3 片\n- 八角三个\n- 小米椒 6 个\n- 姜末 10g\n- 蒜末 10g\n- 小葱 2 根\n- 蚝油 3g","steps":["给鸡爪剪去指甲。如果买的鸡爪只有脚掌部分，对半切开即可。 如果是整只鸡爪，需要去骨。清水洗干净。","鸡爪冷水下锅，葱姜料酒焯水，水开，撇去浮沫。","加入香叶、八角、生抽、老抽，盖盖小火慢煮三十分钟。","捞出鸡爪，留一碗鸡汤备用。","起锅烧油，用小火炒香姜末、蒜末、小米椒，能吃辣再放点辣椒面。加入生抽、老抽、蚝油、五香粉、盐，炒出酱香味。","放入鸡爪，放一点盐调味，翻炒一两分钟，再倒入鸡汤，边炒边搅动。","放入鸡精提鲜，撒入葱段搅拌均匀即可出锅。","注：如果需要加入配菜，请在放入鸡爪之前，底料炒香之后执行。"],"tips":"","kcal":986.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%A6%99%E8%BE%A3%E9%B8%A1%E7%88%AA%E7%85%B2/result2.jpg"},{"id":"htc-5f3a3719b0e0ae36","name":"鱼香肉丝","course":"main","category":"荤菜","path":"dishes/meat_dish/鱼香肉丝.md","ingredients":["里脊肉 200g","胡萝卜 100g","青椒 100g","木耳（干） 5g","生抽 10ml","料酒 5ml","蛋清 1 个","淀粉 10g","醋 15ml","白糖 10g","盐 5g","姜 20g","葱 20g","蒜 2 瓣","豆瓣酱 15g"],"amountText":"注意，这道菜仅有足够 1-2 人食用的版本。","steps":["制作腌料：将下列原料混合：\n生抽 5ml\n料酒 5ml\n淀粉 5g\n水 20ml\n蛋清 1 个","制作香汁：将下列原料混合：\n生抽 5ml\n醋 15ml\n白糖 10 克\n盐 1 克\n淀粉 5g\n水 20ml","用腌料腌制里脊肉 15-30 分钟。注意将肉抓匀。","干木耳泡 4 个小时，洗净，切成小块。","青椒洗净，去蒂，切成丝。","胡萝卜洗净，切成丝，将胡萝卜丝焯水。","姜、蒜切沫。","葱切成 5mm 的小段。","将锅烧热，加入 15ml 油。","向锅内倒入准备好的腌肉，快速滑散至变白，盛出备用。","将锅烧热，加入 5ml 油。","倒入全部葱、姜、蒜、豆瓣酱。","倒入全部胡萝卜，翻炒 20s 后，放入青椒和木耳，翻炒 2 分钟。","倒入炒过的肉。快速翻炒均匀。注意不要炒超过 20 秒。","倒入香汁。快速翻炒均匀。注意不要炒超过 15 秒。","关火，盛盘。"],"tips":"","kcal":421.0,"difficulty":"★★★★"},{"id":"htc-bfaaef2163ddf728","name":"鱼香茄子","course":"main","category":"荤菜","path":"dishes/meat_dish/鱼香茄子/鱼香茄子.md","ingredients":["茄子","肉末","盐","糖","味精","生抽","老抽","醋","水淀粉","豆瓣酱"],"amountText":"每次制作前需要确定计划做几份。一份正好够一个人吃。\n\n- 茄子 2 根\n- 肉末 20g\n- 盐 3-5g\n- 糖 5-10g\n- 味精 5g\n- 生抽 10ml\n- 老抽 5ml\n- 醋 10ml\n- 水淀粉 100ml\n- 豆瓣酱 20-30g\n- 小葱、姜、蒜、小米辣 （根据自己口味）","steps":["将茄子切成条。","将肉切成肉沫，葱姜蒜切碎、小米椒切丁。","调鱼香汁：碗中放入盐、味精、糖、生抽、老抽、醋、水淀粉搅拌均匀。","锅中倒入 300ml 油，开小火（小火容易掌控），等油温七成热（小火大约 40 秒，有烟冒出）放入茄子炸两分钟，当茄子边缘微黄就捞出。多出的油可以盛出以后炒菜用。","锅中留 15-30ml 油，倒入肉沫炒至颜色变白就盛出来。","锅中倒入 15-30ml 油，放入豆瓣酱、葱白、姜、蒜炒香，然后倒入肉沫翻炒均匀。","加入 80-150ml 清水（水面预计茄子八成高度为准），倒入茄子、倒入料汁，爆炒入味收汁。最后放入葱翻炒均匀，就可以起锅了。"],"tips":"- 茄子看个人喜好，可以去皮，肉沫也可以多放一点。\n- 参考: 鱼香茄子详细步骤","kcal":579.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%B1%BC%E9%A6%99%E8%8C%84%E5%AD%90/yxqz1.jpg"},{"id":"htc-c68aaa42a6ac9d71","name":"麻婆豆腐","course":"main","category":"荤菜","path":"dishes/meat_dish/麻婆豆腐/麻婆豆腐.md","ingredients":["内脂豆腐（推荐清美）","水果刀","咸鸭蛋（推荐留夫鸭的，这个是灵魂）","五花肉（超市的肉糜也行）","大蒜","生姜","小米椒（不吃辣的可选）","香辣酱（推荐广乐的）","花椒","食盐","酱油（味极鲜酱油）"],"amountText":"- 1 盒内脂豆腐\n- 1 枚咸鸭蛋\n- 20-30g 五花肉\n- 两瓣大蒜\n- 2 片生姜\n- 5 根小米辣\n- 5g 蒜蓉辣酱\n- 20 颗花椒\n- 3g 食盐\n- 10g 酱油","steps":["大蒜和生姜切碎，备用","小米辣切成辣椒圈，备用","五花肉切成肉糜（本来就是买的肉糜的跳过）","肉糜中加入一半的食盐和味极鲜酱油，搅拌均匀，备用","鸭蛋用菜刀竖着对半切开（注意安全），去除蛋黄（一定要去除，不然会腥），剩下的蛋白捣碎成大约 2 mm * 2 mm 大小，不用太碎，备用","打开豆腐包装，用水果刀将在盒子中的豆腐划成大约 2.5 cm * 3 cm 大小，备用","热锅，锅内放入 10ml - 15ml 食用油。等待 10 秒让油温升高","调成小火，放入大蒜、生姜、辣椒圈、花椒、咸鸭蛋、蒜蓉辣酱翻炒 20 秒，炒出香味","调成中火，放入肉糜，翻炒大约 1 分钟，肉炒变色","调成小火，放入豆腐，将剩下的食盐、味极鲜酱油酱油均匀的洒在豆腐上","从锅边倒入开水（不然豆腐容易破），没过豆腐即可","开大火，水沸腾后立马转入中火，等待大约 10 分钟","等到水只剩 1/5 并且豆腐表面已经入色，关火，盛盘"],"tips":"- 期间一定要注意观察，防止糊锅","kcal":476.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%BA%BB%E5%A9%86%E8%B1%86%E8%85%90/1.jpeg"},{"id":"htc-1a8b110f53c68d13","name":"麻辣香锅","course":"main","category":"荤菜","path":"dishes/meat_dish/麻辣香锅.md","ingredients":["青菜（油菜、油麦菜、菠菜）","无骨肉（猪肉、牛肉、鸡肉、鱼丸、火腿肠）","干豆腐","北京麻辣方便面","干辣椒"],"amountText":"此数值大约是 3 个人的量。\n\n- 青菜共需 455 克，其中油菜、油麦菜、菠菜的比例按自己喜好分配即可\n- 无骨肉共需 430 克，其中猪肉、牛肉、鸡肉、鱼丸、火腿肠的比例按自己喜好分配即可\n- 干豆腐 152 克\n- 北京麻辣方便面 1 袋\n- 干辣椒 5 克\n- 麻辣香锅调料 110 克\n\n以上内容中，青菜、无骨肉、干豆腐、北京麻辣方便面的配比为推荐配比，如果有自己喜欢的食材，可以按喜好重新分配比例。","steps":["烧开一锅水（水量能没过第 2-4 步中的食材即可）。","在开水中放入青菜，焯 5 分钟后盛出备用。","在开水中放入无骨肉，焯 4 分钟后盛出备用。","在开水中放入北京麻辣方便面，煮 2 分钟后盛出备用。","倒出开水，擦干锅具，放入 105 克食用油，大火加热 30 秒。","放入麻辣香锅调料，翻炒 20 秒。","放入干辣椒，翻炒 10 秒。","放入焯过的青菜，改中火，翻炒 3 分钟。","放入焯过的无骨肉，翻炒 3 分钟。","放入煮过的北京麻辣方便面，用筷子翻动 1 分钟。","关火，出锅。"],"tips":"关于火候的说明：\n\n- 大火通常温度在 240 摄氏度，以电磁炉为例，输入功率大约 2 千瓦。\n- 中火通常温度在 120 摄氏度，以电磁炉为例，输入功率大约 1.4 千瓦。","kcal":1050.0,"difficulty":"★★★"},{"id":"htc-636808171f3d3a8b","name":"黄油鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/黄油鸡.md","ingredients":["鸡腿肉（去骨）","酸奶","黄油","淡奶油(Heavy Cream)","番茄","洋葱","生姜","大蒜","腰果（用于增稠）","姜黄粉","红辣椒粉（Kashmiri 红辣椒粉最佳，色红味不辣）","印度综合香料粉(Garam Masala)","香菜粉","孜然粉","小豆蔻粉","干葫芦巴叶(Kasuri Methi)— 可选但强烈推荐","糖","盐","食用油","炒锅","搅拌机/料理机"],"amountText":"每次制作前需要确定计划做几份。一份正好够 3-4 个人食用。\n\n每份：\n\n**腌鸡部分：**\n\n- 鸡腿肉 500g（去骨，切大块）\n- 酸奶 80ml\n- 生姜 10g，磨碎\n- 大蒜 4 瓣（约 12g），磨碎\n- 红辣椒粉 5g\n- 姜黄粉 3g\n- 盐 3g\n- 柠檬汁 15ml\n- 食用油 15ml\n\n**酱汁部分：**\n\n- 番茄 5 个（约 500g），切块\n- 洋葱 1 个（约 100g），切块\n- 腰果 30g\n- 生姜 10g\n- 大蒜 4 瓣\n- 黄油 50g\n- 淡奶油 100ml\n- 红辣椒粉 5g（Kashmiri 红辣椒粉最佳）\n- 香菜粉 5g\n- 孜然粉 3g\n- 印度综合香料粉 3g\n- 小豆蔻粉 2g\n- 干葫芦巴叶 3g（用手搓碎）\n- 糖 10g\n- 盐 5g\n- 水 100ml","steps":["在大碗中混合酸奶、生姜泥、大蒜泥、红辣椒粉、姜黄粉、盐、柠檬汁","放入鸡肉块，充分裹上腌料","盖保鲜膜，冷藏腌制至少 1 小时","在平底锅中倒入 15ml 食用油，大火加热","将腌好的鸡肉块放入锅中（不要倒入腌料汁）","大火煎至*两面焦黄*（每面约 3 分钟），鸡肉不需要完全煮熟","盛出备用","在锅中放入番茄块、洋葱块、腰果、生姜、大蒜和水 100ml","大火煮沸后转中火，煮 15 分钟，直至*所有材料完全软烂*","稍微冷却后，倒入搅拌机中打成*细腻顺滑的泥状*","用滤网过滤一遍，去除渣滓，得到顺滑的酱汁，备用","在炒锅中放入黄油 50g，中火加热融化","倒入过滤好的番茄酱汁","加入红辣椒粉 5g、香菜粉 5g、孜然粉 3g、盐 5g","翻炒 3-5 分钟，直至*酱汁颜色变深且油花浮出*","放入烤好的鸡肉块，翻拌均匀","加入糖 10g（平衡番茄的酸味），搅拌","倒入淡奶油 100ml，搅拌均匀","小火炖 10-12 分钟，使鸡肉完全熟透且吸收酱汁","加入印度综合香料粉 3g、小豆蔻粉 2g","撒入干葫芦巴叶 3g（用手搓碎后撒入）","搅拌均匀，关火","盛盘，可额外淋上少量淡奶油作为装饰"],"tips":"- 干葫芦巴叶(Kasuri Methi)是这道菜独特风味的关键配料，能赋予一种特殊的草本香气。在印度食品店或电商平台可以购买到。\n- 使用 Kashmiri 红辣椒粉可以使颜色更鲜红但辣度较低。如果买不到，可以用普通红辣椒粉减半并加入 3g 红甜椒粉。\n- 腰果的作用是使酱汁更加浓稠丝滑。如果对坚果过敏，可以用等量的淡奶油替代。\n- 此菜通常搭配印度烤饼(Naan)或巴斯马蒂米饭食用。\n- 黄油鸡被认为是印度对世界美食最大的贡献之一，在全球各地的印度餐厅菜单上几乎都名列前茅。","kcal":641.0,"difficulty":"★★★★"},{"id":"htc-832e8ac5e9aae360","name":"黄焖鸡","course":"main","category":"荤菜","path":"dishes/meat_dish/黄焖鸡.md","ingredients":["鸡腿","香菇（干香菇最佳）","青椒","生姜片","干辣椒","盐","料酒","白胡椒粉","白糖","酱油","味精","土豆（可选）"],"amountText":"- 鸡腿 = 两只\n- 香菇（干香菇最佳）= 5 朵\n- 青椒 = 两个\n- 生姜片 = 两片\n- 干辣椒 = 5，6 个\n- 盐 = 10g\n- 料酒 = 10ml\n- 白胡椒粉 = 5g\n- 白糖 = 5g\n- 酱油 = 5ml\n- 土豆 = 一个（可选，可使汤汁更粘稠）","steps":["鸡腿洗净，剁成4cm大小的块","生姜切片、干辣椒切成小圈","香菇切片，青椒切成细长的马蹄状，若为干香菇，洗净灰尘后泡一晚上并留香菇水备用","若有土豆，切为与鸡肉大小类似的滚刀块","炒糖色：锅里倒入底油，冷油时放入白糖（有一定难度，新手可跳至鸡肉炒制并使用老抽替代）","小火慢慢加热，待油温逐渐升高，白糖开始融化并变成较深的棕色（期间要不断搅拌，防止糊锅）","迅速倒入鸡块，转大火，快速翻炒！烹入料酒，继续翻炒片刻","将生姜片和干辣椒倒入","放入酱油，炒匀","倒入香菇水或清水，以能淹住鸡肉为准","倒入香菇片，白胡椒粉，盐，土豆","翻炒均匀后，盖上锅盖焖煮，转中小火15——20分钟，有条件可以转至砂锅","待鸡肉软烂，汤汁浓稠后（汤汁不要收的太干），最后放入青椒","放入味精，兜炒均匀后，关火！青椒基本断生即可，不要炒时间久了"],"tips":"","kcal":766.0,"difficulty":"★★★"},{"id":"htc-292d0a9d95d851f8","name":"黄瓜炒肉","course":"main","category":"荤菜","path":"dishes/meat_dish/黄瓜炒肉.md","ingredients":["黄瓜","猪瘦肉","食用油","生抽","盐","蒜","小米辣"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n* 黄瓜 = 100 克  * 份数\n* 猪肉 = 50 克  * 份数\n* 油量 = 50 克 * 份数\n* 盐量 = 10  克  * 份数\n* 酱油 = 5  克  * 份数\n* 蒜瓣 = 2  瓣  * 份数\n* 小米辣 = 1  根  * 份数","steps":["将猪瘦肉切片，放入碗中，倒入食用油 10 克，生抽，搅拌均匀，腌制 10 分钟","将黄瓜切去 5 厘米的头尾，剩余部分斜着切成 0.5 厘米的薄片","将黄瓜倒入碗中，撒上盐 8 克，搅拌均匀，腌制 5 分钟","将蒜瓣去皮，压扁，切成蒜末备用","将小米辣去丁切分成均匀 0.5 厘米的段状","热锅，倒油 40 克，等油温到冒烟，放入蒜蓉小米辣翻炒 5 次","放入腌制好的猪瘦肉，翻炒至肉熟变色","放入黄瓜，加入盐 2 克，大火翻炒均匀半分钟，出锅\n如果无法保证大火，可能会有点生。可以考虑增加到 50 秒。"],"tips":"","kcal":550.0,"difficulty":"★★★"},{"id":"htc-e38c861fa4b779d7","name":"黑椒牛柳","course":"main","category":"荤菜","path":"dishes/meat_dish/黑椒牛柳/黑椒牛柳.md","ingredients":["牛肉（可以用牛里脊肉或者牛排肉）","洋葱","菜椒（红/黄椒）","淀粉","黑胡椒（粉）","黑椒（腌料）","盐","花生油","注：粉与腌料可相互替代，具体用量请参照您购买的食品包装上的说明。","建议使用不粘锅。"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2-3 个人食用\n\n总量：\n\n- 牛肉量 = 份数 * 100 克 （视就餐者胃容量和锅容量酌情增减）\n- 洋葱量 = 份数 * 1/12 个（即 3 人时约切 1/4 ）\n- 菜椒量 = 份数 * 1/12 个（即 3 人时约切 1/4 ）\n- 盐量 = 份数 * 1 克\n- 淀粉 = 份数 * 3 克\n- 黑椒腌料 = 参照所购商品的说明按比例腌制\n- 黑胡椒粉 = 份数 * 1 克（实际上是随便撒）\n- 花生油 = 份数 * 10ml （实际上油量是依据菜量变动的，如对牛肉的量有增减请按对应比例变动）\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["将牛肉切条，长度最好控制在 8 厘米以下，厚度约 5-10 毫米，宽度约 1 厘米（要求不严格）","利用腌料腌制牛肉，混合均匀后静置，用量与时间请参照商品说明，可以延长不能缩短。","如果使用液态腌料，可以在腌制结束前三分钟撒一层黑胡椒粉，然后再加入淀粉，再次混合均匀后静置 20 分钟。","开火，热锅，加入花生油。","当能看到锅里的油冒出一丝烟时，放入牛肉，翻炒。","开中火偏大，翻炒 2 分钟至牛肉外表变色（即不出现明显血色，有血色部分说明翻炒不到位）（此处应小心油滴溅射）。","放入洋葱和菜椒，翻炒 2 分钟。","加入盐，再次撒一份黑胡椒粉，翻炒 30 秒，搅拌均匀。","观察洋葱已经变软即可关火，出锅，盛盘。"],"tips":"","kcal":216.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%BB%91%E6%A4%92%E7%89%9B%E6%9F%B3/%E9%BB%91%E6%A4%92%E7%89%9B%E6%9F%B3.jpg"},{"id":"htc-f20a63e1bd7e9c71","name":"黔式腊肠娃娃菜","course":"main","category":"荤菜","path":"dishes/meat_dish/黔式腊肠娃娃菜/黔式腊肠娃娃菜.md","ingredients":["黔式腊肠","娃娃菜"],"amountText":"按照 1 人的份量：\n\n- 黔式腊肠 200g\n- 娃娃菜 300g\n- 水 750ml","steps":["锅内放入 750ml 水，开火加热至沸腾","放入腊肠，计时 13 分钟","放入娃娃菜，计时 2 分钟","关火，夹出腊肠及娃娃菜","娃娃菜切段、腊肠切片，装盘"],"tips":"- 根据锅的大小，建议以水量没过食材为宜，宁多勿少\n- 如果没有刀具，娃娃菜和腊肠不切也可以","kcal":1030.0,"difficulty":"★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/meat_dish/%E9%BB%94%E5%BC%8F%E8%85%8A%E8%82%A0%E5%A8%83%E5%A8%83%E8%8F%9C/%E9%BB%94%E5%BC%8F%E8%85%8A%E8%82%A0%E5%A8%83%E5%A8%83%E8%8F%9C.jpg"},{"id":"htc-617f7ae9488e0b06","name":"凉皮","course":"main","category":"半成品","path":"dishes/semi-finished/凉皮.md","ingredients":["凉皮、面筋","盐、鸡精、蚝油、生抽、老抽、香油、香醋、芝麻酱（原味芝麻酱最佳）","黄瓜、大蒜、绿豆芽","盆、碗、盘子、蒜臼"],"amountText":"* 凉皮用量为 300 g/人 向下取整。\n* 芝麻酱的用量为 30 g/人 向下取整。\n* 黄瓜 100g/人、绿豆芽 50g/人。","steps":["锅中加入 500ml 水。煮沸。","将绿豆芽放入锅中，大火煮 60 秒。豆芽捞出，过凉水，放入盘中备用。","黄瓜切丝放入盘中备用","将 10g 蒜瓣剥皮、放入蒜臼中加入 1g 盐。锤成蒜泥，加入 10g 自来水。放置备用。","注：超市购买来的凉皮表面一般会有食用油，可以使用自来水清洗。面筋同样。","注：清洗面筋之后，请用手将面筋中的大量水分挤出（不需过于用力）。","准备小碗，加入 3g 盐、2g 鸡精、5g 生抽、1g 老抽、1g 香油、2g 蚝油、香醋 5g、（盐、香醋均可根据个人口味酌量添加，以上数据只是大众口味）。","以上调料加入 25-35g 温水（据个人咸淡程度），使用筷子将其拌匀、溶解。静置一旁冷却。","注：以下计量均为一人份，如果有 n 人，请自觉将计量乘以 n","拿出小碗，将准备好的芝麻酱放入其中。","加入 4g 盐、3g 鸡精、5g 生抽、1g 老抽、3g 蚝油。","使用筷子将其调料与芝麻酱拌匀。","加入 10g 清水将其拌匀。","上一步骤重复 2、3 次（次数根据个人对芝麻酱的浓稠程度而定）。","拿出之前准备好的小盆，加入之前准备好的凉皮。","倒入盐水，使用筷子将其拌匀。随之盛入小碗（盐水一并倒入碗中）。","豆芽放置凉皮上、面筋随后放上。","将调配好的芝麻酱从面筋上方倒下。","撒上黄瓜丝。","如有喜爱可以加入辣椒油。","色香味俱全的家常凉皮出炉！"],"tips":"个人口味根据地区、天气、时间均有不同，调料的具体使用量请据个人情况而定。","kcal":761.0,"difficulty":"★★★"},{"id":"htc-72605b6e5df12044","name":"半成品意面","course":"main","category":"半成品","path":"dishes/semi-finished/半成品意面.md","ingredients":["1 袋 半成品意大利面（推荐品牌圃美多）","50 ml 清水","平底锅 或 微波炉","> 不同类型的意面烧制时长有所不同，这里是意大利直面的标准。"],"amountText":"- 2 人 1 顿 520g（以半成品为准）\n\n> 使用上述条件，按需求（包括但不限于日常食量、心情和饭前运动情况）计算材料用量。","steps":["热锅","将 50 ml 清水倒入平底锅","将面条放入，炒 1 分钟","将酱料倒入，翻炒 1 分钟","装盘即可","将面条放入「可用于微波炉加热」的盘子中","将附带的酱料倒在面条上","倒入 50 ml 清水","700W 加热 2 分钟","取出拌匀即可"],"tips":"- 传统意大利面非常长。20 世纪下半叶开始流行短的意大利粉，典型长度 25–30 cm。\n- “Spaghettoni”是较厚的意大利粉。“Spaghettini”较细的意大利面。“capellini”是更细版的意大利面。","kcal":578.0,"difficulty":"★"},{"id":"htc-e960ac6812f3005c","name":"懒人蛋挞","course":"main","category":"半成品","path":"dishes/semi-finished/懒人蛋挞/懒人蛋挞.md","ingredients":["需要烤箱 1 个（有上下火功能的最佳，也可以没有）","隔热手套 1 双","网购蛋挞液 1 盒，蛋挞皮 1 盒（附近的大超市也可以，比如家乐福、沃尔玛等等）"],"amountText":"每份：\n\n- 蛋挞皮 1 个\n- 蛋挞液约 10ml，到达挞皮的 4/5 最佳","steps":["烤箱 200 度，预热 10 分钟","在烤盘上放上蛋挞皮，蛋挞皮中倒入蛋挞液约 10ml，具体分量需要看蛋挞皮大小，通常倒入 4/5 即可","将烤盘放入烤箱内，上下火 190 度，烤 10 - 20 分。如果想快速烤出蛋挞液上的焦褐斑点，需要上火更高一些，通常是 200 - 210 度","蛋挞液烤出焦褐斑点，蛋挞皮完全蓬松冒油即可"],"tips":"- 操作时，可以根据焦褐斑大小适当调整时间，如果需要\n- 可以在蛋挞中加 10g 碎芝士，就是一道芝士蛋挞啦~","kcal":137.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/semi-finished/%E6%87%92%E4%BA%BA%E8%9B%8B%E6%8C%9E/%E6%87%92%E4%BA%BA%E8%9B%8B%E6%8C%9E.png"},{"id":"htc-f3e472bcc3e687e5","name":"炸薯条","course":"main","category":"半成品","path":"dishes/semi-finished/炸薯条/炸薯条.md","ingredients":["1 袋半成品薯条（推荐品牌麦肯）","1 个空气炸锅（喜欢脆的切忌小牌子）","> 注意，使用的烹饪工具不同炸薯条可能有不同的做法，这里仅介绍使用「空气炸锅」的做法。"],"amountText":"- 作为主食，1 人 1 顿 400g（以半成品为准）\n- 作为小食，1 人 1 顿 1/4 主食质量+-50g\n\n> 使用上述条件，按需求量（包括但不限于日常食量、心情和饭前运动情况）计算材料用量。","steps":["开封大分量半成品薯条注意开口要小，可以有效减少长久储藏下薯条表面结霜。","插电，200℃预热 5 分钟。","预热的目的是为了确保放入食材的时候锅内温度已经处于烹饪所需温度。","注意，预热完再拿出薯条，不应等薯条软化后再炸制。","取出薯条放入空气炸锅，200℃20 分钟。","取出薯条的时候注意半成品薯条已经有油，所以要异步去做客户端内刀斯林的话需要使用夹持工具。","5~10 分钟时可以拿出锅体晃动使薯条受热均匀也防止粘连。","10 分钟~15 分钟时，拿出锅体，往已经干了的薯条表面喷 1 层面积为薯条表面积 2/3 的油。","喜欢脆薯条的，取出后拿着锅体跳舞让空气经过薯条表面后装盘；喜欢软薯条的直接装盘。配合蘸酱或浇上酱汁更佳。"],"tips":"- 番茄酱、蛋黄酱、蜂蜜芥末酱、蒜香酱油……炸薯条的晋级之路在于对酱料及酱料组合的探究。","kcal":1132.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/semi-finished/%E7%82%B8%E8%96%AF%E6%9D%A1/%E7%82%B8%E8%96%AF%E6%9D%A1.jpg"},{"id":"htc-1bc98124aec50771","name":"牛油火锅底料","course":"main","category":"半成品","path":"dishes/semi-finished/牛油火锅底料.md","ingredients":["牛油 4500 g","（色拉油 或 菜籽油） 1000 ml","纯猪油 500 g","豆瓣（郫县） 1000 g","糍粑辣椒 3000 g","老姜（切片） 250 g","大葱（切段） 100 g","洋葱（切丝） 100 g","大蒜（切片） 200 g","豆鼓（剁碎）（永川） 10 g","豆母子 140 g","红花椒 150 g","老油 ? 颗粒香料 100 g : 整形香料 150 g","麦芽粉（肉香） 12.5 g","白酒(52%VOL) 150 ml","老油 ?? 干辣椒面 15 g","山奈 5 g","八角 10 g","草果 10 g","肉桂 10 g","丁香 5 g","小茴香 10 g","白芷 10 g","荜拨 5 g","香草 10 g","香果 10 g","山楂 10 g","陈皮 5 g","香茅 10 g","砂仁 10 g","白蔻 10 g","香叶 10 g","#### 颗粒香料","以上配料放入粉碎机打碎至大约 4 mm 颗粒备用。","#### 整形香料","以上配料洗净备用。"],"amountText":"- 每份原料可制作 7.5 kg 火锅底料/火锅老油","steps":["锅置旺火（大火）放入牛油烧至 八成热(240±10°C) 时放入 老姜、大葱、洋葱、大蒜 (各100g)，炸干（吸尽异味（牛油腥味））后捞出扔掉。","放入 (色拉油 || 菜籽油)、纯猪油，等待锅中油温下降到 五成热(150±10°C) 时放入 糍粑辣椒 持续翻炒 5-8 分钟。","放入 豆瓣 炒散，转用 中小火 慢炒至料渣略发白翻砂（发出沙沙声）。","油在外观呈现樱桃红时放入 姜片(150g)、大蒜(100g) 炒香，大约 15 秒。","放入 豆鼓、豆母子 炒香，放入 红花椒、小茴香 炒香。","（老油） 此刻放入 颗粒香料","放入 麦芽粉 炒散，放入 白酒 炒散。","起锅装入容器中，静置于温度低的环境(10-20) 5 天后再使用效果最佳。","起锅装入容器中放入 干辣椒面 搅匀置放 24 小时，等待制作 老油。","将底料倒入锅中，加入 3/5 的开水用大火烧开 （底料:2/5 开水:3/5）。","烧开后表面会出现泡沫，将泡沫撇净。","转用 中小火 慢熬出味（约 25-30 分钟），过滤去渣。","等待容器中 油水分离 后，将表面的 油 撇净（将油打出来） 装入另外的容器。","将上一步所 撇 出来的 油 重新倒入 净锅 中，直至 炼干 油中水分起锅装入容器即为 火锅老油。"],"tips":"- 警告：操作时请擦干手上水滴！以免水进入油锅中发生爆炸！造成严重烧伤！","kcal":585.0,"difficulty":"★★★★★"},{"id":"htc-ad951394e7a99fe2","name":"空气炸锅羊排","course":"main","category":"半成品","path":"dishes/semi-finished/空气炸锅羊排/空气炸锅羊排.md","ingredients":["必备：羊排（推荐 JD 购买大庄园 新西兰进口 羔羊法式肩排，500g/袋共三片，JD 打折的话 42 元）","必备：黑椒混合牛排调味料（懒）","必备：蒜蓉酱（推荐川娃子的，同样是因为懒）","必备：厨房纸","可选：黄油（JD 买小盒装的，一片一小盒）","可选：烧烤料","可选：罗勒碎","可选：空气炸锅烤架（用烤架油比较少，底下更容易熟，洗起来麻烦。不用的话比较入味。看个人选择啦）"],"amountText":"- 羊排 1 片约 160g\n- 黑椒混合牛排调味料 5g\n- 蒜蓉酱 20g\n- 黄油 1 小盒 10g 或 烧烤料 20g","steps":["羊排放入碗中清水洗净血水","羊排用厨房纸吸干水分，双面抹上黑椒混合调味料、蒜蓉酱，静置腌制 20 分钟","锡纸碗放上烤架，羊排放在烤架上，撒上罗勒碎，黄油或烧烤料放在羊排上，空气炸锅 180° 10 分钟","羊排翻面，撒上罗勒碎，黄油（从锡纸碗里舀上来）或烧烤料放在羊排上，空气炸锅 180° 5 分钟（可以视个人喜好加一点时间，这里写的是不会焦的时间）"],"tips":"- 推荐购买温控比较好的空气炸锅，不然可能会糊","kcal":473.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/semi-finished/%E7%A9%BA%E6%B0%94%E7%82%B8%E9%94%85%E7%BE%8A%E6%8E%92/%E7%BE%8A%E6%8E%92.jpg"},{"id":"htc-01b1d98676a5b225","name":"空气炸锅鸡翅中","course":"main","category":"半成品","path":"dishes/semi-finished/空气炸锅鸡翅中/空气炸锅鸡翅中.md","ingredients":["必备：鸡翅中（推荐买泰森的奥尔良鸡翅中，JD 打折的话 30 多一袋 454g 大概 12 个。上鲜和圣农的也买过，没这个方便。泰森的是腌好的，如果有时间的话可以买没腌的自己腌。）","可选：罗勒碎（撒上去纯粹为了好看）","可选：云南单山蘸水（代替烧烤料）"],"amountText":"- 鸡翅中 6 个（泰森奥尔良鸡翅中，其他品牌例如圣农嘟嘟翅可能会大一些，请自行根据食量斟酌）","steps":["鸡翅从冰箱拿出来，鸡翼面朝下放入锡纸烤盘，撒上罗勒碎，盖上保鲜膜自然解冻 20 分钟","撒上罗勒碎，空气炸锅 200°C，10 分钟","翻面，撒上罗勒碎，空气炸锅 200°C，7 分钟"],"tips":"- 推荐购买温控比较好的空气炸锅，不然可能会糊","kcal":504.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/semi-finished/%E7%A9%BA%E6%B0%94%E7%82%B8%E9%94%85%E9%B8%A1%E7%BF%85%E4%B8%AD/%E9%B8%A1%E7%BF%85%E4%B8%AD_0.jpg"},{"id":"htc-6c8fa75dcb07963c","name":"速冻水饺","course":"main","category":"半成品","path":"dishes/semi-finished/速冻水饺.md","ingredients":["未过期的一袋速冻水饺"],"amountText":"* 一般一个人可以食用 7～10 个水饺\n* 一个水饺约需要本身体积两倍的水（饺子倒入锅内时，水的高度应一至两倍于饺子的高度，即饺子高度为 1，水高度则为 1~2）\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["中火，将水倒入锅中，静候水煮沸。","将饺子倒入锅中。","倒入锅前可以适当用水过一下。","倒入饺子后，可以用炒菜勺子或铲子搅水，但要注意不要铲到饺子上，以避免粘锅上撕破皮或互相粘连造成粘连处夹生。","频率不需要太高，平均每 30 秒摇 3 秒，饺子浮起后不需要再做此步。","饺子浮起及水再次煮沸后，用炒菜勺子盛起一个饺子观察，如果面皮有夹生可用炒菜勺子舀入 80ml 凉水，将水降温，然后继续煮至沸腾，此间重复此观察、搅拌操作，最多加两次水就能全熟。","所有饺子浮起后（下饺子后约 8 分钟）用铲子或漏勺把饺子铲入盘或碗中，装盘后即可食用。","吃完饺子后，等锅内水温降低，将水倒掉并用洗洁精及时刷锅，不然过段时间锅内煮过的面粉会在锅壁形成黏糊糊的物质。"],"tips":"这道菜存在一些补充做法，包括但不限于：\n\n额外添加下列材料：\n\n* 黑醋 10ml\n* 姜 一小块 50 克\n* 香油 2 滴\n* 大蒜/蒜泥 3 瓣/人\n\n* 考虑搭配黑醋食用。建议用量：10-20ml。\n* 考虑姜切丝，在小碗加入 20ml 的黑醋与姜丝搅拌当蘸料，味道更丰富。\n* 考虑搭配黑醋时加入 1~3 滴香油，搅拌当蘸料。\n* 考虑搭配黑醋时加入砸好的蒜泥，搅拌当蘸料。（口腔内会残留蒜味，若饭后需要与他人面对面谈话建议放弃或清洁口腔）","kcal":502.0,"difficulty":"★"},{"id":"htc-68ca6633c10d07d9","name":"速冻汤圆","course":"main","category":"半成品","path":"dishes/semi-finished/速冻汤圆/速冻汤圆.md","ingredients":["速冻汤圆","微波炉"],"amountText":"每份：\n\n- 速冻汤圆：11 个。数量取决于碗的大小。保证放入的汤圆最高不超过碗高度 - 5mm。","steps":["取出速冻汤圆，放入碗中。","倒入开水，直至浸没汤圆。","微波炉高火 4 分钟。","假如汤圆均已吸水膨胀，则已熟。","如果没熟，再加热 1 分钟。"],"tips":"- 注意先加汤圆再加热水，不要颠倒，不然汤圆倒入热水可能会溅出烫伤。以及无法控制水面高度可能溢出。\n- 假如微波炉里碗太烫无法取出，可以用毛巾，或者某些微波炉可以连托盘一起取出。","kcal":568.0,"difficulty":"★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/semi-finished/%E9%80%9F%E5%86%BB%E6%B1%A4%E5%9C%86/%E9%80%9F%E5%86%BB%E6%B1%A4%E5%9C%86.jpg"},{"id":"htc-2e33e0141c78c027","name":"速冻馄饨","course":"main","category":"半成品","path":"dishes/semi-finished/速冻馄饨.md","ingredients":["未过期的一袋速冻馄饨（自带调味料包更佳）","电饭煲（推荐品牌小米智能电饭煲）","盐（速冻馄饨无调味料包时）","鸡精（速冻馄饨无调味料包时）","胡椒粉（速冻馄饨无调味料包时）","香油（速冻馄饨无调味料包时）","香菜 1 根（可选）","> 注意，使用的烹饪工具不同速冻馄饨可能有不同的做法，这里仅介绍使用「电饭煲」的做法。"],"amountText":"* 一般一个人一顿可以食用 12～20 个馄饨\n* 当所有馄饨放入电饭煲中时，能刚好没过所有馄饨的水乘以 2~3 倍的水量（一人食用的馄饨约需要 600ml 水量）","steps":["将水倒入电饭煲中，按炖或煮的模式运行 35 分钟，此时揭开电饭煲应看到水为沸腾状态。","将速冻馄饨小心放入水中，注意不要烫伤。","放入电饭煲前可以适当用水过一下。","如果馄饨有调料包，此时可一并加入水中。","盖上电饭煲，按同样炖或煮的模式运行 20 分钟。","将所有馄饨连同能没过所有馄饨的水一同盛入碗中。","如果此前没有加入调料包，此时可按自身口味轻重加入盐、鸡精、胡椒粉、香油调味。","也可撒上 5~8 片香菜叶佐味（仅适用于对香菜味道不敏感的人）。"],"tips":"* 出锅后也可以加入水煮荷包蛋（太阳蛋）一起食用。","kcal":540.0,"difficulty":"★★"},{"id":"htc-3c05ffd63abd9ea2","name":"勾芡香菇汤","course":"soup","category":"汤羹","path":"dishes/soup/勾芡香菇汤/勾芡香菇汤.md","ingredients":["香菇","香葱","食用油","食用盐","鸡精","生粉"],"amountText":"每份：\n\n* 鲜香菇 2 朵\n* 香葱 0.5 根\n* 鸡精 3 g\n* 食用油 10 ml\n* 食用盐 3 g\n* 开水 350 ml\n* 生粉 10 g","steps":["香菇切片（每片厚度 0.5-1 cm,厚点相对薄点更有嚼劲），放入大碗中，倒入 2g 食用盐 浸泡 15 分钟","生粉倒入小碗中，加入 50ml 水，搅拌生粉直至融化没有颗粒（即水淀粉）","倒掉碗中的盐水，适当去掉香菇本身的水分（方便下一步煎炸）【可选】","小火，倒入油，待油开始冒小泡（小火 30s ，看每个锅的功率），倒入香菇，每面煎 10s 【可选】","倒入开水 300ml ，调中火再煮 3-5 分钟","倒入水淀粉，适当搅拌锅中汤汁后，加入 3g 盐、3 g ，最后撒上葱花出锅"],"tips":"","kcal":146.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/soup/%E5%8B%BE%E8%8A%A1%E9%A6%99%E8%8F%87%E6%B1%A4/1.jpeg"},{"id":"htc-95d7b404d04ee264","name":"奶油蘑菇汤","course":"soup","category":"汤羹","path":"dishes/soup/奶油蘑菇汤.md","ingredients":["白蘑菇","洋葱","黄油","面粉","牛奶","淡奶油","黑胡椒碎","盐","清水","---"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1~2 人食用。\n\n总量（按每份）：\n\n- 白蘑菇 200 克  \n- 洋葱 50 克  \n- 黄油 15 克  \n- 面粉 10 克  \n- 牛奶 200 毫升  \n- 淡奶油 30 毫升  \n- 清水 100 毫升  \n- 盐 2 克  \n- 黑胡椒碎 1 克\n\n---","steps":["白蘑菇切片备用，洋葱切末备用。","平底锅中放入黄油，小火融化后加入洋葱炒至透明。","加入白蘑菇翻炒至出水变软，撒入面粉搅拌均匀。","加入牛奶和清水，搅拌均匀后小火煮沸，保持搅拌防止糊底。","转小火煮约 10 分钟，汤汁浓稠。","倒入淡奶油继续加热 1 分钟，加入盐和黑胡椒调味。","熄火后可用料理机打成细腻浓汤（可选）。","---"],"tips":"- 可将部分蘑菇预留作为装饰，提前煎香再添加。  \n- 使用鸡高汤代替清水风味更佳，建议控制总液体不超过 300 毫升/份。  \n- 喜欢浓汤口感可适当增加面粉和淡奶油用量。  \n- 建议现做现吃，不建议冷藏或冷冻保存。\n\n---","kcal":426.0,"difficulty":"★"},{"id":"htc-8ad51751e8b63ae2","name":"小米粥","course":"soup","category":"汤羹","path":"dishes/soup/小米粥.md","ingredients":["小米","水（山泉水最佳）"],"amountText":"- 小米 100 克\n- 水（山泉水最佳） 2000 克\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["小米 100 克，放入碗中，用水轻淘一遍（用手搅拌一下，将水倒掉，只是去掉外面的浮灰，不可搓洗！！！）","水烧开，务必烧开！！！","水烧开沸腾时，将小米倒入锅内。（很容易被忽视的一个很重要的环节）","搅拌使得小米不会粘连锅底，继续用大火熬 6-10 分钟，注意用中间穿插搅拌几次。","改中火、文火熬 15-20 分钟，锅盖要错开一条缝，千万不能让小米油溜掉哟，中间继续搅拌几次，不要糊锅底"],"tips":"* 这是普通锅熬制（只需 30-35 分钟即可出锅）,味道最佳。高压锅和电饭锅省事，不过效果下降，水量要适当减少，一般 100 克小米+1800 克水\n* 小米只需用水去除浮灰，千万不可过分淘，会损失掉小米油的\n* 千万记住小米需要在水开的时候下锅\n* 不喜欢放碱，更喜欢原汁原味的小米香","kcal":362.0,"difficulty":"★★"},{"id":"htc-4c944fb35c21a8aa","name":"山药南瓜炖鸡汤","course":"soup","category":"汤羹","path":"dishes/soup/山药南瓜炖鸡汤.md","ingredients":["鸡肉","姜","料酒（焯水用）","板栗","山药","小南瓜","红枣","盐（出锅调味）"],"amountText":"每份（一份恰好够 2 人食用）：\n\n- 鸡肉 500 g\n- 板栗 150 g\n- 山药 200 g\n- 小南瓜 1 个（约 300 g，蒸熟后挖果肉做泥）\n- 红枣 8 颗\n- 姜 5 片\n- 料酒 10 ml\n- 盐 5 g","steps":["鸡肉切块，加姜、料酒，冷水下锅焯水，水开后煮 3 分钟捞出备用","山药去皮切滚刀块，板栗去壳备用","小南瓜洗净，上锅蒸熟后挖出果肉，压成南瓜泥备用","将焯好的鸡肉、山药、板栗、姜片放入锅中，加水没过食材，大火烧开后转小火炖 30 分钟","加入南瓜泥搅开，放入红枣，再煮 10 分钟","加盐调味，盛出即可"],"tips":"- 南瓜泥最后放，汤色金黄不浑浊\n- 山药去皮时建议戴手套，可避免手部发痒","kcal":620.0,"difficulty":"★★"},{"id":"htc-1afcd350dd6d285b","name":"排骨山药玉米汤","course":"soup","category":"汤羹","path":"dishes/soup/排骨山药玉米汤/排骨山药玉米汤.md","ingredients":["排骨（推荐精排）","山药（推荐铁棍山药）","胡萝卜","玉米（推荐甜玉米或糯玉米）","生姜","小葱","料酒","食盐","砂锅或深汤锅"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 人喝。\n\n每份：\n\n- 排骨 500g\n- 山药 1 根（大约 300g）\n- 胡萝卜 1 根（大约 150g）\n- 玉米 1 根（大约 250g）\n- 生姜（大约 20g，切片备用）\n- 小葱（大约 15g，打结或切末备用）\n- 料酒 15ml\n- 食用油 10ml\n- 饮用水 1500ml - 2000ml\n- 食盐 6g - 8g","steps":["食材预处理：\n将胡萝卜洗净去皮，切成大约 3cm 的滚刀块。\n玉米洗净，剁成大约 4cm 的圆柱状小块。\n山药去皮（建议佩戴手套，防止粘液导致皮肤过敏），切成大约 4cm 的长段，备用。","排骨焯水：\n锅中加入足量冷水，放入洗净的排骨。\n加入大约 10g 姜片、葱结和 15ml 料酒。\n大火煮沸，沸腾后等待 3 分钟，期间用勺子撇去表面浮沫。\n捞出排骨，用大约 40℃ 的温水洗净杂质，沥干备用。","翻炒排骨：\n热锅，倒入 10ml 食用油，等待 10 秒让油温升高。\n放入剩余大约 10g 姜片爆香。\n放入全部准备好的排骨，保持中火翻炒大约 1 分钟，至排骨表面微焦。","炖煮过程：\n在锅中一次性加入 1500ml - 2000ml 饮用水。\n放入全部准备好的胡萝卜、玉米和山药。\n大火烧开后转小火，盖上锅盖，慢炖 40 分钟。","调味与出锅：\n加入 6g - 8g 食盐，用勺子搅拌均匀。\n保持小火继续炖煮 2 分钟使盐分入味。\n关火，根据个人喜好撒入小葱末，盛盘。"],"tips":"- 防氧化技巧：山药去皮后若不立即下锅，应浸泡在清水中，防止接触空气氧化变黑。\n- 口感控制：若喜欢山药极度软糯，可与排骨同时下锅；若喜欢山药成块不散，可在排骨炖煮 20 分钟后再放入山药。\n- 补水须知：炖煮过程中如发现水位低于食材，务必添加热水，避免加入冷水导致肉质纤维瞬间收缩变柴。","kcal":1054.0,"difficulty":"★★"},{"id":"htc-558559ec84a0c5ab","name":"排骨苦瓜汤","course":"soup","category":"汤羹","path":"dishes/soup/排骨苦瓜汤/排骨苦瓜汤.md","ingredients":["可选工具","电压力锅（可以极大简化烹饪过程和时间）","砂锅（相比于炒锅更适合炖汤）","必须材料","排骨","苦瓜","虾皮"],"amountText":"每次制作前需要确定计划做几份。一份正好够 4 个人吃。\n每份：\n\n- 排骨  250g 到 500g\n- 苦瓜 100g 到 200g\n- 虾皮 5g 到 15g\n- 生姜 5~10g（可选，用于焯水时去腥）","steps":["排骨洗净，切到约 4cm ±2cm * 3 ± 2cm 的小块（如没有剁排骨的工具，可以求助摊主）","炒锅倒入冷水 700ml 和排骨一起加热至煮沸，关火捞出排骨","苦瓜中间切为两半，清除干净内部的种子和苦瓜瓤，切为 0.5 ± 0.3 cm 的苦瓜条，洗净","使用汤锅进行烹饪","汤锅倒入水 1100ml 和排骨，大火\n等待水沸腾后将苦瓜和虾皮下锅转小火，放等待 120~240 分钟（在 120 分钟之后可以捞出一块肉进行品尝，若肉可以较为轻松的从骨头上分离即可关火）\n出锅时加盐和白胡椒，推荐量为每 250ml 0.3 到 0.6g 盐，0.1 到 0.5g 白胡椒","使用电压力锅进行烹饪","倒入 1000ml 水和排骨，虾皮和苦瓜\n选择炖汤功能，进行烹饪（一般为加压烹饪 45 分钟）\n出锅，和汤锅一样进行加盐和胡椒"],"tips":"- 可以使用其他带有鲜味的食材代替虾皮，如瑶柱","kcal":905.0,"difficulty":"★★★★"},{"id":"htc-e511d3a4430aac99","name":"昂刺鱼豆腐汤","course":"soup","category":"汤羹","path":"dishes/soup/昂刺鱼豆腐汤/昂刺鱼豆腐汤.md","ingredients":["昂刺鱼或者沙光鱼","豆腐","香葱","姜","食用油","料酒","食用盐","胡椒粉"],"amountText":"每份：\n\n* 昂刺鱼或者沙光鱼 一条\n* 豆腐 100 g\n* 香葱 一根\n* 姜  一块\n* 胡椒粉 3-5 g\n* 食用油 15 ml\n* 食用盐 10-15 g\n* 开水 1L","steps":["鱼处理好后洗净，（特别注意肚内的血丝、不洗干净会有腥味），放入大碗中，倒入料酒、10g 姜片、5g 盐，腌制 15 分钟","豆腐切块，放入凉水浸泡 5 分钟，捞出备用","煎鱼前，先用生姜片擦一下锅防止粘锅，倒入油（油量为 15ml * 鱼的条数 ），烧热后放入鱼煎 2~3 分钟，期间需要晃动一下鱼，防止粘底，且需要翻一次身","待鱼全部煎好之后，倒入开水、5ml 料酒、姜片，小火转至大火，盖上锅盖、大火煮 10 分钟（水要稍微多一些，后面会蒸发掉一些）","见汤变白后倒入准备好的豆腐，调中火再煮 5 分钟，加入 10g 盐、3g 胡椒粉调味，最后撒上葱花出锅"],"tips":"","kcal":321.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/soup/%E6%98%82%E5%88%BA%E9%B1%BC%E8%B1%86%E8%85%90%E6%B1%A4/%E6%B2%99%E5%85%89%E9%B1%BC%E8%B1%86%E8%85%90%E6%B1%A4.jpg"},{"id":"htc-bb2673fc51ecaad3","name":"朱雀汤","course":"soup","category":"汤羹","path":"dishes/soup/朱雀汤/朱雀汤.md","ingredients":["鸡蛋","香油（芝麻油）","白糖","水"],"amountText":"按照 1 人份的份量：\n\n- 一个鸡蛋\n- 500ml 水\n- 20 克白糖（根据个人口味调整）\n- 2ml 香油","steps":["鸡蛋在碗中打散，再倒入香油。","水烧开后，在沸腾状态下快速倒入盛有鸡蛋的碗中。","放入白糖。"],"tips":"- 鸡蛋一定要打散，水一定要在沸腾冒泡状态倒入鸡蛋液中，否则汤可能会浑浊影响口感\n- 此为豫东地区做法，其他地区有不放白糖放盐的，口味不同，根据个人口味调整\n- 此汤乃去火神器！","kcal":168.0,"difficulty":"★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/soup/%E6%9C%B1%E9%9B%80%E6%B1%A4/%E6%9C%B1%E9%9B%80%E6%B1%A4.jpg"},{"id":"htc-38f5fbfaae4052a8","name":"玉米排骨汤","course":"soup","category":"汤羹","path":"dishes/soup/玉米排骨汤/玉米排骨汤.md","ingredients":["排骨","玉米","胡箩卜","生姜","大葱","食用油","醋","料酒","黑胡椒粉","食用盐","砂锅（没有的话，用铁锅也行）"],"amountText":"每份：\n\n* 排骨 500-800g\n* 玉米一根（喜欢吃玉米的可以多一根）\n* 胡萝卜一根（喜欢吃胡箩卜的可以多一根）\n* 大葱小半根\n* 香葱一根\n* 食用油 10 ml\n* 黑胡椒粉 4g\n* 料酒 10ml\n* 醋 10ml\n* 食用盐 10-15g（根据最后汤剩余的量而定）\n* 开水 1000 ml","steps":["大葱切成 3-4cm 的大段，用刀背拍一下","玉米剁成小块","胡箩卜切成滚刀块","生姜去皮切大片","新鲜的排骨砍成小块","排骨凉水下锅，放入大葱、生姜、料酒开始焯水，大火烧开，撇去浮沫，捞出排骨，沥干水分","热锅凉油，切大片的生姜和排骨一起下锅煸炒，待排骨表面微微焦黄，放入醋（可加速肉质软烂），继续煸炒一分钟","冲入开水，一次给足，之后就不要再加了，大火烧开","先下入玉米，放入胡椒粉，盖盖小火炖二十分钟，然后放入胡萝卜，盖盖继续小火炖四十分钟","调味很简单，出锅前三分钟，除了盐什么都不用放，最后撒上一把小葱花即可"],"tips":"这道菜制作起来并不难，而且食材简单，对新手友好，适合降温的时候来上一大碗。","kcal":1724.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/soup/%E7%8E%89%E7%B1%B3%E6%8E%92%E9%AA%A8%E6%B1%A4/%E7%8E%89%E7%B1%B3%E6%8E%92%E9%AA%A8%E6%B1%A4.jpeg"},{"id":"htc-0840396cb2725389","name":"生汆丸子汤","course":"soup","category":"汤羹","path":"dishes/soup/生汆丸子汤.md","ingredients":["前腿肉","盐","胡椒粉","葱姜花椒水","一个鸡蛋的鸡蛋清","土豆淀粉","熟豆油","木耳","黄花","小香葱","泡好的粉丝（放碗底）","盐","鸡粉","胡椒粉","香油","香菜"],"amountText":"每份：\n\n* 盐量 = 猪肉斤数 * 6 克\n* 胡椒粉量 = 猪肉斤数 * 2 克\n* 土豆淀粉 = 多少人的用量 * 40 克，本教程以一人用量算","steps":["肉改刀切开，肥瘦三七分","上刀剁一剁，用刀背砸一砸，把肉筋打开打松疏","剁一剁，砸一砸，剁成肉末，要想好吃得自己剁，机器打的太黏糊了","每斤肉，6 克盐，1 克胡椒粉","上手抓匀","葱姜花椒水分次加，边加边搅，用手揉匀，让肉吸饱水。每斤肉末 80 克葱姜花椒水","放入鸡蛋清，继续顺着一个方向搅","加入 40 克土豆淀粉，搅匀","加入熟豆油，这是为了保持其嫩滑弹的状态","起锅烧水，烧开，改小火，似开非开的样子","上手，挤丸子，","全部漂起来，用小火煮 1 分钟","粉丝放碗底","加木耳，黄花，小香葱并用盐、胡椒粉、鸡粉打底调味","连汤带丸子冲如碗中","淋 3-5 滴香油","加一小颗香菜"],"tips":"参考来自：生汆丸子汤，吃的就是一个鲜、嫩、弹，学会打丸子的这些技巧，这碗汤才地道\n\n* 辣椒油可以根据口味放","kcal":857.0,"difficulty":"★★★★"},{"id":"htc-28a9b2f06a8d98ee","name":"番茄牛肉蛋花汤","course":"soup","category":"汤羹","path":"dishes/soup/番茄牛肉蛋花汤.md","ingredients":["牛肉","番茄","鸡蛋","葱、姜、蒜","盐","胡椒粉"],"amountText":"- 牛肉用量为 150 g/人\n- 番茄用量为 1 个/人\n- 鸡蛋用量为 1 个/人\n- 盐用量为 2 g/人\n- 胡椒粉用量为 0.5 g/人\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["牛肉切成薄片","番茄切成小块","葱切成葱花","姜切成姜片","蒜剁成蒜泥","牛肉放入碗中","加盐、胡椒粉腌制 15-20 分钟","加水煮开","加入姜片和牛肉片，煮至牛肉变色","加入番茄块，煮至番茄变软","打散鸡蛋液，缓慢地倒入锅中，用筷子搅拌形成蛋花","加入盐和胡椒粉调味","最后加入葱花，即可出锅"],"tips":"- 可以根据口味加入一定的醋或糖来调整口感\n- 如果喜欢辣味，可以加入一定的辣椒或辣椒酱来调味","kcal":262.0,"difficulty":"★★★"},{"id":"htc-a1461f5020660d01","name":"白萝卜丝清汤","course":"soup","category":"汤羹","path":"dishes/soup/白萝卜丝清汤.md","ingredients":["白萝卜","食盐","白胡椒粉","味精","猪油（或芝麻香油）","擦丝器"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 白萝卜 200g\n- 饮用水 800ml\n- 食盐 3g\n- 白胡椒粉 2g\n- 味精 3g\n- 猪油 3g（或芝麻香油 3g）","steps":["白萝卜去皮，用擦丝器擦成细丝，备用","锅内加入 800ml 饮用水，同时放入白萝卜丝","加入食盐 3g、白胡椒粉 2g、味精 3g，用勺子搅拌均匀","开大火将水烧至沸腾","沸腾后将火调至中小火，继续煮 5 分钟至白萝卜丝变软呈半透明状","关火前加入猪油 3g（或芝麻香油 3g），搅拌均匀后关火出锅"],"tips":"- 白萝卜冷水下锅能够更好地煮出萝卜自带的甘甜味，同时挥发掉生萝卜的辛辣气味。\n- 如果喜欢更软烂的口感，可以在第 5 步延长烹煮时间至 8 分钟。\n- 如果喜欢葱香，出锅后可撒入小葱碎 5g。","kcal":65.0,"difficulty":"★"},{"id":"htc-648523905ae1f658","name":"皮蛋瘦肉粥","course":"soup","category":"汤羹","path":"dishes/soup/皮蛋瘦肉粥.md","ingredients":["饮用水","皮蛋（松花蛋）","瘦肉","大米","小葱","香菜","生菜","生姜","酱油","蚝油","盐","胡椒粉","食用油","电饭锅","小碗若干"],"amountText":"计量和处理食材时有条件带上一次性手套，生蔬食材建议提前洗净放置一旁\n\n* 饮用水 1 升\n* 皮蛋 2 颗\n* 瘦肉 100g\n* 大米 150ml\n* 小葱 1 棵\n* 香菜 1 棵\n* 生菜 4 叶\n* 生姜 1 拇指块\n* 酱油 5 ml\n* 蚝油 5 ml\n* 盐 2g\n* 胡椒粉 1g\n* 食用油 10ml","steps":["大米 - 洗净 - 放入电饭锅内胆 - 加入 1 升 饮用水","瘦肉 - 洗净 - 简易晾去水分 - 加入 10ml 食用油 - 揉搓均匀 - 放入电饭锅内胆","皮蛋 - 去壳 - 洗净 - 对半切开 - 分离蛋白蛋黄 - 蛋白简单切碎块 - 蛋黄揉碎 - 放入电饭锅内胆","生姜 - 洗净 - 削皮 - 去除枯黄枯黑无法食用部分 - 切丝 - 放入电饭锅内胆","小葱 - 洗净 - 去除根部 - 去除枯黄枯黑无法食用部分 - 切碎 - 放入小碗备用","香菜 - 洗净 - 去除根部 - 去除枯黄枯黑无法食用部分 - 切碎 - 放入小碗备用","生菜 - 洗净 - 去除根部 - 去除枯黄枯黑无法食用部分 - 切碎 - 放入小碗备用","酱油 + 蚝油 + 盐 + 胡椒粉 - 搅拌均匀 - 放入小碗备用","主料 - 使用电饭锅煮粥模式煮熟","配料 - 待主料煮熟后，生菜单独过一次热水，并与其余配料一同开盖加入主料中搅拌均匀","酱料 - 待主料煮熟后，与其余配料一同开盖加入主料中搅拌均匀"],"tips":"* 作为早餐时可提前一夜准备好主料，保温模式到第二天早餐，再添加配料和酱料","kcal":776.0,"difficulty":"★★★"},{"id":"htc-196eab378a75e74f","name":"米粥","course":"soup","category":"汤羹","path":"dishes/soup/米粥.md","ingredients":["米","水","植物油（可选）"],"amountText":"* 一般一个人可以食用 60ml-110ml 的米。\n* 水的体积是米饭的体积的 9-12 倍。\n* 一碗容量是 500ml。\n* 中断大火加热的最晚时间 T1：1.5  分钟/500ml * 水体积\n* 米粥能够食用的最早时间 Tr：10  分钟/500ml * 水体积\n* 油的质量 Mo：生米体积 / 10\n* 冷藏时间 Tc = 生米体积 /10 ml/分钟。\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["（可选）将 Mo ml 的油与洗净的米混合，*尽量确保完全混合，即每粒米上至少都沾上少量油*","（可选）将 米-油混合物品冷藏保存，冷藏时间 Tc。","将米和水加入锅中。","开大火，加热到 T1。","在 T1 之前将火关小。如果忘记此步骤，水可能会漫出而熄灭火焰。非常危险！","加热到 Tr。在 Tr 时关闭火源。"],"tips":"","kcal":308.0,"difficulty":"★★"},{"id":"htc-b435c11c8067498b","name":"紫菜蛋花汤","course":"soup","category":"汤羹","path":"dishes/soup/紫菜蛋花汤.md","ingredients":["鸡蛋","紫菜","葱花","水","盐","油","虾仁（个人口味，可加可不加）"],"amountText":"按照 1 人份的份量：\n\n* 10g 的干紫菜（喜欢紫菜的可以多放些）\n* 两个鸡蛋\n* 盐 2 克","steps":["干紫菜用清水泡 15 分钟，捞起沥干水份备用。","热锅，倒入 1.5 升清水、5ml 油、2g 盐。待水开后放入紫菜。","紫菜烧开后 3 分钟，将打好的蛋液徐徐倒入锅内，30 秒既可起锅。","撒上葱花，转小火 20 秒。","关火，出锅前放入几滴香油，也有的会放入一点虾皮，味道也不错。"],"tips":"* 水开后，将火关小，将打好的蛋液围绕中间沸腾的水倒入。为了使蛋花比较嫩，锅盖盖上熄灭火等半分钟后再打开.\n* 如果喜欢浓稠口感，可加入 2g 淀粉.","kcal":217.0,"difficulty":"★★"},{"id":"htc-419a5e174596d2a4","name":"罗宋汤","course":"soup","category":"汤羹","path":"dishes/soup/罗宋汤.md","ingredients":["蔬菜高汤（欧芹、胡萝卜、洋葱三件套）","牛肉高汤（可用〇汤宝代替）","牛肉（可选牛腩肉或牛尾肉）","番茄（番茄膏、番茄罐头）"],"amountText":"每份：\n\n- 牛肉高汤 500 mL\n- 牛肉 250 g （可选用牛腩肉或牛尾肉）\n- 番茄罐头 2 罐 （可用番茄替代、但风味欠佳）\n- 番茄膏 5 g （增加番茄风味）\n- 马铃薯 400 g\n- 洋葱 100 g\n- 胡萝卜 100 g\n- 欧芹 100 g\n- 包菜 200 g\n- 红肠 100 - 200 g\n- 橄榄油 5 mL （橄榄油用于蔬菜的烹制，可以用植物油代替）\n- 植物油 5 mL （植物油用于牛肉的烹制，不能用橄榄油代替）\n- 盐 18 g\n- 黑胡椒 3 g","steps":["洋葱、胡萝卜、欧芹切 1cm 见方小丁","红肠、马铃薯切 2cm 块","包菜去梗后，手撕至 2cm 片","牛肉撒盐 3 g 、黑胡椒 3 g 腌制 5 分钟","平底锅烧热，加入植物油","煎制牛肉，直至表面焦黄色（可以带生，千万别糊了），取出备用。","汤锅烧热，加入橄榄油、洋葱丁、胡萝卜丁、欧芹丁","炒至洋葱透明，加入番茄膏、番茄罐头","加入牛肉、马铃薯丁，翻炒均匀","加水没过食材，中火烹制 1 小时","开锅加入包菜丁、红肠丁，搅拌均匀","中火烹制半小时","开盖加入剩余 15 g 盐，混合均匀后盛盘"],"tips":"- 番茄尽量不用新鲜番茄代替，番茄罐头+番茄膏的组合风味更足\n- 除了胡萝卜、洋葱、欧芹、牛肉是必备食材外，其余可自由搭配","kcal":2006.0,"difficulty":"★★★★"},{"id":"htc-949bd05cd61f985d","name":"羊肉汤","course":"soup","category":"汤羹","path":"dishes/soup/羊肉汤/羊肉汤.md","ingredients":["羊肉或羊杂","食用油","料酒","大葱","白胡椒粉","食用盐","孜然粉（可选）","香菜（可选）"],"amountText":"每份：\n\n- 羊肉 300g\n- 食用油 10ml\n- 料酒 20ml\n- 大葱 50g\n- 开水 1000ml\n- 白胡椒粉 1g\n- 食用盐 5g\n- 孜然粉 1g\n- 香菜 20g","steps":["羊肉切成长 5cm 宽 0.5cm 的块","大葱切成小段","羊肉放入锅中，加入 1000ml 常温水，加入料酒、大葱","煮沸 2 分钟后，捞出羊肉，使用常温水洗净，沥干水分","热锅加入食用油，加入羊肉，翻炒 2 分钟至羊肉表面微黄","加入开水，开到大火档位","5 分钟后，加入白胡椒粉、盐，继续煮沸 5 分钟","出锅之后，加入香菜、孜然粉，搅拌均匀"],"tips":"- 加入开水时，注意要开大火，使油脂与汤汁更好的融合","kcal":599.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/soup/%E7%BE%8A%E8%82%89%E6%B1%A4/%E7%BE%8A%E8%82%89%E6%B1%A4.jpg"},{"id":"htc-46c174a49499dd04","name":"腊八粥","course":"soup","category":"汤羹","path":"dishes/soup/腊八粥.md","ingredients":["饮用水","大米","糯米","花生","红豆","红枣","粥锅（普通锅容易糊底，有条件可选择高压锅）","中号玻璃碗（或其他中号不锈钢容器）","小碗若干","由于腊八粥的配方多样，下面的食材原料可以根据自己的口味偏好自行选择。","薏米","黑米","小米","莲子","绿豆","黄豆","豌豆","红腰豆","桂圆（去种龙眼干）","栗子","去壳核桃","葡萄干","冰糖（或白糖，调味用）"],"amountText":"对于一人份（三小碗）的情况，一份的分量是：\n\n- 饮用水 1 L\n- 大米 50 g\n- 糯米 50 g\n- 薏米 50 g\n- 黑米 50 g\n- 小米 50 g\n- 莲子 25 g\n- 绿豆 25 g\n- 红豆 25 g\n- 花生 25 g\n- 黄豆 25 g\n- 豌豆 25 g\n- 红枣 25 g\n- 桂圆 25 g\n- 栗子 25 g\n- 去壳核桃 25 g\n- 葡萄干 25 g\n- 红腰豆 25 g\n- 冰糖 10~25 g\n\n以上原料分量可以按照自己的口味偏好适当调整，对于米类，不建议超过 150 g ，对于其他豆类，不建议超过 50 g 。","steps":["提前洗净好绿豆、红豆、花生、黄豆、豌豆、红腰豆，并用干净的玻璃碗盛放好，注入 3/4 玻璃碗大小的饮用水，浸泡一夜（或最少 8 小时）。","提前洗净好大米、糯米、薏米、黑米、小米、莲子，并用干净的玻璃碗盛放好，注入 3/4 玻璃碗大小的饮用水，浸泡 3 小时。","将步骤 1 中准备好的盛有绿豆、红豆、花生、黄豆、豌豆、红腰豆的玻璃碗中的水分分离倒出，其余原料倒入粥锅中，加入 1 升饮用水（或漫过食材 1 拇指块），大火煮沸，煮沸后合上锅盖，小火煮 30 分钟。","将步骤 2 中准备好的盛有大米、糯米、薏米、黑米、小米、莲子的玻璃碗中的水分分离倒出，其余原料继续倒入粥锅中，合上锅盖，小火煮 60 分钟。","洗净好红枣、桂圆、栗子、核桃、葡萄干（其中红枣切成小片）、冰糖，倒入锅中，合上锅盖，小火煮 60 分钟。","确认煮出的粥粘稠后即可关火、盛盘、食用。"],"tips":"- 往粥锅加入食材时，应当进行搅拌，使食材原料均匀分布在各处，并注意观察水位线，如发现水位线低于米线及食材应立即补水。\n- 注意控制火候，不要过大，定时搅拌。如果使用普通锅，建议烧开水后再下原料，搅拌到再次烧开改小火，避免锅底烧糊。如果有条件，建议改用高压锅或粥锅。\n- 参考资料：全网最正宗腊八粥做法，香甜软糯一次成功！\\_哔哩哔哩\\_bilibili 、 腊八粥（在腊八节用多种食材熬制的粥）_百度百科","kcal":2042.0,"difficulty":"★★★★"},{"id":"htc-12b1c244a100ef85","name":"菌菇炖乳鸽","course":"soup","category":"汤羹","path":"dishes/soup/菌菇炖乳鸽/菌菇炖乳鸽.md","ingredients":["乳鸽","菌菇","玉米","姜","料酒","食用盐","瓦罐或者高压锅"],"amountText":"2 人份：\n\n* 乳鸽 300 g\n* 菌菇 100 g\n* 玉米 200 g\n* 姜  30 g\n* 料酒 15 ml\n* 食用盐 10 g","steps":["冷水洗干净热心摊主处理好的乳鸽","冷水锅中放入洗干净的乳鸽，加入 15ml 料酒与姜，水煮开即可捞出乳鸽，要不然会丢失营养","把乳鸽放到高压缩或者瓦罐中、倒入的水要没过乳鸽，放入生姜 20 g，玉米 200 g、菌菇 100 g","注意：高压锅 30 分钟，瓦罐需在水烧开后转小火慢炖 40-60 分钟","时间到了，盛到碗中，加入 3~5g 盐 即可"],"tips":"","kcal":324.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/soup/%E8%8F%8C%E8%8F%87%E7%82%96%E4%B9%B3%E9%B8%BD/%E8%8F%8C%E8%8F%87%E7%82%96%E4%B9%B3%E9%B8%BD.jpg"},{"id":"htc-414f79bd9c044d7a","name":"西红柿鸡蛋汤","course":"soup","category":"汤羹","path":"dishes/soup/西红柿鸡蛋汤.md","ingredients":["西红柿","鸡蛋","香油","味素","盐","葱、姜、蒜"],"amountText":"- 西红柿 1 个\n- 鸡蛋 1-2 个（依照自己的口味而定，喜欢吃鸡蛋就放 2 个，一般就放 1 个）\n- 香油 2 滴\n- 味素 5 克（可选）\n- 盐 15 克\n- 葱、姜、蒜共 15 克","steps":["将西红柿洗净，切块。","葱姜蒜切碎。","鸡蛋打到碗中，用筷子（或打蛋器）搅拌均匀。","热锅，并放入 15 毫升的油，待能从油中看到冒出一丝烟时，放入葱姜蒜翻炒 30 秒。","放入西红柿翻炒 1 分钟。","倒入水，水的高度大约为锅内菜品高度的 1.2 倍，并放入盐。","待开锅后，将鸡蛋液放入，并用筷子将鸡蛋打散，放入味素和香油。","等待 30 秒，关火出锅。"],"tips":"味素可加可不加。","kcal":258.0,"difficulty":"★★"},{"id":"htc-238c08c29ddb1c4a","name":"金针菇汤","course":"soup","category":"汤羹","path":"dishes/soup/金针菇汤.md","ingredients":["金针菇","鸡蛋（如需要）"],"amountText":"每份：\n\n- 金针菇 400-500 克 （市场里面售卖的一袋即可）\n- 食盐 15 克\n- 味精 5 克","steps":["金针菇徒手掰散，越散越好不然容易藏牙，洗净备用。","用菜刀或者水果刀将上述金针菇段段切，可依据个人喜好，但长度不宜超过 5 cm。","将金针菇放入锅中，加水没过约食材总高度 1.1 倍，沸腾后等待 3 分钟。","加入味精和食盐并搅拌。","继续加热约 30 秒，关火装盘。"],"tips":"- 如果喜欢在汤里加入鸡蛋，可在步骤 3 中水沸腾之后将打散的鸡蛋液倒入锅中。\n- 出锅后可加入 3-4 滴香油（或者麻油）增香。","kcal":149.0,"difficulty":"★★"},{"id":"htc-38acd3af9efb50f4","name":"银耳莲子粥","course":"soup","category":"汤羹","path":"dishes/soup/银耳莲子粥/银耳莲子粥.md","ingredients":["银耳","去心莲子","红枣","枸杞（可选）","冰糖"],"amountText":"按照 1 人的份量：\n\n- 银耳 60g\n- 去心莲子 20g\n- 红枣 6g\n- 枸杞 5-6g\n- 冰糖 10-20g","steps":["把银耳、莲子用清水浸泡 2 个小时，红枣浸泡 10 - 20 分钟，枸杞洗净，备用","在锅中倒入 600ml 水，烧开后依次放入银耳、莲子、红枣","等待水再次烧开后，盖上锅盖，转至中火继续熬","熬到大约 1 小时后，放入 5g - 10g 冰糖和 5g - 6g 枸杞，转至小火熬","小火继续熬 30 分钟，此时银耳开始呈现粘稠状态","再次放入 5g - 10g 冰糖，用勺子搅拌 5 - 10 分钟","关火，用勺子盛出"],"tips":"- 当银耳呈现粘稠状态时，需要用勺子及时搅拌，防止银耳糊在锅底","kcal":282.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/soup/%E9%93%B6%E8%80%B3%E8%8E%B2%E5%AD%90%E7%B2%A5/%E9%93%B6%E8%80%B3%E8%8E%B2%E5%AD%90%E7%B2%A5.png"},{"id":"htc-814045db735286f0","name":"陈皮排骨汤","course":"soup","category":"汤羹","path":"dishes/soup/陈皮排骨汤/陈皮排骨汤.md","ingredients":["排骨","陈皮","西洋参","石斛","玉竹","麦冬","煲汤盅","盐"],"amountText":"每份：\n\n* 排骨，用猪骨也替代也可，4-5 块\n* 陈皮（一般选用 8-20 年制），一般 1 块陈皮是 3 瓣，取 1 瓣即可\n* 西洋参（又名花旗参），9 片\n* 石斛， 6 颗\n* 玉竹， 5 片\n* 麦冬， 7 个\n* 煲汤盅，按 1 人份\n* 食盐 ，5g","steps":["排骨用热水过一边，去血水","陈皮、麦冬、玉竹、石斛和西洋参，冲洗干净即可","煲汤盅洗干净","打开煲汤盅，先放入排骨在底部，然后依次放入陈皮、麦冬、玉竹、石斛和西洋参","加入热水进煲汤盅，水不宜太满","煲汤容器加入水，炖煮 1.5 小时即可","加入食盐，趁热饮用"],"tips":"煲汤盅很烫，拿的时候小心别烫到或者手滑摔破\n广东老火靓汤，讲究用料和火候，只要备好料和炖够一定时辰，就算大功告成！","kcal":365.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/soup/%E9%99%88%E7%9A%AE%E6%8E%92%E9%AA%A8%E6%B1%A4/%E9%99%88%E7%9A%AE%E6%8E%92%E9%AA%A8%E6%B1%A4.jpg"},{"id":"htc-502a2a1b61c01bed","name":"黄瓜皮蛋汤","course":"soup","category":"汤羹","path":"dishes/soup/黄瓜皮蛋汤.md","ingredients":["黄瓜","皮蛋","大蒜","小葱","食用油（推荐猪油）","盐","鸡精（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 黄瓜 1 根\n- 皮蛋 2 个\n- 大蒜 2 瓣\n- 小葱\n- 食用油 10-15 g\n- 盐 2-3 g\n- 鸡精 0.5-1 g\n- 水 400-500 ml","steps":["黄瓜洗净，切成 0.5-1.2 mm 厚的薄片","葱洗净切成末，蒜用刀拍几下去皮，对半切一下","皮蛋剥去壳，然后每个切成 6-8 份。锅里倒入油，放入切好的皮蛋和大蒜","小火炒至皮蛋和大蒜表面有些焦黄，加入水，转大火烧开","放入黄瓜片。水再次沸腾以后立马关火，放入盐、鸡精调味即可出锅","装入碗中，再撒上葱花即可"],"tips":"- 黄瓜可以根据喜好决定是否去皮\n- 黄瓜薄片可以用刮皮刀刮\n- 皮蛋切块时抹点香油不容易粘刀\n- 参考资料：【黄瓜皮蛋汤的做法步骤图，黄瓜皮蛋汤怎么做好吃】是春天呐__下厨房","kcal":311.0,"difficulty":"★★"},{"id":"htc-ceb4b4a04f909eb2","name":"中式馅饼","course":"staple","category":"主食","path":"dishes/staple/中式馅饼/中式馅饼.md","ingredients":["面粉（非自发粉）","肉沫","油","盐","糖","生粉","酱油","风味调料（如鸡粉、孜然、椒盐，可选）","蒜头","大葱","鸡蛋（可选）","胡萝卜（可选）","平底锅","炒锅（可以使用同一个平底锅替代）"],"amountText":"每一份含：\n\n* 面粉 200g\n* 肉沫 50g\n* 油 30ml\n* 盐 3g\n* 糖 5g\n* 生粉 10g\n* 酱油 5g\n* 风味调料 3g\n* 蒜头 2 瓣\n* 大葱 1/4 根（靠叶部分）\n* 鸡蛋 （可选，1 个）\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["取肉沫（解冻），加入 1/2 所有上述调料（油、盐、糖、酱油、风味调料）和全部的生粉，搅拌均匀，腌制 30 分钟。","将面粉加入碗中，加入鸡蛋，加入剩下 1/2 所有上述调料，加入相当于面粉 1/2 的水（使得面粉相对粘稠但可以流动），搅拌均匀。","蒜头切为蒜末。","大葱切段。","胡萝卜切末（作为馅料用，所以要求尽量细碎，可用乱刀）","热锅冷油，宽油起锅。","待油烧热后，放入蒜末爆香。","加入腌制的肉沫，翻炒，直至断生。","将胡萝卜末加入肉沫中一同翻炒，直至油被染为金黄色（这是为了萃取胡萝卜的风味）。","关火。冷却 2 分钟。","将炒好的肉沫倒入生面糊中，搅匀。","重新开火，平底锅铺底油。","调至小火，将面糊倒入锅中均匀铺满。保证厚度不要过高。可以端起锅，让面糊流过锅底来完成这一操作。","在饼的表面尚为液态时，撒上大葱段。","保持小火，直到底面凝固。","将饼翻面，继续小火煎烤，直至另一侧凝固。","之后，每一面再额外煎 20 秒。","关火出锅。"],"tips":"- 将肉沫和胡萝卜末加入面糊后，应该尽量搅匀，保证味道扩散到饼内各处。\n- 肉沫和胡萝卜末即馅料可以使用各类熟馅料替代。","kcal":1265.0,"difficulty":"★★★★"},{"id":"htc-83c2759e7cb25a73","name":"凉粉","course":"staple","category":"主食","path":"dishes/staple/凉粉/凉粉.md","ingredients":["豌豆淀粉","大蒜","小米辣","辣椒粉","酱油","醋","白糖","鸡精","盐","花生碎","香菜"],"amountText":"下述材料为一人份，每次制作前需要确定计划做几份。一份正好够一个人吃。\n\n- 豌豆淀粉  100g\n- 大蒜   3 瓣\n- 小米辣  3 颗\n- 辣椒粉  10g\n- 酱油   10ml\n- 醋   10ml\n- 白糖  3ml\n- 鸡精  3g\n- 盐  3g\n- 花生碎  5g\n- 香菜  5g","steps":["准备食材。","把豌豆淀粉和水各 100 克混合搅拌。","往锅中倒入 600g 水，大火煮开后转为小火。","倒入淀粉水，边倒边不断的搅拌，搅拌到浓稠且色泽均匀。","找一个容器，在容器中刷一层薄薄的食用油。","将煮好的淀粉倒入容器中冷藏 2-4 小时。","冷藏后取出，脱模，切条。","大蒜和小米辣剁成沫，放上 10g 辣椒粉，5g 花生碎，热油搅拌均匀。","再加入 10ml 酱油，10ml 醋，5g 白糖，3g 鸡精，3g 盐搅拌均匀。","将调味料倒在凉粉上，然后撒上香菜即可。"],"tips":"- 参考: 制作凉粉的详细步骤","kcal":539.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E5%87%89%E7%B2%89/lf1.jpg"},{"id":"htc-1bda94c2a4792404","name":"利提巧卡","course":"staple","category":"主食","path":"dishes/staple/利提巧卡.md","ingredients":["全麦面粉(Atta)","烤鹰嘴豆粉(Sattu)— 可用炒熟的鹰嘴豆磨粉替代","茄子","番茄","土豆","洋葱","大蒜","生姜","青辣椒","柠檬","香菜","芥末油(Mustard Oil)— 可用其他食用油替代","孜然籽","印度黑盐(Kala Namak)— 可用普通盐替代","红辣椒粉","芝麻","酥油(Ghee)","盐","烤箱或明火"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人食用。\n\n每份：\n\n**利提（面球）部分：**\n\n- 全麦面粉 200g\n- 烤鹰嘴豆粉 120g\n- 洋葱 1 个（约 80g），切极细碎\n- 青辣椒 2 根，切极细碎\n- 生姜 5g，磨碎\n- 芥末油 15ml\n- 柠檬汁 10ml\n- 香菜叶 10g，切碎\n- 孜然籽 3g\n- 芝麻 5g\n- 红辣椒粉 3g\n- 印度黑盐 3g\n- 盐 3g\n- 温水 约 100ml（用于和面）\n- 酥油 30g（烤好后涂抹用）\n\n**巧卡（蔬菜泥）部分：**\n\n- 茄子 1 个（约 250g）\n- 番茄 2 个（约 180g）\n- 土豆 2 个（约 240g）\n- 大蒜 4 瓣（约 12g）\n- 青辣椒 1 根\n- 芥末油 15ml\n- 盐 4g\n- 香菜叶 10g","steps":["在碗中混合烤鹰嘴豆粉 120g、切碎的洋葱、青辣椒、生姜","加入孜然籽 3g、芝麻 5g、红辣椒粉 3g、印度黑盐 3g、盐 3g","加入芥末油 15ml、柠檬汁 10ml、切碎的香菜叶","充分混合均匀，馅料应呈松散但可捏合的状态，备用","将全麦面粉 200g 放入大碗中","逐渐加入温水，边加边揉，揉成*光滑柔软*的面团","面团静置 15 分钟","将面团分成 8 个等大的小剂子","每个剂子用手压成一个直径约 8cm 的圆形面片（中间稍厚）","在面片中央放入约 15g 馅料","将面片四周收拢包住馅料，封口处捏紧，搓成圆球","烤箱预热至 200°C","将利提放在烤盘上，烤 25-30 分钟，期间翻面一次，直至*表面金棕色且有裂纹*","如果使用明火：将利提直接放在炭火或煤气灶小火上烤，不断翻转，直至*均匀焦黄*","烤好后趁热将每个利提表面涂上酥油，使其*浸润吸收*","将茄子、番茄、土豆放在明火上直接烤，或放入 200°C 烤箱烤 20-25 分钟，直至*外皮焦黑、内部完全软烂*","烤好后去皮，将茄子、番茄、土豆分别用叉子或手捣碎","将捣碎的蔬菜混合在一起","加入切碎的大蒜、青辣椒、盐 4g、芥末油 15ml","充分搅拌混合均匀","撒上香菜叶装饰","将利提摆盘，旁边放上巧卡蔬菜泥","趁热食用，用手掰开利提蘸巧卡"],"tips":"- 烤鹰嘴豆粉(Sattu)是比哈尔邦的特色食材，营养价值极高，富含蛋白质和纤维。在中国可能较难购买，可以自制：将鹰嘴豆(Chana)干炒至深棕色后磨成粉。\n- 传统的利提用牛粪饼火(Cow dung cake fire)烤制，赋予独特的烟熏风味。家用烤箱或明火可以替代。\n- 芥末油是这道菜的灵魂，不建议替换。如果买不到芥末油，可以使用菜籽油作为次选。\n- 利提巧卡是印度最古老的食物之一，据传已有数千年历史，是古代士兵的行军食粮。","kcal":1019.0,"difficulty":"★★★★★"},{"id":"htc-c5aa148342a3c9c0","name":"印度烤饼","course":"staple","category":"主食","path":"dishes/staple/印度烤饼.md","ingredients":["中筋面粉（或高筋面粉）","酸奶","酵母","糖","盐","酥油(Ghee)或黄油","温水","黑芝麻或白芝麻（可选）","香菜叶（可选）","大蒜（蒜蓉烤饼版本，可选）","平底锅（不粘锅或铸铁锅）","擀面杖"],"amountText":"每次制作前需要确定计划做几份。一份可做 6 张烤饼，够 2-3 个人食用。\n\n每份：\n\n- 中筋面粉 300g\n- 酸奶 60ml\n- 干酵母 3g\n- 糖 10g\n- 盐 5g\n- 食用油 15ml（和面用）\n- 温水 100ml（约 40°C）\n- 酥油或黄油 30g（涂抹用）\n- 黑芝麻 5g（可选）\n- 香菜叶 10g（可选）\n- 大蒜 3 瓣（约 9g），切碎（蒜蓉版本可选）","steps":["将干酵母 3g 和糖 10g 溶解在 100ml 温水中（水温约 40°C，不可过烫）","静置 5 分钟，直至*表面冒出细泡沫*（说明酵母已激活）","在大碗中放入中筋面粉 300g 和盐 5g，混合均匀","倒入酵母水、酸奶 60ml 和食用油 15ml","用手揉成*光滑柔软*的面团（面团应比普通面团稍软，微微粘手是正常的）","揉面 8-10 分钟","在面团表面涂 3ml 油防止干裂","用湿布或保鲜膜盖住碗口","放置在温暖处发酵 至少 1 小时，直至*面团膨胀至约两倍大*","将发酵好的面团取出，轻揉排气","分成 6 个等大的小剂子（每个约 80g）","取一个剂子，手上沾 3ml 面粉或油","用擀面杖擀成长椭圆形或泪滴形面饼，厚度约 4-5mm","如果制作蒜蓉烤饼：在面饼表面撒上切碎的大蒜和香菜叶，轻轻擀压使其嵌入面饼","可在面饼表面撒上芝麻","方法一：平底锅（推荐）","将平底锅（铸铁锅最佳）大火加热至*非常烫*（滴水立即蒸发的程度）","在面饼一面刷一层薄薄的水","将刷水一面朝下放入锅中","烤 1-2 分钟，直至*底面出现金棕色斑点且面饼开始鼓泡*","翻面，继续烤 1-2 分钟","如果有煤气灶：翻面后可用夹子夹起面饼，将其直接放在明火上烤 数秒钟，面饼会迅速鼓起","取出后立即在表面涂上酥油或黄油","方法二：烤箱","烤箱预热至最高温度（通常 250°C）","将面饼放在烤盘上","烤 3-5 分钟，直至*表面金黄且鼓起*","取出后涂上酥油或黄油","趁热食用","适合搭配任何印度咖喱，如黄油鸡、红芸豆咖喱等"],"tips":"- 面团的柔软度是关键，太硬的面团烤出的饼会干硬。面团应该是湿润且略微粘手的状态。\n- 铸铁锅比不粘锅效果更好，能产生更高的温度和更好的焦斑。\n- 烤好后必须立刻涂酥油或黄油，这是印度烤饼香气和口感的关键。\n- 除了原味 Naan，常见的变体还有：蒜蓉烤饼(Garlic Naan)、芝士烤饼(Cheese Naan)、黄油烤饼(Butter Naan)。\n- Naan 在印度有数百年的历史，最早的记载出现在 1300 年，被认为源自波斯文化。","kcal":559.0,"difficulty":"★★★"},{"id":"htc-2a46b4b88f72e03b","name":"印度焖饭","course":"staple","category":"主食","path":"dishes/staple/印度焖饭.md","ingredients":["巴斯马蒂长粒香米(Basmati Rice)","鸡腿肉（去骨，可用羊肉替代）","酸奶","洋葱","番茄","生姜","大蒜","青辣椒","香菜","薄荷叶","藏红花(Saffron)— 可用食用黄色素替代","牛奶","酥油(Ghee)","食用油","姜黄粉","红辣椒粉","印度综合香料粉(Garam Masala)","全香料：月桂叶、肉桂棒、小豆蔻、丁香、八角","盐","厚底锅（带盖，密封用）","面团（封锅口用）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 3-4 个人食用。\n\n每份：\n\n**腌肉部分：**\n\n- 鸡腿肉 500g（去骨，切大块）\n- 酸奶 100ml\n- 生姜 15g，磨碎\n- 大蒜 6 瓣（约 18g），磨碎\n- 红辣椒粉 5g\n- 姜黄粉 3g\n- 印度综合香料粉 5g\n- 盐 5g\n- 柠檬汁 15ml\n\n**米饭部分：**\n\n- 巴斯马蒂香米 300g（提前浸泡 30 分钟）\n- 水 2000ml（煮米用）\n- 月桂叶 2 片\n- 小豆蔻 3 颗\n- 丁香 4 颗\n- 肉桂棒 1 根（约 5cm）\n- 八角 1 颗\n- 盐 10g\n\n**组装部分：**\n\n- 洋葱 3 个（约 300g），切薄片\n- 食用油 50ml（炸洋葱用）\n- 酥油 30g\n- 藏红花 0.5g + 温牛奶 30ml（浸泡用）\n- 薄荷叶 20g\n- 香菜叶 20g\n- 青辣椒 3 根，切缝","steps":["在大碗中混合酸奶、磨碎的生姜和大蒜、红辣椒粉、姜黄粉、印度综合香料粉、盐、柠檬汁","放入鸡肉块，均匀裹上腌料","盖保鲜膜，冷藏腌制至少 1 小时（过夜更佳）","将藏红花 0.5g 放入 30ml 温牛奶中浸泡 15 分钟，备用","在锅中倒入 50ml 食用油，中火加热","放入洋葱薄片，翻炒至*深金棕色且酥脆*（约 12-15 分钟，需耐心）","捞出炸洋葱，用厨房纸吸油，备用","将浸泡好的巴斯马蒂香米沥干","在大锅中烧开 2000ml 水","加入月桂叶、小豆蔻、丁香、肉桂棒、八角和盐 10g","放入米饭，大火煮 5-6 分钟，直至*米粒约七成熟*（外部软、芯部仍有硬度）","立即沥干，丢弃全香料，备用","在厚底锅底部涂抹酥油 15g","第一层：将腌制好的鸡肉均匀铺在锅底","第二层：铺上一半的半熟米饭","撒上一半的炸洋葱、薄荷叶、香菜叶、青辣椒","第三层：铺上剩余的米饭","撒上剩余的炸洋葱、薄荷叶、香菜叶","将藏红花牛奶均匀淋在最上层米饭表面","放上剩余的酥油 15g（切小块散放）","密封锅盖：用面粉加水和成面团条，沿锅口边缘封住缝隙（传统方法），或用锡纸包裹锅口再盖锅盖","先用大火加热 3 分钟，直至锅内开始冒蒸汽","然后转最小火，焖 25-30 分钟","关火后不要开盖，再焖 5 分钟","开盖，用大铲子从底部轻轻翻拌，使各层混合均匀","盛盘，搭配酸奶(Raita)食用"],"tips":"- 巴斯马蒂香米是制作 Biryani 的必备原料，普通大米无法替代其独特的长粒香气。中国各大电商平台均有售。\n- 密封焖制(Dum)是这道菜的精髓，蒸汽不能泄漏，否则米饭会干燥。\n- 米饭只能煮到七成熟，因为焖制过程中会继续吸水变熟。煮过头会导致最终成品米饭糊烂。\n- 印度焖饭(Biryani)的两大流派：海得拉巴(Hyderabadi)式用生肉铺底焖制，勒克瑙(Lucknowi)式先将肉煮熟再与米饭组装。本食谱采用的是最常见的混合做法。\n- 此菜在印度是婚礼和节日的必备菜品，被誉为\"印度的国菜\"。","kcal":730.0,"difficulty":"★★★★★"},{"id":"htc-1d96b8fc5bded0b8","name":"可乐炒饭","course":"staple","category":"主食","path":"dishes/staple/可乐炒饭.md","ingredients":["米饭","可乐（含糖或无糖均可）","鸡蛋","火腿肠（或午餐肉，可选）","油","生抽","老抽","蚝油","豆瓣酱（可选）","葱花","胡椒粉（白胡椒、黑胡椒均可）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人吃。\n\n每份：\n\n- 米饭 200 g\n- 可乐 160 ml\n- 鸡蛋 3 个\n- 火腿肠 20-100 g\n- 油 25 ml\n- 生抽 15 ml\n- 老抽 7.5 ml（如果使用无糖可乐，追加 5 ml，如果不使用豆瓣酱，追加 5 ml）\n- 豆瓣酱 7.5 ml\n- 蚝油 5 ml\n- 葱花 5 g\n- 胡椒粉 1 g","steps":["将锅烧热后，加入 25 ml 油，放两个鸡蛋，煎至底部完全凝固","翻面，煎至两面完全凝固","关火，将鸡蛋取出，剪成 2-5 cm² 的小块后放回锅中（也可以直接用锅铲铲碎）","重新开火，倒入可乐、生抽、老抽、豆瓣酱、蚝油，搅拌均匀","加热到锅内液体剩 1/3，倒入米饭和火腿肠翻炒","翻炒均匀后，改小火，锅内食物中心挖一个洞，打入 1 个鸡蛋，盖上锅盖，焖 2 分钟","开盖翻炒至第三颗鸡蛋熟透，撒上葱花和胡椒粉，出锅"],"tips":"- 含糖可乐口感更好\n- 如果喜欢干一点，多炒一会儿\n- 如果嫌麻烦，可以在第一步直接放 3 个鸡蛋，取消挖洞打另一个鸡蛋的步骤","kcal":913.0,"difficulty":"★★★"},{"id":"htc-22a66ee1b18916b6","name":"咸肉菜饭","course":"staple","category":"主食","path":"dishes/staple/咸肉菜饭.md","ingredients":["大米","青菜（推荐矮脚青菜，又称上海青）","咸肉（淡咸肉）","冬笋（可选）","猪油","料酒（可选）","白糖（可选）","白胡椒粉（可选）"],"amountText":"每次制作前需要确定计划做几份。一份够 3 个人吃。\n\n每份：\n\n- 大米 300 g\n- 水 310 ml（偏硬 300 ml，偏软 325 ml，如果加入冬笋，额外加入 20 ml）\n- 青菜 400 g\n- 咸肉 150 g\n- 冬笋 100 g\n- 猪油 15 g\n- 料酒 15 ml\n- 白糖 0-3 g\n- 白胡椒粉 1 g","steps":["如果加入冬笋，切薄片后冷水下锅煮 10 分钟去涩味","咸肉切 1 cm 小丁","咸肉和冬笋冷锅下 10 g 猪油、料酒、白糖，中小火煸炒到透明冒泡","青菜切碎，菜梗和菜叶分开放，菜梗切成 0.5 cm 边长的正方形小块，菜叶切成长 2-3 cm，宽 1-1.5 cm 的长方形小块","菜梗下锅炒到翡翠色","米淘净后倒进电饭煲，加水","把炒好的咸肉和菜梗铺在米上","正常煮饭模式启动，最后 10 分钟开盖快速铺入菜叶","煮好后焖 5 分钟，再淋 5 g 猪油、白胡椒粉疯狂翻拌均匀"],"tips":"- 炒好的咸肉和菜梗铺在饭上，煮饭时千万不要搅匀\n- 尽量不要买“家乡鲜肉”，可以预期会很咸。如果不是淡咸肉可以混入新鲜五花肉丁，或减少咸肉的用量，或将瘦肉部分切下泡入 5% 糖水 20 分钟。\n- 参考资料：咸肉菜饭 - 维基百科","kcal":847.0,"difficulty":"★★★★"},{"id":"htc-ec9f0780bddb3fb4","name":"基础牛奶面包","course":"staple","category":"主食","path":"dishes/staple/基础牛奶面包/基础牛奶面包.md","ingredients":["高筋或中筋面粉 *（尽量使用高筋面粉，但避免使用低筋面粉。所有无特殊说明的“万能面粉”均为中筋面粉）*","鸡蛋 *（不过分要求大小及重量）*","糖 *（如有糖浆是最好的。）*","干酵母","盐","牛奶或淡奶油或炼乳或奶粉 *（最好使用奶粉，奶香味十足，但不要使用任何复方奶粉，如成人奶粉或婴儿奶粉，因为化学性质不稳定。同时可以两种奶制品混合使用。尽量避免选用额外含糖的原料，因为实际含糖量会多于本食谱建议加糖量）*","黄油或玉米油 *（如果选用的奶制品含脂量极高可以不加。黄油尽量选用动脂无盐的。豆油可能会有豆腥味，尽量不要使用。）*","谷朊粉（可选）","香草精（可选）",">",">",">烘焙是独立的美食制作门类，因此与日常烹饪的工具有很大差别。下面介绍了常用的工具。",">",">- ①量杯：量取原料。量杯一般会以 cup 为度量单位。量取时不要晃动，防止量取的原料偏少。",">- ②刮刀：又名硅胶铲，用于搅拌和刮净附着在容器边缘的面糊等。",">- ③布：覆盖在面团表面防止在制作过程中损失过多的水分。在制作过程中根据实际情况选择使用潮湿的或干燥的布。建议使用蒸笼的屉布（不是一次性屉布），也可以使用保鲜膜。",">- ④烤箱：烘烤食材。烤箱分为小型的经济型烤箱和大型的专业烤箱。经济型烤箱因密闭性差，因此可能受热不均，这时可以降低温度延长烘焙时间。烤箱必须先预热。后面的章节会展开细说。",">- ⑤刮板：刮去面板上的面和将面团切成适当的大小。也可以用干净的刀代替。",">- ⑥擀面杖：压制面团。",">- ⑦喷壶：使面团或容器表面均匀覆盖上水或油，用于烤制脆皮和防粘。",">- ⑧筛子：使面粉均匀铺开或过滤面粉结块和杂质。",">- ⑨面板或硅胶垫：在其上方进行和面操作，防止污染面团和其地方。",">- ⑩刷子：用于给面团刷蛋液，使成品更加光鲜、亮丽、有光泽。",">- 11.硅油纸：防止烤制时与其物品粘连，使烤制的成品难以脱模。硅油纸是耐高温的，没有安全问题。部分硅油纸是区分正反面的，使用时要注意。",">- 12.模具：帮助面包烘烤时塑形。对于面包烤制的模具无过多要求，但对于蛋糕烤制的模具必须是阳极氧化铝的材质且最好喷油面混合物帮助蛋糕爬升。",">- 谷朊粉：这是从小麦中提取出来的蛋白质，在吸水后会形成网格状结构。在日常中应用广泛，如面筋等。",">- 香草精：香草精是从香草高度提纯的天然食用香精。常用来制作香草味食品外还会用作中和蛋腥味等异味。"],"amountText":"**注意：虽然给出了原料的具体用量，但室内温度、室内湿度甚至是空气中酵母菌的含量都会影响制作过程。本食谱会在制作过程中尽可能地给予调整建议。**\n\ncup 是常用的烘焙计量单位，因为可以在体积与重量之间轻松进行换算。 1 cup = 250 ml ，一般的， 1 cup 面粉 = 120 g 。更多的换算见附加内容。\n\n在此，用量较大的用 cup ，较小的用 g 。\n\n每份：\n\n- **酵头**\n  - 面粉 1 cup （盛一杯后用勺子挂掉多余的部分，不要晃动）\n  - 30 ℃ 温水（以不烫手为宜） 1 cup\n  - 酵母 2 g\n  - 盐 2 g\n- **面团**\n  - 面粉 2½ cup\n  - 鸡蛋 1 个\n  - 糖或糖浆 ⅛ cup\n  - 奶制品 混合后共 ¼ cup （奶粉需要和水混合。）\n  - 黄油或玉米油 ⅛ cup\n  - 谷朊粉 ¼ ~ ½ cup （可选）\n  - 香草精 3 g （可选）","steps":["酵头是预发酵的产物，通过预发酵，不仅可以提升成功率，而且更长的发酵时间会让面包的风味更好。如果有条件，酵头应该发酵 4 天以达到最佳风味。但对新手来说， 30 分钟的发酵的酵头所呈现的成品就已经很可观了。接下来制作酵头。","首先，将酵母和 *30℃ 的温水* 用刮刀或厨具混合均匀，静置 5 分钟。之后与面粉混合，搅拌均匀。此时的酵头应该是特别粘稠的面糊。","用布盖上面糊，将面糊放置到温暖的地方进行发酵，时长为 45 ~ 60 分钟。","最终的面糊应该是表面有很多气泡的且体积明显增大。","发酵失败了？看看这里：",">1. 确定酵母没有过期",">2. 确定水温合适",">3. 延长发酵时间，可以放在冷藏室内过夜",">4. 可能温度不够，这时可以将烤箱预热至 60℃ ，停止加热后放到烤箱内进行发酵",">5. 可以再加入等量的酵母搅拌均匀再次发酵并延长发酵时间",">6. 可以尝试加入 3g 糖再次发酵","如何制作“永久的”酵头？",">有了酵头，随时开烤面包就不是梦！“永久的”酵头可以按下面的方法制作：",">",">1. 按上述方法制作好酵头后，放到阴凉的地方（甚至是冷藏室！）每1-3天在上面撒上薄薄的一层面粉（只要看不见面糊的厚度就可以！）再次搅拌，然后继续盖上布发酵。如果发酵过快体积过大，可以扔掉一部分。",">2. 等到开始制作面包时，只需留下发酵前体积的酵头继续发酵，剩下的用于面包的制作。",">3. 久而久之，酵头就会产生独特的香味，这种香味对于面包来说是最好的“原料”！","有了酵头，那就成功一半了！","1.将剩下的原料全部与酵头用刮刀混合、搅拌。在搅拌时一定要刮壁，使其充分混合。在形成面团且没有干粉时，用干净的干燥的一只手按压面团，另一只手扶住容器，使其形成一个大的面团，然后倒在面板或硅胶垫上操作",">此时地面团应该已经成型并且比较软。如果无法成型且很黏，那么说明面粉较少，可以加入 ¼ cup 面粉再次充分搅拌，直至成型。如果的面团成型了或者有很多的干粉，那么说明揉制时间不够。这时可以增加揉制时间。",">",">按压面团时，用拳头推开面团，然后对折再次推开，如此往复，将容器壁的面粉全部揉进面团里。","2.用手掌下部推开面团，然后对折再次推开，直至表面没有干粉结块。这时的面团还不是很光滑。",">如果在此过程中使用面板，可能会有少部分的粘连，这时可以用刮板或者刀将其铲下。",">",">如果的面团成型但却比较硬，那么说明水分过少。这时可以在表面用湿润的手或者喷壶在表面均匀覆盖上水并盖上湿布静置发酵 20 分钟，如此往复。","3.使用喷壶将至少是当前面团三倍大的容器内喷上一层植物油（也可用手涂抹均匀），将面团放入并盖上布，发酵 1 小时。",">如发酵发生问题，请参阅酵头制作下对于发酵失败的解决方法。",">",">发酵后的面团表面应当是有粘性的。如果没有，可在表面用湿润的手或者喷壶在表面均匀覆盖上水并再次发酵 20 分钟。","4.此时面团应该有原来的两倍大。在面板或硅胶垫上撒上薄薄的一层面粉（可以看见面板或硅胶垫的厚度即可），然后将面团拿出，用手压瘪面团排气。","5.之后使用擀面杖，擀成 1 cm 的厚片。并紧实、不留空隙地从一边卷起来。","6.然后旋转 90° ，重复步骤 4、步骤 5 。","7.将面包整形，放到垫了硅油纸的烤盘或者涂抹油脂的模具内。注意接缝处朝下。",">可以在烤盘上用喷均匀喷洒一层油或用黄油涂抹薄薄一层再放上硅油纸。这样硅油纸就不会随意移动了。","8.在托盘或模具内，发酵 30 ~ 45 分钟 。",">如发酵发生问题，请参阅酵头制作下对于发酵失败的解决方法。","9.于此同时，预热烤箱。",">烤箱的预热：将烤箱调到最高温度下空烤至少 20 分钟。","10.在面包上用剪子或者刀划开几条缝作为面包的花纹。","11.用刷子刷上蛋液。（可选）","11.放入烤箱，上下火 180℃ 烤制 30 分钟，然后调 165 ℃ 再烤 10 分钟。",">不同的烤箱的温度不一样。在烤制过程中，观察面包，如果 30 分钟后没有明显的变色，那么温度过低。这时提高 5 ~ 10 ℃ 或多烘烤 5 ~ 10 分钟",">在烤制结束后，品尝面包，如果面包表面发苦（注意，只要不苦都不算烘焙过度），那么温度过高，尝试降低 5 ~ 10 ℃ 或减少 5 ~ 10 分钟的烤制时间;",">如果外部已经呈焦糖色但里面却没有熟，那么降低 5 ~ 15 ℃ 并延长 10 ~ 20 分钟的烤制时间。",">",">如果面包表面很硬或者开裂很严重，可以用锡纸覆盖面包并在最后十分钟拿开锡纸或者倒扣另一个烤盘并安在最上方的位置，然后在最后 10 分钟拿开锡纸或烤盘。","12.放凉后装入食品袋内，可保存一个星期。冷冻可保存一个月。",">当装在食品袋内密闭一晚上后，面包会内部和表面会进一步回软。所以最好的品尝时机是第二天早上。"],"tips":"1. 常见原料的换算（仅供参考）\n\n| 体积 /cup |原料  |质量 /g   |\n|:---------:|:----:|:-------:|\n|1          |黄油  |227      |\n|1          |面粉  |120      |\n|1          |细砂糖|180 ~ 200|\n|1          |粗砂糖|200 ~ 220|\n|1          |糖粉  |130      |\n|1          |碎干果|114      |\n|1          |葡萄干|170      |\n|1          |蜂蜜  |340      |\n\n2. 如何保存多余的面包\n\n  可以把面包切片进行冷冻，在下次使用时可以放置到常温处等待回温，亦或是直接加热。但千万不要放到冷藏区！ 在冷藏区面包的水分会迅速流失。\n\n3. 推荐食用方式\n\n\n\na. 取一大块面包，上下一分为二。放入锅中小火加热（一般不需要加油，但如果希望脆皮可在面包表面涂抹黄油后再煎烤） 1 ~ 2 分钟。\nb. 锅中用喷壶喷 3 ~ 4 泵油，大火烧至锅中微微冒烟，转最小火。\nc. 然后下入一枚鸡蛋，盖盖子。等待 2 ~ 3 分钟。然后翻面再加热 2 ~ 3 分钟。\n（这是流心蛋的做法，如需要全熟蛋，可在翻面前加入最多 1 ml 的水，转中小火，直至把水烧干。这样就得到了一个全熟蛋）\nd. 将面包双面涂上喜欢的任何酱料，将鸡蛋夹在中间。\n\n------------------------------------------","kcal":2048.0,"difficulty":"★★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E5%9F%BA%E7%A1%80%E7%89%9B%E5%A5%B6%E9%9D%A2%E5%8C%85/1-1%E6%88%90%E5%93%81.jpg"},{"id":"htc-1d64ef29c97b798f","name":"微波炉腊肠煲仔饭","course":"staple","category":"主食","path":"dishes/staple/微波炉腊肠煲仔饭/微波炉腊肠煲仔饭.md","ingredients":["工具\n微波炉\n2 个大碗（推荐微波炉专用碗）\n1 个小碗","原料\n米 200 ml\n腊肠 1 根\n鸡蛋 1 个\n红萝卜 1 个\n盐\n油 15 ml\n生抽 10 ml\n香葱 1 颗"],"amountText":"1 人份。","steps":["将米淘洗干净后倒入 饭碗 内，加入 400ml 的水，盖上盖","放入微波炉，高火，6 分钟，煮饭途中准备原料\n切好腊肠\n洗好青菜\n切好红萝卜片\n切好葱花\n青菜碗 中放入青菜、红萝卜片，倒入 10 ml 油，放入 5 g 盐\n小碗 中倒入 10 ml 生抽、5 ml 油","6 分钟后，用毛巾或隔热手套取出碗，可以看见米饭已经八分熟","在米饭上摆入切片的腊肠，继续高火 2 分钟","取出腊肠饭，放入 青菜碗，高火 4-5 分钟","在腊肠饭上摆好青菜，磕入鸡蛋，看个人喜好继续高火 40-60 秒","取出腊肠饭，此时已经基本完成。","将 小碗 放入，继续高火 30 秒","在腊肠饭上淋上叮热的生抽，撒上葱花即可","多余的青菜可以沾着酱油吃"],"tips":"","kcal":1039.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E5%BE%AE%E6%B3%A2%E7%82%89%E8%85%8A%E8%82%A0%E7%85%B2%E4%BB%94%E9%A5%AD/%E5%BE%AE%E6%B3%A2%E7%82%89%E8%85%8A%E8%82%A0%E7%85%B2%E4%BB%94%E9%A5%AD.png"},{"id":"htc-1a5309d32c90a9a3","name":"意式肉酱面","course":"staple","category":"主食","path":"dishes/staple/意式肉酱面/意式肉酱面.md","ingredients":["意大利面","意大利面酱","肉沫","白洋葱（紫洋葱也可以）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 意大利面 180 克（可以根据食量上下浮动）\n- 肉沫 80 克（可以根据食量上下浮动）\n- 洋葱大半个 （大约 150 克，通常是肉的两倍重）\n- 意大利面酱 300 克（可以看情况上下浮动）\n- 食用油 10-15ml","steps":["锅中加水，烧开后放入意面（等待 6 - 12 分钟）","在烧水的时候可以进行下面这些步骤，但请注意煮面的时间","洋葱切成小丁","空锅中倒油，中火下入洋葱碎","时刻搅拌，注意不要让洋葱烧糊，直到洋葱变成半透明状","下入肉沫，继续搅拌（搅散），直到肉末变成棕色","加入意大利面酱，稍微搅拌一下即可","把煮好的意大利面沥干水分并倒入肉酱中搅拌均匀即可（或者直接把做好的肉酱倒在意面上也行）"],"tips":"- 意大利面分为很多不同的粗细，煮面条之前请注意意面盒子上标注的时间\n- 意大利面酱并不是番茄酱，平常用的番茄酱准确是叫番茄沙司，而意大利面酱虽然和番茄沙司都是调味过的番茄酱，但加的调味料不同","kcal":1199.0,"difficulty":"★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E6%84%8F%E5%BC%8F%E8%82%89%E9%85%B1%E9%9D%A2/final.jpg"},{"id":"htc-c52f0bf257da0b3c","name":"手工水饺","course":"staple","category":"主食","path":"dishes/staple/手工水饺.md","ingredients":["擀面杖","面粉","冷水","直径 30cm 以上的盆","芝麻香油"],"amountText":"-单人，约 20 只\n\n每份：\n\n- 面粉 200g\n- 冷水 150ml\n- 芝麻香油 2-3ml\n- 瘦肉末 250g\n- 肥肉末 20g #不喜可不加\n- 姜 3g\n- 葱 15g\n- 盐 3g\n- 蚝油 2ml\n- 香油 2ml\n- 生抽 2ml\n- 鸡蛋 1 个","steps":["盆中加入所有面粉","加入芝麻香油","面粉中央挖小洞","分 4-5 次加入水，并搅和，当出现碎末状的稍微干燥面团时","取消加水，用手将面团压实","面团压实至可把盆周围的面粉纳入即可，此步骤为面光盆光","将面团置于桌上，盆倒扣于桌上，环境温度为 25 度，使面团醒发约 45 分钟","醒发完成后，将面团搓成条状，合成一团，再次搓成条，重复 3 次","擀成条状，切成 20 份均匀大小面团，并搓成直径约 3-3.5cm 的球状","压扁面团，在手上，桌上，擀面杖上，及面团上撒上面粉，此步骤防止面团发粘","用擀面杖将面团擀平，约 8cm 直径，厚约 2mm，中间略微比四周厚 1mm","猪肉去皮，保留部分肥肉,切成小块","菜刀（建议两把）将猪肉剁成肉沫，放入碗中","葱、姜切成末，放入肉碗中搅拌均匀","韭菜洗净，切短至 3mm 以下长度","韭菜和肉沫混合，加入蚝油、生抽、香油各 2ml，加入一个鸡蛋的蛋清，用手混合搅拌均匀","放置 30 分钟即可开始包饺子","左手上放面皮，放饺子馅一面尽量不要粘到面粉，防止无法合拢","右手用筷子夹约面皮 1/2 直径的馅","沿饺子皮圆周进行合拢，捏实，个人吃无需捏花，饺子皮不漏即可","使用可放下 20 只饺子的锅，或分批量煮","烧水，水约 3/4 锅的高度","大火烧开水后放入饺子，调至中火","第一次放入饺子，且水冒泡后，锅边加入 50ml 冷水（重复此步骤两次）","第三次水开后加入冷水 50ml，水开后调至小火等 60s 即可出锅"],"tips":"- 煮水饺不需要盖锅盖，加三次水就是为了不让饺子一直处于沸腾状态导致表皮破损变成面片。\n\n这道菜存在一些补充做法，包括但不限于：\n\n额外添加下列材料：\n\n* 黑醋 10ml\n* 姜 一小块 50 克\n* 香油 2 滴\n* 大蒜/蒜泥 3 瓣/人\n\n* 考虑搭配黑醋食用。建议用量：10-20ml。\n* 考虑姜切丝，在小碗加入 20ml 的黑醋与姜丝搅拌当蘸料，味道更丰富。\n* 考虑搭配黑醋时加入 1~3 滴香油，搅拌当蘸料。\n* 考虑搭配黑醋时加入砸好的蒜泥，搅拌当蘸料。（口腔内会残留蒜味，若饭后需要与他人面对面谈话建议放弃或清洁口腔）","kcal":1313.0,"difficulty":"★★★★★"},{"id":"htc-b80fc917b705e95b","name":"扬州炒饭","course":"staple","category":"主食","path":"dishes/staple/扬州炒饭/扬州炒饭.md","ingredients":["冷饭（干一点的为佳）","鸡蛋","冷冻去皮基围虾","午餐肉罐头","青豆","胡萝卜","玉米粒（可选）","葱","油","盐"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1-2 个人吃。\n\n每份：\n\n- 冷饭 500g\n- 鸡蛋 2-3 个\n- 冷冻去头去皮基围虾 10-15 只\n- 午餐肉罐头 150g（推荐上海梅林的火腿午餐肉罐头，340g 每罐，一次用半罐）\n- 青豆 30g\n- 胡萝卜 30g\n- 玉米粒 30g\n- 葱 1 根\n- 油 30-40ml\n- 盐 12-15g","steps":["胡萝卜切丁 0.2cm*0.2cm*0.2cm，备用","午餐肉切丁 0.2cm*0.2cm*0.2cm，备用","葱分别取葱白和葱绿，各切成 0.25-0.5cm 的小段，分开备用","在碗中打入鸡蛋液，均匀搅拌，备用","将胡萝卜，青豆，玉米粒煮熟捞出，备用（水别倒）","将虾煮熟，捞出备用（水可以倒了）","热锅热油，可以参考学习炒与煎中的热锅双油\n第二次倒油需使用 20-30ml 油，等到第二次凉油热了以后，缓慢倒入鸡蛋（控制碗到油直接的流注直径大约在 0.5cm）不要搅拌","鸡蛋凝固后立刻捞出，备用","将午餐肉，青豆，胡萝卜，玉米粒，虾倒入锅中翻炒 1-2 分钟，装盘备用","水冲一下锅，将杂物冲干净，保证锅内干净（可以有油但是不能有杂质）","热锅热油(10ml)，将葱白放入爆香","调至小火（如果油温过高可以关火 1-2 分钟），放入米饭，用铲子快速砸击米饭并翻炒，保证米饭均匀沾到油且粒粒分明","倒入鸡蛋，继续砸击，使鸡蛋碎开并与米饭充分混合","转大火，倒入其他所有备用配料，快速翻炒 1-2 分钟","撒入盐，并翻炒至充分混合","撒入葱绿，翻炒 1 分钟","关火，装盘"],"tips":"- 如做完后胳膊酸痛为正常现象，需加强上肢锻炼\n- 超市有青豆，胡萝卜，玉米粒的混合冷冻包装，可以使用这个省去切丁的烦恼，推荐 Pams Mixed Veges 很便宜，或者类似的都可以用（如下图）","kcal":1769.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E6%89%AC%E5%B7%9E%E7%82%92%E9%A5%AD/veg.png"},{"id":"htc-2eb4a45a2e3ddd82","name":"披萨饼皮","course":"staple","category":"主食","path":"dishes/staple/披萨饼皮/披萨饼皮.md","ingredients":["原料","中筋面粉","水（温水）","安琪干酵母粉","食用盐","橄榄油","白砂糖","工具","烤箱","烘焙油纸","披萨石（有更好，没有普通烤盘也可以）","擀面杖（非必需）"],"amountText":"一个 8 ~ 9 寸的披萨差不多需要 125g 面粉，差不多是一个人的量（成年男性将将够吃的样子）\n\n原材料的混合比例\n\n```text\n面粉 : 水 : 橄榄油 : 酵母粉 : 盐  : 糖\n100 : 70 : 7     : 1     : 0.6 : 0.6\n```\n\n示例\n\n如果要一次做 4 个饼皮，需要:\n\n- 面粉 125g x 4= 500g，\n- 水 70 x 5 = 350g，\n- 橄榄油 7 x 5 =35g，\n- 酵母粉 1 x 5 = 5g，\n- 盐 0.6 x 5 = 3g，\n- 糖 0.6 x 5 = 3g","steps":["用准备好的温水把酵母粉化开，稍微搅拌小就好，备用","取准备好的面粉，依次添加盐、橄榄油、白砂糖","准备混合水和面粉，边加水边搅拌直至水全部加完","搅拌至看不到干米粉为止","用差不多三倍大面团的容器装好，密封，冰箱冷藏（4 度） 等待 8~12 小时，一般晚上做第二天就可以用","观察面团醒发完毕 差不多是原始大小大约两倍算醒发完毕","取醒发好的面团，均匀分成四份，分别用保鲜膜盖好，备用","案板撒稍微多一点的干面粉，准备开始揉面","因为是比较湿的面团，所以粘上干面粉后才没那么粘手，不用揉太多次，面团表面稍微光滑一点就可以了","用手拉扯，或者擀面杖擀平，也不一定非得擀圆，只要厚度均匀，烤箱放得进去就好","铺好油纸，放上饼皮，依照个人口味，把准备好的食材放上去，撒上芝士碎","水果烤箱上 180 度，下 220 度，16 分钟即可","肉蔬菜烤箱上 200 度，下 230 度，18 分钟即可","挤上沙拉酱或者其他自己喜欢的酱即可享用~"],"tips":"- 一定要注意水的比例\n- 烤箱品质层次不齐，第一次做注意观察火候对披萨的影响\n- 一般不特别标注是低筋或高筋面粉，基本都是中筋面粉\n- 容易出水的水果不能作为食材，比如西瓜、橘子等","kcal":537.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E6%8A%AB%E8%90%A8%E9%A5%BC%E7%9A%AE/001.jpeg"},{"id":"htc-571da379bc04a550","name":"日式咖喱饭","course":"staple","category":"主食","path":"dishes/staple/日式咖喱饭/日式咖喱饭.md","ingredients":["咖喱块（推荐品牌好侍）","土豆","胡萝卜","洋葱","肉（猪肉、鸡肉、牛肉均可）","蒜头","额外用作点缀的食材，可选","花椰菜（清水煮开）","培根（即食）","煎蛋或太阳蛋"],"amountText":"食材用量与咖喱成正比，计算部分以 **半盒好侍咖喱块(115g)** 为例。半盒约六碗份，做好的咖喱在冰箱冷藏后风味更佳，不用担心一个人吃不完。\n\n- 洋葱 2 个\n- 土豆 2 个\n- 胡萝卜 1 根\n- 蒜头 2~3 瓣\n- 肉 2 斤","steps":["胡萝卜去头尾，去皮，滚刀切","洋葱剥去外层去芯，切成月牙状","土豆去皮、切大块","肉切块状","剥蒜拍平切碎","咖喱块切碎，增加接触面积加速溶解","热油锅放入蒜和肉，快速翻炒至肉*表面变白*","加入胡萝卜，快速翻炒至均匀受热","加入洋葱，快速翻炒至洋葱*变透明状*","加入土豆，保持翻炒至土豆*变软*（可以用筷子确认）","加水没过所有食材，沸腾后等待 15 分钟","关火，加咖喱并搅拌","等待咖喱融化后再开火，缓慢搅拌 10 分钟，防止糊锅","在外观*呈粘稠状态*关火结束制作","冷藏的咖喱每次取出需要吃的份量，加热后盖在米饭上。","微波炉：单人份高火 2-3 分钟","锅：需额外加 50ml 水，加热时保持搅拌"],"tips":"备注说明\n\n- 步骤 1-6 可以在 2-5 的等待过程进行，在这个过程也可以用清水锅煮些蔬菜，或做个煎蛋。\n- 2-5 到 2-6 之间，需要注意观察沸腾的水位线，如发现低于 2/3 的食材应加热水至没过食材。\n\n流程图解\n\n\n\n成品\n\n\n\n参考资料\n\n- 世界美食教程的微博视频\n\n---","kcal":730.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E6%97%A5%E5%BC%8F%E5%92%96%E5%96%B1%E9%A5%AD/%E6%88%90%E5%93%81.jpg"},{"id":"htc-632366b21003bc03","name":"日式肥牛丼饭","course":"staple","category":"主食","path":"dishes/staple/日式肥牛丼饭/日式肥牛丼饭.md","ingredients":["洋葱（务必选用外皮为白黄色的洋葱，不要用紫色的洋葱）","肥牛（火锅肥牛即可，也可选用原切肥牛片）","葱（也可选用切好的葱段）","白芝麻","味淋（一种常用日式调料，可在各大电商平台购买，也可用料酒代替）","额外用作点缀的食材，可选","温泉蛋","出汁（使用柴鱼干和昆布熬制的汤汁，可以用于提鲜）"],"amountText":"食材用量与米饭成正比，计算部分以 **一杯米(160ml)** 为例。约为二人食用分量，吃不完可以放冰箱冷藏，但可能会没那么好吃\n\n- 洋葱 1 个\n- 肥牛 250 克\n- 葱 1~2 根\n- 白芝麻 5 克","steps":["洋葱剥去外层去芯，切成月牙状","葱洗净切成 0.5cm 的小段","热锅直接放入白芝麻，前后晃动锅体使芝麻均匀受热至*略呈金黄色*","肥牛焯水 1 分钟后捞出","将 40g 味淋（或 30g 料酒），30g 酱油，20g 耗油，5g 糖，5g 老抽（可选，用于调色），在碗中搅拌混合成调料（该步骤可直接将碗放在电子秤上进行）","热油锅放入洋葱，快速翻炒至洋葱*变透明状*","关小火，加入 250g 水（或出汁），开回大火加热等待 3 分钟","加入牛肉和调料","不断翻动所有食材 10 分钟，防止食材粘锅","关火","盛装肥牛丼至米饭上（注意要把汁水淋一些在饭上）","撒上葱花和白芝麻，制作完成。","冷藏的牛丼每次取出需要吃的份量，加热后盖在米饭上。","微波炉：单人份高火 2-3 分钟","锅：需额外加 50ml 水，加热时需不断翻动"],"tips":"备注说明\n\n- 如果用的是比较不错的牛肉，可以选择不焯水，能够更加保留牛肉的风味，因为加入了味淋所以不会很腥，无需担心牛肉不熟，加热 10 分钟肯定熟了\n- 如果有条件，选择加入 15g清酒\n\n流程图解\n\n\n\n成品\n\n\n\n参考资料\n\n- 河水洋洋实验室 【牛丼｜肥牛饭】吉野家牛肉饭的正宗做法\n- 夏叔厨房 60秒搞定神仙配方，好吃又下饭的肥牛饭！\n\n---","kcal":774.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E6%97%A5%E5%BC%8F%E8%82%A5%E7%89%9B%E4%B8%BC%E9%A5%AD/%E6%88%90%E5%93%81.png"},{"id":"htc-920d017802b3b131","name":"汤面","course":"staple","category":"主食","path":"dishes/staple/汤面.md","ingredients":["面食材料：可以是手工面条、龙须面、面鱼，也可以是泡面面饼、各类规格粉丝，或者是其他任何自己所喜欢的面食形式。","菜类材料：建议荤素搭配，选择自己喜欢的食材洗干净即可。例如：\n牛羊鱼虾等肉类（生熟皆可）\n鸡蛋鸭蛋鹅蛋鸵鸟蛋等蛋类\n豆块豆筋豆腐皮等豆制品类\n生菜菠菜油麦菜\n青椒番茄胡萝卜等蔬菜类。"],"amountText":"- 面类材料：单人一个方便面大小的量，可以在 70-230g 之间选择。\n- 冷水： 加入能浸没面的量，一般在 200 - 400 ml 之间选择\n- 菜类：体积大约和面类相当\n  - 其中青菜体积可忽略","steps":["先将菜类材料切成边长不超过 4cm 的块状，便于煮熟","如有生肉，则先放入冷水中，盖上锅盖，煮沸腾，先捞出上层血沫，再关火，捞出半熟的肉备用","先大火将水加热至沸腾，后调至中火","将较难煮熟的食材放入锅中（比如半熟肉类、香菇类、等最先放入锅中）。为保证煮熟，可在沸腾后计时 10 分钟，特别难熟的大块食材可追加 5 分钟。","将面食放入锅中，适当搅拌确保面和汤充分接触，使液面保持轻微沸腾，煮 5 分钟。加入面后液面易产生白色泡沫，可适当抬起锅盖通气或者撤下锅盖。","将易于煮熟的食材如青菜类放入锅中，适当搅拌以充分浸没，煮 2-5 分钟","关火，随后加入盐、胡椒粉、香油等自己喜欢的调味料，适当搅拌即可出锅食用"],"tips":"- 操作流程可根据自己喜好更改，多多尝试会有惊喜\n- 如掌握不好加盐量，可采用少量多次添加的方法，以免过量","kcal":565.0,"difficulty":"★★"},{"id":"htc-f64edf0ff4660fb1","name":"河南蒸面条","course":"staple","category":"主食","path":"dishes/staple/河南蒸面条/河南蒸面条.md","ingredients":["挂面 （推荐圆的）","五花肉","蒜薹","葱 + 姜 + 蒜 + 料酒","盐 + 鸡精 + 十三香","生抽 + 老抽 + 蚝油","麻油","油 + 锅 + 菜刀 + 铲子","蒸篦子","额外的盆"],"amountText":"下面的量是仅仅 1 够一个人一餐的主食的量！请针对实际调整用料的量！\n\n每份：\n\n- 挂面 300g\n- 五花肉 350g\n- 蒜薹 150g\n- 食用油 10-15ml\n- 生抽 15ml\n- 老抽 10ml\n- 蚝油 5ml\n- 盐 2g\n- 鸡精 2g\n- 十三香 1g\n- 葱 10g\n- 姜 5g\n- 蒜 10g\n- 料酒 5ml\n- 麻油 5ml","steps":["起锅加 7 成水，水开，上蒸篦子","将挂面，均匀铺开放置，淋 5ml 油并抹匀，蒸 15 分钟","将挂面和蒸篦子取出，放置一边，并倒掉锅中的水","五花肉，切成 2mm 厚度的肉片","蒜薹，切成 3cm 段","葱，切成 0.2cm 薄片","姜，切成 1mm x 1mm x 3cm 的细丝","蒜，放在砧板上拍碎，切成 1mm 的粒度","起锅，烧干水分，加 3ml 食用油","手持锅柄，摇晃锅，使食用油充分挂满锅的 2/3","中火，加入肉片，翻炒 1 分钟","加入葱姜蒜，料酒，继续翻炒 1 分钟","将蒜薹段，放入锅中，翻炒 1 分钟","开始调味，加入老抽、生抽、蚝油、盐、鸡精、十三香，翻炒 1 分钟","加入 500ML 水，没过蔬菜，炖煮 1 分钟","将蒸好的挂面放入，不断搅拌 3 分钟，待挂面全部均匀上色，关火","将搅拌好的挂面和菜，全部倒入额外的盆中","起锅，加冷水 7 成，放上蒸篦子，将拌好的面条和菜，均匀的铺在上面","水开后，大火烧 15 分钟，出锅","淋上 10g 的麻油，即可食用"],"tips":"挂面的粗细与口感：\n\n- 细的、圆的 （超市大部分都是这种，口感更加劲道）\n- 宽的、扁的 （口感比较软）","kcal":3066.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E6%B2%B3%E5%8D%97%E8%92%B8%E9%9D%A2%E6%9D%A1/%E6%B2%B3%E5%8D%97%E8%92%B8%E9%9D%A2%E6%9D%A1.png"},{"id":"htc-1d22844abab0cf64","name":"滕州菜煎饼","course":"staple","category":"主食","path":"dishes/staple/滕州菜煎饼.md","ingredients":["白面煎饼（市售山东煎饼，或自制）","白菜","粉条（干）","豆腐","胡萝卜","韭菜（可选）","鸡蛋","火腿肠（可选）","食用油","食盐","味精（可选）","孜然粉","辣椒粉（可选）","黑胡椒粉","鏊子 或 平底不粘锅（直径不小于 28 cm）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用。\n\n总量：\n\n- 白面煎饼数量 = 份数 * 2 张\n- 白菜 = 份数 * 100 g\n- 粉条（干重） = 份数 * 50 g\n- 豆腐 = 份数 * 80 g\n- 胡萝卜 = 份数 * 50 g\n- 韭菜 = 份数 * 30 g（可选）\n- 鸡蛋 = 份数 * 1 个\n- 火腿肠 = 份数 * 40 g（可选）\n- 食用油 = 份数 * 20 ml\n- 食盐 = 份数 * 2 g\n- 味精 = 份数 * 1 g（可选）\n- 孜然粉 = 份数 * 2 g\n- 辣椒粉 = 份数 * 2 g（可选）\n- 黑胡椒粉 = 份数 * 1 g","steps":["粉条放入温水中浸泡 10 分钟至变软，捞出沥干，切成不超过 5 cm 的段，备用","白菜洗净，切成不超过 1 cm 宽的细丝；胡萝卜去皮，切成不超过 1 cm 的细丝；豆腐切成不超过 1 cm 见方的小丁；韭菜洗净，切成不超过 1 cm 的段。全部放入拌碗","在拌碗中依次加入食用油 15 ml、食盐 2 g、味精 1 g、孜然粉 2 g、黑胡椒粉 1 g、辣椒粉 2 g，用筷子搅拌均匀，使蔬菜表面均匀裹上调料，备用","平底锅（或鏊子）中火预热，倒入食用油 5 ml 并转动锅体使油铺满锅面。打入鸡蛋，用锅铲将蛋清与蛋黄打散，摊成比煎饼略小的圆形薄蛋皮","取 1 张煎饼平铺在蛋皮上，使蛋皮贴服于煎饼，将煎饼连蛋皮翻面（蛋皮朝上），转小火备用","将拌好的蔬菜均匀铺在煎饼（蛋皮朝上）表面，边缘留约 1 cm 不铺菜，防止折叠时漏出","取第 2 张煎饼覆盖在蔬菜上方，用锅铲轻轻按压使两层煎饼贴合","开中小火加热 2 分钟至底部微黄，用锅铲将整张菜煎饼翻面，继续加热 2 分钟至另一面微黄、油润","转最小火继续加热 1 分钟，至两面均呈金黄色、蔬菜熟透（可用筷子插入中心，确认无生蔬菜的阻力）","关火，将菜煎饼两边向中间折叠成约 10 cm 宽的长方形，用锅铲或刀从中间一分为二，盛盘"],"tips":"- 蔬菜可按喜好替换：菠菜、南瓜、水萝卜、荠菜等均可，单份蔬菜总量保持在 300-350 g\n- 菜煎饼适合趁热食用；常温放置超过 30 分钟会变软，失去酥脆口感\n- 若无鏊子，用直径不小于 28 cm 的平底不粘锅即可，注意火候不宜过大以免煎饼焦糊\n- 白面煎饼可市购；也可用面粉 100 g 加饮用水 150 ml 调成稀面糊，在平底锅上摊制\n- 参考资料：滕州菜煎饼 - 百度百科","kcal":800.0,"difficulty":"★★"},{"id":"htc-bfc763083371290e","name":"火腿饭团","course":"staple","category":"主食","path":"dishes/staple/火腿饭团/火腿饭团.md","ingredients":["火腿","米饭","水","冷冻青豆（可选）","冷冻玉米粒（可选）","海苔碎（可选）","喜欢的沙拉酱（推荐日式 mayo！）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 火腿(100g)\n- 米饭(125g)\n- 水(90ml)\n- 冷冻青豆(30g)\n- 冷冻玉米粒(30g)\n- 海苔碎(10g)\n- 喜欢的沙拉酱(20g)\n- 食用油 10-15ml","steps":["将米饭和水放到电饭锅里，点击米饭模式，等待完成","冷冻玉米粒和青豆放到锅里，加水没过所有食材，沸腾后静待 2 分钟后，捞出。","火腿切成 1cm 的方块","与此同时，加入 10ml 食用油，加入火腿翻炒至火腿上色","将米饭，火腿，海苔碎，青豆，玉米粒，沙拉酱放入碗中，混合均匀即可","装盘（如果有的话）"],"tips":"- 沙拉酱的程度可以根据个人口味酌情删减。\n- 可以尝试混合沙拉酱。\n- 参考资料：小红书 - 干饭选手又困了","kcal":665.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E7%81%AB%E8%85%BF%E9%A5%AD%E5%9B%A2/%E9%A5%AD%E5%9B%A2.png"},{"id":"htc-414dff648871bbab","name":"炒凉粉","course":"staple","category":"主食","path":"dishes/staple/炒凉粉/炒凉粉.md","ingredients":["凉粉","玉米油","大蒜","香葱","豆瓣酱","生抽","老抽","食盐","十三香","中粗辣椒面","矿泉水"],"amountText":"下述材料为一人份，每次制作前需要确定计划做几份。一份正好够一个人吃。\n\n- 凉粉 500g\n- 玉米油 10ml\n- 蒜末 10g\n- 香葱 15g\n- 豆瓣酱 15g\n- 生抽 20ml\n- 老抽 10ml\n- 食盐 5g\n- 十三香 5g\n- 中粗辣椒面 15g\n- 矿泉水 20ml","steps":["凉粉改刀切麻将块大小","开小火，起锅烧油，锅烧微热后，下入蒜末爆香后加入豆瓣酱炒出红油","将凉粉块下入锅中，翻炒 10 秒","加入生抽提味，老抽上色，翻炒均匀后加入辣椒面继续翻炒均匀","加入食盐、十三香继续翻炒 10 秒","加入准备好的矿泉水，再次翻炒 10 秒，待汤汁浓稠后，关火出锅装盘","撒上葱花即可完成"],"tips":"- 选择凉粉时最好选用豌豆淀粉制作成的凉粉，条件不允许的话红薯淀粉或其他也可","kcal":567.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E7%82%92%E5%87%89%E7%B2%89/chaoliangfen.jpg"},{"id":"htc-9a222b1883cad0aa","name":"炒年糕","course":"staple","category":"主食","path":"dishes/staple/炒年糕.md","ingredients":["年糕/白粿 （形状不限）","葱","调味料: 酱油，盐","（可选）：鸡蛋，青菜"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n- 年糕 250 g * 份数\n- 小葱 2 根 * 份数\n- 食用油 50 ml\n- 酱油 15 ml\n- 盐 1-2g * 份数，按口味喜好。","steps":["锅中加水烧开，煮熟年糕，碗中加水确保年糕不会粘连，捞起年糕备用。","小葱切葱花（将葱白和葱叶分开），青菜切小段备用。","（可选） 制作炒蛋，见西红柿炒蛋。","热锅，加入 30ml 食用油。","将葱白倒入锅中，直至大部分葱白变成焦黄色且发出香味，倒出葱油备用。","重新热锅，加入 20ml 食用油。","加入所有辅料（鸡蛋，青菜等），翻炒均匀。","将年糕的水倒掉，向锅中加入年糕。","加入酱油和盐，翻炒均匀。","关火，加入葱油，翻炒均匀，乘盘。"],"tips":"- 辅料的选择可以根据个人选择酌情添加，如加入瘦肉等\n- 在煮年糕的时候注意搅拌，以免粘锅","kcal":960.0,"difficulty":"★★★"},{"id":"htc-392047faad04360f","name":"炒意大利面","course":"staple","category":"主食","path":"dishes/staple/炒意大利面/炒意大利面.md","ingredients":["意大利面","肥牛片","番茄酱 / 黑胡椒酱（选其一即可）","菜籽油（其他植物油也可）"],"amountText":"- 意大利面 50 克 / 人\n- 肥牛 5 片 / 人\n- 食用油 5ml / 50 克意面","steps":["加入 250 克水 / 人","待水烧开，下入面条，中火煮 15 - 20 分钟（这个面通常比较硬，捞起来之前最好尝一下，中心如果有一点硬，需要继续煮）","捞出面条，盛入盘中备用","热锅倒入食用油，待油温中热，下入面条翻炒一分钟（如果太干，加入少量水）","放入 10 克番茄酱、肥牛、加入 2g 食盐，继续翻炒一分钟","起锅"],"tips":"","kcal":406.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E7%82%92%E6%84%8F%E5%A4%A7%E5%88%A9%E9%9D%A2/a.jpg"},{"id":"htc-a994a8dc42ec743f","name":"炒方便面","course":"staple","category":"主食","path":"dishes/staple/炒方便面/炒方便面.md","ingredients":["方便面","鸡蛋","火腿肠（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n* 方便面用量为 1 包/人。\n* 鸡蛋的用量为 1 个/人。\n* 火腿肠的用量为 1 个/人。\n* 食用油的用量为 10 - 18 ml / 人。\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["将火腿肠撕开包装，切成宽度 1cm 的小块。","向煮锅中加入 1200 ml 水，实际以没过面饼为准。完全煮沸，不要在未沸腾时加面。","加入方便面面饼，煮 45 秒。煮的过程中将其挑动，把面条打散。","面条打散后立刻关火。不要煮熟！","从锅中舀出 80ml 热面汤备用。","将面汤和面分离。用凉水冲一下面条。","沥干面条上的水分。不要长时间将面泡在水中。","准备一个小碗，将方便面的调料包挤进去。\n挤进去所有菜包\n挤进去所有酱包\n挤进去 50% - 80% 的粉包。（全部粉包都挤进去会很咸）","将上一步的 80ml 热面汤全部倒入小碗，搅匀，得到调料碗。","取出计算好的数量的鸡蛋，打入一个小碗。不要加盐！（鸡蛋最终会混合锅里食材的盐味）","热锅 20s，加入份数 * 8ml 油。","加入刚刚准备好的一碗鸡蛋。翻炒大约 20s 至鸡蛋形成固态即可。","将煎鸡蛋取出暂存。不需要洗锅。但一般锅内不会残余太多油。","重新热锅 20s，向锅内加入油：份数 * 10ml。","加入第一步处理的火腿肠。翻炒 10 秒。","加入第二步的面。翻炒 30 秒。","加入第三步的调料碗。翻炒 30 秒。","加入第四步的煎鸡蛋。翻炒 30 秒。","关火盛盘即可。"],"tips":"* 在北京，可以考虑在盛盘后加入芝麻酱。如果芝麻酱太浓稠，可以 1:1 兑水稀释。\n* 必须使用冷水冲面条！冷水能瞬间剥离面条表面的糊化淀粉，并强制中断内部的余温加热，这是保证面条下锅炒不坨、不粘锅、保持 Q 弹的核心原理。\n* 处理面条的另一种方案，同样可以让面条劲道弹牙。拉长了面条整体处理时间，可以同步准备其他辅料：\n  * 洗面：将方便面面饼放入凉水中浸泡 2 分钟，使其完全吸收水分变湿润，捞出沥干（不用泡软）。\n  * 上蒸：将湿面饼放入蒸锅，水开后大火蒸 8 分钟，取出抖散备用（蒸能锁住水分，保证面条弹牙）。","kcal":789.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E7%82%92%E6%96%B9%E4%BE%BF%E9%9D%A2/%E7%82%92%E6%96%B9%E4%BE%BF%E9%9D%A2.png"},{"id":"htc-581d80efc12c2ca8","name":"炒河粉","course":"staple","category":"主食","path":"dishes/staple/炒河粉.md","ingredients":["炒河粉、猪肉/牛肉","炒料：盐、味精、老抽、生抽、孜然粉（或直接用河粉料）","其他调味料：胡椒粉","黄瓜、面筋块、绿豆芽、鸡蛋、蒜瓣、小葱、淀粉","盆、盘子","> 建议购买方案：在某宝、某买菜等平台上购买袋装鲜河粉，一般是1斤起售，冷藏保质期可达到两周，而且送河粉炒料！"],"amountText":"* 河粉用量为 250 g/人，如果需要更大食量，可再加 100g/人 向下取整。\n* 黄瓜丝 30g/人、面筋块 30g/人、绿豆芽 30g/人、打碎的鸡蛋 1 个/人。\n* 拍碎的蒜瓣 2 个/人、小葱 1 根/人\n* 河粉料可按 20g/人添加，若自行准备炒料可 10g 盐+2g 味精+3g 孜然粉。\n* 淀粉可准备每 100g 肉+5g 淀粉比例准备。\n* 老抽/生抽，分别为每 250g 河粉 10ml/15ml。","steps":["小葱切碎（葱白和葱叶分开）、蒜瓣拍碎，丢案板上备用。","打碎鸡蛋，捞一点蛋清到一只碗中，剩下的丢入另一只碗中备用。","将绿豆芽放入锅中，大火煮 60 秒。豆芽捞出，过凉水，放入盘中备用。","黄瓜切丝放入盘中备用，可和豆芽丢一起。","处理面筋，单独丢一个盘中。","肉切细条状，加入淀粉与刚刚碗中的鸡蛋清、胡椒粉，顺时针拌匀。","注：超市购买来的凉皮表面一般会有食用油，可以使用自来水清洗。面筋同样。","注：清洗面筋之后，请用手将面筋中的大量水分挤出（不需过于用力）。","加入食用油，锅热倒出。","倒入处理好的肉，翻炒均匀至变色，倒入碗中备用。","趁锅热，加入 20g 食用油（高血压人群可降低用量），倒入葱白、蒜爆炒出香。","加入河粉，淋入老抽提色，翻炒均匀后再加入河粉炒料，继续翻炒。","河粉即将透明时，放入炒制好的肉丝与面筋，并加入生抽提鲜，简单翻炒两次。","加入豆芽与黄瓜丝，翻炒至河粉完全透明。","关火！","撒入葱叶点缀，把锅端起。","倒入盘中，开始干饭。"],"tips":"个人口味根据地区、天气、时间均有不同，调料的具体使用量请据个人情况而定，喜欢辣椒的可以自行添加。","kcal":822.0,"difficulty":"★★★★"},{"id":"htc-50b2a23c6648d539","name":"炒馍","course":"staple","category":"主食","path":"dishes/staple/炒馍.md","ingredients":["馒头（隔天略硬更好）","盐","油","孜然粉","五香粉","小葱","鸡蛋（可选）"],"amountText":"* 馒头 2 个（隔天略硬更好）\n* 盐 3g\n* 油 20ml（花生油或芝麻油更好）\n* 孜然粉 3g\n* 辣椒粉 3g\n* 五香粉 3g\n* 小葱 2 棵\n* 鸡蛋 （可选,2 个）\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["将馒头切成小块或小片。","选有鸡蛋的话将鸡蛋打进碗里，打散（可加盐和五香粉各 1g 或不加，等炒的过程中加）。","鸡蛋浇在馒头上，拌匀，鸡蛋不宜过多。","大火热锅，倒入食用油（不锈钢锅怕伤锅的话可以先倒油，烧至油热也可也可）","将馍丁放进去翻炒，翻炒均匀。","将火调小，炒至馍丁呈金黄色。","放入盐，胡椒粉，五香粉。","最后将葱花放入一起翻炒几下。","关火出锅。"],"tips":"- 炒的过程中要注意控制火候，以防炒糊\n- 火大补救措施将火调小，可沿锅边加油润锅或洒水，注意不要全倒在一个地方，最好分散开\n- 调味料可根据个人喜好放入其他香料（比如南德调味料）\n- 如果喜欢吃脆的，可以将火开到最小，多翻炒一会，关火后趁锅热再放置一会再倒出，更香脆\n- 辅料也可根据个人口味方位蒜末，蒜苗等，可以单独爆香在混合","kcal":767.0,"difficulty":"★★★"},{"id":"htc-d916492c172d5d9a","name":"炸酱面","course":"staple","category":"主食","path":"dishes/staple/炸酱面.md","ingredients":["肉丁/肉末","面条（挂面或普通面条）","蒜","菜码（根据个人喜好选择，通常 4-10 种，可选择黄瓜、白菜、萝卜等）","豆瓣酱","甜面酱"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n每份：\n\n* 肉丁/肉末 150g\n* 如果 *面条* 选择了*挂面*：150g  \n  如果 *面条* 选择了*普通面条*：250g\n* 葱 15g\n* 菜码 总量 35g\n* 食用油 10g\n* 豆瓣酱 20g\n* 甜面酱 20g","steps":["菜码切丝备用。","葱切碎。油锅烧热，下葱和肉，炒至肉完全熟透（无红色）","下豆瓣酱和甜面酱，继续炒至微微粘稠。盛出，得到*炸酱*。","取大碗，加凉水备用。","煮面条至断生（无白芯），盛入第 4 步装有凉水的碗中。","立即控水捞出，盛入干净的碗中。","取第 3 步炸酱，倒入碗中，拌匀。然后取第 1 步菜码，倒入碗中，拌匀。"],"tips":"* 肉推荐瘦肉丁，口感更好，推荐现买现用。\n* *面条*推荐使用*普通面条*。\n* 面条口感关键在于劲道。勿选龙须等细面。\n* 如有条件（另一个锅）且熟练后，第 2、3 步和 1、4、5、6 步可分时并行执行。\n* 甜咸口个人有爱好，两种酱的配比需要自己迭代优化。","kcal":1272.0,"difficulty":"★★★"},{"id":"htc-f5276d1d68214bc8","name":"烙饼","course":"staple","category":"主食","path":"dishes/staple/烙饼/烙饼.md","ingredients":["油","面粉","电饼铛"],"amountText":"注意：该主食不提供更少或更多的版本，这里选取了最适合新手的量：\n\n* 面粉 = 400g\n* 热水 = 130ml（80 度）\n* 冷水 = 130ml","steps":["将 400g 面粉倒入盆中，一半用凉水和面，一半用热水和面，搅拌成面絮，用手揉成团。用保鲜膜封起来，醒面 40 分钟","离醒面完成时间还有 10 分钟时，请查看小技巧中的油酥做法（热油酥效果更好）","醒好的面不用揉，稍微摁一下，用一横刀一竖刀将其分成四份。","搓圆，擀开，擀成与电饼铛大小差不多的饼，取 1/4 的油酥，将饼表面涂抹均匀","沿饼的半径切开，从外圈将其卷成圆锥形，然后将圆锥尾部捏好，防止油酥外漏。","按压面饼圆锥尖的地方，将其压扁，然后再次擀成与电饼铛大小差不多的面饼（厚度约为 3mm）","将电饼铛预热，涂上凉油（热锅凉油），将擀好的饼放入电饼铛中，将饼的上方也刷点油，涂抹均匀（锁住水分），盖上盖子","大火烙一分钟，打开盖子，将饼翻个面再烙一分钟","重复以上动作，完成饼的烙制"],"tips":"","kcal":1185.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E7%83%99%E9%A5%BC/%E6%88%90%E5%93%81.jpg"},{"id":"htc-44c3bb871ebac63b","name":"芝麻烧饼","course":"staple","category":"主食","path":"dishes/staple/烧饼/芝麻烧饼.md","ingredients":["面粉","酵母粉","白糖","十三香","食用油","温水( 40℃ )"],"amountText":"菜谱食材为 7 张饼的量","steps":["面团：300 克面粉，3 克酵母粉，3 克白糖，180 克温水，20 克食用油，醒面 10 分钟","油酥：小碗放 30 克面粉，2 克盐，4 克十三香，20 克食用油，拌匀后，静置","做饼：面擀成长方形，抹上调好的油酥，从一头卷起，切成 7 个面剂子，对折，用虎口收拢即可，先沾水再沾白芝麻，擀成小圆饼","烙饼：将电饼铛预热，倒入凉油（锅底铺满油），将擀好的饼放入电饼铛中，将饼的上方也刷点油，涂抹均匀盖上盖子，选大饼档,听到叮的一声出锅即可"],"tips":"- 如果没有电饼铛，也可以用平底锅\n- 芝麻如果没有也可不用，一样好吃","kcal":282.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E7%83%A7%E9%A5%BC/%E8%8A%9D%E9%BA%BB%E7%83%A7%E9%A5%BC.jpg"},{"id":"htc-d97323116a825133","name":"热干面","course":"staple","category":"主食","path":"dishes/staple/热干面.md","ingredients":["热干面特有的碱水面","小葱","酸豆角","肉末","蒜水","肉汤汁","萝卜干","芝麻酱","辣椒油","胡椒粉","酱油","食盐","鸡精"],"amountText":"每份：\n\n* 热干面特有的碱水面 (250g)\n* 小葱 (10g)\n* 酸豆角 (20g)\n* 肉末 (30g)\n* 蒜水 (30ml)\n* 肉汤汁 (30ml)\n* 萝卜干 (50g)\n* 芝麻酱 (40ml)\n* 辣椒油 (0-10ml)\n* 胡椒粉(0-10g)\n* 酱油(5ml)\n* 食盐(3g)\n* 鸡精(0-3g)","steps":["水煮沸，并加入碱水面，焯烫 25 秒钟捞起","撒上食盐、鸡精和胡椒粉","芝麻酱用 90ml 水稀释，搅匀，然后加入","加入 5ml 酱油，加入 30ml 肉汤汁和蒜水","加入萝卜干，肉末，酸豆角，葱花","拌均匀后开吃"],"tips":"* 辣椒油看个人口味添加","kcal":1341.0,"difficulty":"★★★"},{"id":"htc-73a12a8bea38553f","name":"照烧鸡腿饭","course":"staple","category":"主食","path":"dishes/staple/照烧鸡腿饭.md","ingredients":["鸡腿","料酒","生抽","蜂蜜（可选）","黑椒碎","黑椒粉","盐","西兰花（没有就用不辣的青椒代替）","胡萝卜","老抽","大蒜","生姜","食用油","清水","米饭"],"amountText":"每次制作前需要确定计划做几份。一份够 1-2 个人吃。\n\n每份：\n\n- 鸡腿 500 g（约 3 只）\n- 料酒 15 ml\n- 生抽 30 ml\n- 蜂蜜 15 ml（没有时使用白糖 20 g + 玉米淀粉 5 g + 0.5 ml 柠檬汁或醋代替）\n- 黑椒碎 5 g\n- 黑椒粉 5 g\n- 盐 2.5 g\n- 西兰花 50 g\n- 胡萝卜 50 g\n- 老抽 12 ml\n- 大蒜 10 g（拍碎，不用切末）\n- 生姜 10 g\n- 食用油 15-25 ml\n- 清水 30 ml\n- 米饭 300-400 g","steps":["取一只鸡腿，鸡皮朝下放在砧板上","用刀尖沿着鸡腿骨头的轮廓轻轻划开，从一端到另一端","用手指或刀背慢慢推开鸡肉，让骨头暴露出来。如果遇到筋膜，用刀尖切断","当鸡肉完全分离后，握住骨头一端，轻轻扭转并拔出","重复上述步骤将所有鸡腿去骨","去骨鸡腿加入黑胡椒粉、黑胡椒碎、盐、姜片腌制 5 分钟","碗里加入料酒、生抽、蜂蜜、老抽清水拌匀","蔬菜焯水 1-2 分钟煮熟捞起","热锅放油 15 ml 放入拍碎的大蒜爆香","放入鸡腿中小火煎至两面金黄，如果感觉锅中太干，补 5-10 ml 油","加入调好的酱汁，盖好盖子中小火（在燃气灶上使用小火）焖 5-10 分钟熟透，酱汁浓稠起泡即可","切件，和蔬菜一起摆在饭面，淋入煎鸡腿的酱汁就可以慢慢享用啦"],"tips":"- 如果使用白砂糖、淀粉组合代替一定让白砂糖和淀粉完全溶解再下锅，否则容易糊锅\n- 焖煮时每隔 3-5 分钟翻搅一下，避免局部过热\n- 如果酱汁冒大泡、颜色变深褐，或边缘出现细密焦糖结晶，立即关火\n\n- 参考资料：【照烧鸡腿饭的做法步骤图，照烧鸡腿饭怎么做好吃】小晓姐姐_下厨房","kcal":1670.0,"difficulty":"★★★★"},{"id":"htc-103a45a254561fc0","name":"煮泡面加蛋","course":"staple","category":"主食","path":"dishes/staple/煮泡面加蛋.md","ingredients":["泡面","鸡蛋","水"],"amountText":"- 单人，能支撑一个成年人不饥饿状态约 3 至 4 小时。\n\n每份：\n\n- 泡面 1 包\n- 水 550ml-1000ml，根据锅的情况。以能完整将泡面浸入其中为准。\n- 鸡蛋 1 个","steps":["先将水加热至沸腾（火候不做严格要求，使用热水会更快）","将取出的面饼放入锅中","将泡面里附带的佐料放入锅中","取出筷子轻微拨动泡面，使佐料充分溶解，面饼充分浸泡受热","盖上锅盖等待约 1 分钟至锅内水再次沸腾","去壳鸡蛋，加入锅中","等待约 3 至 4 分钟，即可"],"tips":"- 本指南中的鸡蛋包括但不仅限于：生鸡蛋，熟鸡蛋，卤蛋等\n- 原材料泡面可在楼下便利店购买\n- 可根据个人需要加入佐料，和其他食材包括但不仅限于：火腿肠，生菜，小肉丝，辣条，鱼干，虾仁，鸡腿","kcal":550.0,"difficulty":"★"},{"id":"htc-40e20d1b35754039","name":"猪油拌饭","course":"staple","category":"主食","path":"dishes/staple/猪油拌饭.md","ingredients":["米饭（推荐用粳米）","猪油","生抽（推荐用李锦记或海天）","老抽","蚝油（可选）","葱花（可选）","猪油渣（可选）"],"amountText":"每次制作前需要确定计划做几份。一份够 1 个人吃。\n\n每份：\n\n- 米饭 200 g\n- 猪油 15 g（添加蚝油时，减少到 10 g）\n- 生抽 5 ml（添加蚝油时，减少到 3 ml）\n- 老抽 2 ml\n- 蚝油 8 g\n- 葱花 0-12 g（初始建议 5 g）\n- 猪油渣 5 g","steps":["碗底铺猪油","加入米饭","淋上酱油与蚝油","撒上葱花和猪油渣","搅拌均匀"],"tips":"- 建议搭配瘦肉和蔬菜食用来均衡营养\n- 高胆固醇，不建议经常食用\n- 参考资料：猪油拌饭 - 维基百科，自由的百科全书","kcal":420.0,"difficulty":"★"},{"id":"htc-9e09ccc87f3f13a4","name":"电饭煲三文鱼炊饭","course":"staple","category":"主食","path":"dishes/staple/电饭煲三文鱼炊饭/电饭煲三文鱼炊饭.md","ingredients":["有盐牛油","三文鱼","米","粟米（可选）","金菇（可选）","冬菇（可选）"],"amountText":"- 米 50g / 人\n- 三文鱼 300g / 人\n- 水\n- 牛油一汤匙 / 人","steps":["三文鱼去鳞，去骨","金菇、冬菇切碎","洗米三次","把三文鱼、米、牛油放入电饭煲","想口感浓厚一点，可以加多一汤匙牛油","根据电饭煲的刻度放水","把电饭煲調較至煲飯模式，等待大約 30 - 45 分鐘"],"tips":"","kcal":889.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E7%94%B5%E9%A5%AD%E7%85%B2%E4%B8%89%E6%96%87%E9%B1%BC%E7%82%8A%E9%A5%AD/%E7%94%B5%E9%A5%AD%E7%85%B2%E4%B8%89%E6%96%87%E9%B1%BC%E7%82%8A%E9%A5%AD.webp"},{"id":"htc-0492c4583aa9e288","name":"空气炸锅照烧鸡饭","course":"staple","category":"主食","path":"dishes/staple/空气炸锅照烧鸡饭/空气炸锅照烧鸡饭.md","ingredients":["丽滋饼干(Ritz crackers)","酱油","糖（白沙糖）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人吃。\n\n每份：\n\n- 鸡肉 900g\n- 酱油 100-125ml\n- 糖 60-65g\n- 白醋 30-35ml\n- 丽滋饼干（咸味曲奇可替代） 16 个(48g)\n- 鸡蛋 2 个","steps":["将酱油、糖和醋混合在一起,搅匀料汁备用","另一个碗中加入鸡肉、鸡蛋、1/2 料汁和压碎的丽滋饼干。搅拌均匀","空气炸锅用箔纸碗铺底，加入肉饼混合物，将剩余的料汁均匀的倒在上面","350°F(177°C) 炸40 分钟。最好在米饭上食用","在外观*呈金黄酥脆*后出锅，切块盛盘"],"tips":"- 米饭的做法参考电饭煲蒸米饭或煮锅蒸米饭\n- 操作时，需要注意温度以免烫伤。\n- 参考资料：库克美食教程:Air fryer Teriyaki Chicken Meatloaf","kcal":1854.0,"difficulty":"★★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E7%A9%BA%E6%B0%94%E7%82%B8%E9%94%85%E7%85%A7%E7%83%A7%E9%B8%A1%E9%A5%AD/%E7%A9%BA%E6%B0%94%E7%82%B8%E9%94%85%E7%85%A7%E7%83%A7%E9%B8%A1%E9%A5%AD.jpg"},{"id":"htc-65d4c06a5b4800be","name":"煮锅蒸米饭","course":"staple","category":"主食","path":"dishes/staple/米饭/煮锅蒸米饭.md","ingredients":["北方大米","水","厚底煮锅+严丝合缝的锅盖（制作过程中不会有大量蒸汽泄漏）"],"amountText":"- 米：100ml-200ml/人\n- 水：米的体积的 2 倍","steps":["清洗大米","将米和水加入煮锅","大火煮至水沸腾","搅拌底部防止粘黏","盖上锅盖，转小火加热 10-15 分钟（根据对软糯程度的喜好），中途切勿打开锅盖","关火，静置 5 分钟","Enjoy :)"],"tips":"腐国人研究煮米饭，好想送他们个电饭煲！","kcal":418.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E7%B1%B3%E9%A5%AD/rice_regularPot.jpeg"},{"id":"htc-cf3dabc066de2aa0","name":"电饭煲蒸米饭","course":"staple","category":"主食","path":"dishes/staple/米饭/电饭煲蒸米饭.md","ingredients":["电饭煲","江南米或北方大米","水"],"amountText":"* 一般一个人可以食用 100ml-200ml 的米。\n\n指尖量水法 （用于精准确定米水量的方法）\n\n* 江南米，米和水放在电饭煲的容器内，食指触及米时，水量能刚好没过食指的第一个指节又第二个指节 1/4 处（即大约 2.6 厘米）。\n* 北方大米，米和水放在电饭煲的容器内，食指触及米，水量能刚好没过食指的第一个指节（即大约 2 厘米处）。\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["清洗米","将米和水一起加入电饭煲中。","连接电饭煲电源，进入加热模式。等待大约 30 分钟。","待电饭煲自动进入保温模式后。","将米在电饭煲中闷 10-15 分钟。","盛出米。"],"tips":"- 技术总结\n  - 不论什么容器，水的量都是可以使用“指尖量水法”煮出好米饭。\n  - 水的多少是能够严重影响一碗好米饭的口感。\n  - 南方一般食用江南米，北方一般食用北方大米，江南米会比较细长，而北方大米会比较短且圆。\n  - 米饭不同品种的米，不同的水量会极度影响口感。\n- 更多信息请参考使用的电饭煲的说明书。","kcal":442.0,"difficulty":"★"},{"id":"htc-874ab7d67d2ecf47","name":"红芸豆拌饭","course":"staple","category":"主食","path":"dishes/staple/红芸豆拌饭.md","ingredients":["红芸豆(Kidney Beans / Rajma)","巴斯马蒂香米或普通大米","洋葱","番茄","生姜","大蒜","青辣椒","香菜","食用油或酥油","姜黄粉","红辣椒粉","香菜粉","孜然粉","印度综合香料粉(Garam Masala)","月桂叶","盐","高压锅（推荐）或普通汤锅"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2-3 个人食用。\n\n每份：\n\n**红芸豆咖喱部分：**\n\n- 干红芸豆 200g（提前浸泡 8 小时）\n- 洋葱 2 个（约 200g），切碎\n- 番茄 3 个（约 300g），切碎（或番茄酱 30ml）\n- 生姜 10g，磨碎\n- 大蒜 4 瓣（约 12g），磨碎\n- 青辣椒 1 根，切缝\n- 食用油 30ml\n- 月桂叶 2 片\n- 姜黄粉 3g\n- 红辣椒粉 5g\n- 香菜粉 5g\n- 孜然粉 3g\n- 印度综合香料粉 3g\n- 盐 6g\n- 水 600ml\n- 香菜叶 15g（装饰用）\n\n**米饭部分：**\n\n- 大米 200g\n- 水 400ml","steps":["将干红芸豆用清水浸泡至少 8 小时（过夜），浸泡后体积会膨胀约两倍","将浸泡好的红芸豆沥干","使用高压锅：放入红芸豆和 600ml 水，盖好锅盖，大火上气后转中火，压 15-20 分钟，直至*豆子用手指可轻松压碎*","使用普通锅：放入红芸豆和足量水，大火煮沸后转中火，煮 60-90 分钟，直至豆子完全软烂","煮好后保留煮豆汤水，备用","在炒锅中倒入 30ml 食用油，中火加热","放入月桂叶 2 片，炸至*散出香味*（约 10 秒）","放入切碎的洋葱，翻炒至*金棕色*（约 6-8 分钟）","加入磨碎的生姜和大蒜，翻炒 1 分钟","加入切碎的番茄，翻炒至*番茄完全软烂出油*（约 5 分钟）","加入姜黄粉 3g、红辣椒粉 5g、香菜粉 5g、孜然粉 3g、盐 6g","翻炒 2 分钟，使香料与番茄融合","将煮好的红芸豆连同汤水一起倒入锅中","加入青辣椒，搅拌均匀","大火煮沸后转小火，炖 15-20 分钟","期间用铲子背面压碎一部分豆子，使汤汁变得*浓稠*","加入印度综合香料粉 3g，搅拌均匀","关火，撒上香菜叶","将大米淘洗干净","放入电饭锅，加入 400ml 水","正常蒸煮即可","将米饭盛入盘中","将红芸豆咖喱浇在米饭上或旁边","可搭配洋葱沙拉和柠檬角"],"tips":"- 红芸豆必须煮熟透才能食用，未熟的红芸豆含有植物血凝素(Phytohaemagglutinin)，可能导致食物中毒。\n- 在印度，Rajma Chawal 被认为是最有家的味道的食物，地位类似于中国的\"红烧肉配米饭\"。\n- 如果想要更浓郁的口感，可以加入 30ml 淡奶油。\n- 剩余的红芸豆咖喱冷藏保存可达 3-4 天，味道会更好。","kcal":1842.0,"difficulty":"★★★"},{"id":"htc-00350cbfad203a1d","name":"老友猪肉粉","course":"staple","category":"主食","path":"dishes/staple/老友猪肉粉/老友猪肉粉.md","ingredients":["米粉","猪肉","酸笋","剁椒","豆豉","大蒜","料酒","生抽","白糖","米醋","盐","油","生粉","胡椒粉"],"amountText":"每份：\n\n- 米粉（250g 记得 50 度的温水泡半小时）\n- 猪肉(50g)\n- 酸笋(50g)\n- 剁椒（15g 辣椒剁完后, 个人需求适当放。 ）\n- 豆豉(30g)\n- 大蒜(10g)\n- 料酒(10-20ml)\n- 生抽(15ml)\n- 白糖（5g 如果不喜欢糖，可以考虑不放）\n- 米醋(5ml)\n- 盐(5ml)\n- 油(15ml)\n- 生粉(15ml)\n- 胡椒粉(10ml)","steps":["全部猪肉用料酒、盐、生抽、生粉、胡椒粉倒在一个碗里调味，备用","热锅不放油，下全部酸笋把水份炒干，炒干的酸笋中间留点空间","放入 10ml - 15ml 食用油与全部大蒜、 剁椒、 豆豉到炒干的酸笋中间，全部推到中间炒出香味","放入全部调味好的猪肉，持续放入 10ml 生抽炒一分钟","放入 5ml 米醋、 10ml 生抽、450ml 清水一起煮开","水煮开后，放入温水泡好的米粉，继续煮 3 分钟就可以盛盘"],"tips":"- 记得米粉必须是泡过的才好吃，没有泡过的话是很难吃的！","kcal":927.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E8%80%81%E5%8F%8B%E7%8C%AA%E8%82%89%E7%B2%89/%E8%80%81%E5%8F%8B%E7%8C%AA%E8%82%89%E7%B2%89.jpg"},{"id":"htc-617957ecce2fc981","name":"老干妈拌面","course":"staple","category":"主食","path":"dishes/staple/老干妈拌面.md","ingredients":["面","老干妈","酱油"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n* 水 1 升\n* 面量 120 克 * 份数\n* 老干妈 15ml * 份数\n* 酱油 5ml * 份数","steps":["将水倒入锅中并煮沸","将面均匀放入锅中","在煮的过程注意搅拌，避免面粘成一坨","当用筷子挑起一根面且该面能自然地从筷子上滑落时再等 30 秒关火","将面夹入碗中","按照上面的计量放入老干妈和酱油","用筷子将碗里的面、老干妈、酱油拌均匀","吃"],"tips":"","kcal":502.0,"difficulty":"★"},{"id":"htc-580927b6ab1e41c2","name":"肉蛋盖饭","course":"staple","category":"主食","path":"dishes/staple/肉蛋盖饭.md","ingredients":["米饭","鸡蛋","肉馅","老抽","生抽","醋","红葱油（可选）","葱","油","糖"],"amountText":"一份为一人餐，多人餐请等比例增加，但需要考虑锅的容量。\n\n一份：\n\n- 米饭 240g\n- 鸡蛋 4 个\n- 肉馅 300g\n- 老抽 10ml\n- 生抽 25ml\n- 醋 20ml\n- 红葱油可选 10g\n- 葱 10g\n- 油 30ml\n- 糖 15g","steps":["煮好米饭，通常使用买米赠送的量杯，一杯米 240g","锅中放油 30ml","放入肉馅，调中火煎至两面微焦","将鸡蛋打入锅中，不要打散，盖上锅盖","调一个碗汁，碗中放入计算中的对应数量的老抽，生抽，醋，糖，红葱油，搅拌均匀","打开锅盖，将碗汁倒入锅中，等待三分钟","关火，将肉蛋盖到米饭上","安全检查，开始食用盖饭"],"tips":"- 如果喜欢甜口可以增加 10g 糖\n- 请务必保证做完饭后关掉燃气设备以免发生危险","kcal":1822.0,"difficulty":"★★★"},{"id":"htc-e9ddad293a47544b","name":"茄子肉煎饼","course":"staple","category":"主食","path":"dishes/staple/茄子肉煎饼/茄子肉煎饼.md","ingredients":["米粉（指用大米研磨成的粉）","小麦粉","鸡蛋","煮熟的腊肉","茄子（买长条状的，越圆越好）","食用油","食盐"],"amountText":"制作 1 份，1 份正好够 2 个人吃。\n\n每份：\n\n* 米粉 250g\n* 面粉 50g\n* 鸡蛋 1 个\n* 煮熟的腊肉 100g\n* 茄子 1 根（约 10-15cm 长）\n* 食用油 10-15ml\n* 食盐 1-2g","steps":["将茄子去皮后切成片，将腊肉切成片，备用","依次向盆中加入 250g 米粉（大米研磨成的粉）、50g 面粉和 1 个鸡蛋","边用筷子搅拌，边加入清水（清水用于调节粘稠度），使米粉、面粉、鸡蛋混合成面糊,当面糊能够附着在茄片、肉片上而不掉落时停止加水，而后将所有茄片和肉片放入面糊中，用面糊充分包裹","平底锅加入食用油10-30ml，开小火","用筷子或勺子把裹了面糊的茄片、肉片放入锅中，先煎至两面金黄，再煎3-6分钟（煎的过程中，食用油会变少，可再添加食用油）","撒盐，翻炒均匀，起锅装盘"],"tips":"* 用小火煎","kcal":904.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E8%8C%84%E5%AD%90%E8%82%89%E7%85%8E%E9%A5%BC/%E8%8C%84%E5%AD%90%E8%82%89%E7%85%8E%E9%A5%BC.jpg"},{"id":"htc-6aa1fa07f6c9c635","name":"葱油拌面","course":"staple","category":"主食","path":"dishes/staple/葱油拌面.md","ingredients":["干面条","小葱","生抽","老抽","白糖"],"amountText":"葱油酱汁可以一次制作多份的量，分次使用。以下提供制作葱油酱汁的基础量，以及每份面条所需的葱油酱汁量。\n\n葱油酱汁基础量 （约够 3-4 份使用）：\n\n- 小葱 100 g\n- 食用油 100 ml\n- 生抽 60 ml\n- 老抽 20 ml\n- 白糖 15 g\n\n每份面条：\n\n- 干面条 80 g （约相当于 150 g 湿面条）\n- 葱油酱汁 15 ml","steps":["将 小葱 洗净，切成长段（约 5-7 cm）。葱白和葱绿可以分开。","锅中加入 100 ml 食用油，中火烧热。先放入葱白段，煸炒至微黄。","加入葱绿段，转小火，继续煸炒。","保持小火，耐心煸炒约 15-20 分钟，直至葱段变得焦黄酥脆。","将焦黄的葱段捞出（葱油保留在锅中）。","在锅中的葱油中，加入 60 ml 生抽，20 ml 老抽，15 g 白糖。小火加热并搅拌，约 1 分钟，至糖溶解，酱汁混合均匀。立即关火。将制作好的葱油酱汁倒入容器中，放凉后密封保存。","取 80 g 干面条。","锅中加入 1000 ml 饮用水，大火烧开。","放入 面条，根据面条包装说明，煮至熟透（通常 3-8 分钟，以包装说明为准）。","将 煮好的 面条 捞出，沥干水分，放入碗中。","在装有 面条 的碗中，加入 15 ml 之前做好的 葱油酱汁。","可以加入之前炸好的葱段（可选）。","用 筷子 快速搅拌均匀，即可食用。"],"tips":"- 炸葱油时，火一定要小，要有耐心，才能将葱的香味充分炸出。\n- 制作好的葱油酱汁可以冷藏保存一段时间，下次吃面时直接取用。","kcal":355.0,"difficulty":"★★"},{"id":"htc-06a218a8627c1797","name":"蒸卤面","course":"staple","category":"主食","path":"dishes/staple/蒸卤面.md","ingredients":["猪五花肉","芹菜","鲜面条（要求必须是最细的，如果附近菜市场没有，请参考制作焖面）","葱，姜，蒜","食用油（花生油最佳）","生抽，老抽，料酒，盐，五香粉","蒸锅，需带笼屉","炒锅","下列原料供有一定烹饪基础或者学有余力的同学选配","花椒","干红椒","青椒"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n- 芹菜 两根中等大小的芹菜\n- 五花肉 350g\n- 面条 500g\n- 大葱 10cm\n- 大蒜 5 瓣\n- 姜片 20g\n- 青椒 2 个\n- 干红椒 3 个\n- 花椒 20 粒\n- 盐 10g\n- 五香粉 5g\n- 生抽 15ml\n- 老抽 10ml","steps":["猪肉去皮，切成 2 cm * 6 cm * 0.5 cm 薄片备用","芹菜去叶，去掉根部 2cm，然后从中对半切开，切成 2cm 段备用","大蒜去皮切粒备用，葱切 0.2cm 薄片备用，姜切细丝备用","炒锅烧热至冒烟后，倒入 3ml 食用油滑锅后倒出底油","重新加入食用油，加入肉片，葱姜蒜，干红椒，炒 1 分钟，注意不停匀速翻炒","加入料酒，生抽，老抽，再翻炒 1 分钟","续入 500ml 热水。盖上锅盖炖煮 3 分钟","将芹菜，青椒倒入锅中，加入盐，五香粉调味，盖上锅盖继续炖煮 3 分钟 后关火","蒸锅加入 1000ml 水，烧开上汽后，将面条摊平在笼屉上放入锅中，蒸 15 分钟","面条蒸熟后取出，用筷子和无情铁手扒拉散开在案板上，室温冷却","将面条放入菜锅中搅拌，搅拌方式为一手持筷，一手持锅铲将菜翻至面条上面，以面条以全部均匀上色为搅拌完成标准","将搅拌后的面条再次放在整屉上，再次蒸 10 分钟 关火"],"tips":"- 技术总结\n  - 切割猪肉时，可以让菜市场摊贩帮忙，根据经验，请求时机把握在已切割后未付款之前成功率最高\n  - 首次做饭时可以提前备好料防止手忙脚乱，后续熟练后可以并发执行\n  - 两次蒸面条时，都要尽量的弄散开，可以避免蒸好后团在一起。面条太长时可以拽断，方便后续搅拌与盛取\n  - 取出蒸好的面条时尽量动作轻一些，避免蒸屉翻到面条触水\n  - 佐餐时啤酒更配呦！","kcal":1563.0,"difficulty":"★★★★"},{"id":"htc-d36c1927c74c7048","name":"蛋包饭","course":"staple","category":"主食","path":"dishes/staple/蛋包饭.md","ingredients":["鸡蛋（建议使用土鸡蛋，口感更香）","洋葱","胡萝卜","玉米粒","青豆（可选）","火腿肠或鸡胸肉","米饭","番茄酱","食用油（建议使用植物油）","牛奶（可选，让蛋皮更嫩）"],"amountText":"每次制作前需要确定计划做几份。一份适合 1 人食用。\n\n每份：\n\n- 鸡蛋 2 个\n- 洋葱 30g\n- 胡萝卜 30g\n- 火腿肠或鸡胸肉 50g\n- 玉米粒和青豆总共 30g\n- 米饭 200g\n- 番茄酱 20ml\n- 食用油 15ml\n- 牛奶 10ml（与鸡蛋混合）","steps":["洋葱、胡萝卜、火腿肠或鸡胸肉切成小丁，备用","热锅，锅中倒入 10ml 食用油，等待 10 秒加热","先放入洋葱丁翻炒 1 分钟，出香味后加入胡萝卜、玉米粒、青豆继续翻炒 2 分钟","加入火腿肠或鸡胸肉丁，炒至变色","加入米饭炒散后，加入番茄酱 20ml，翻炒均匀，炒饭完成，盛出备用","鸡蛋打散，加入 10ml 牛奶搅匀","锅中放入 5ml 食用油，倒入蛋液，轻晃锅底让蛋液均匀铺满锅面","用小火加热，待蛋液表面半熟状态时，将炒饭放入蛋液中央","用铲子将蛋皮折叠包住米饭，形成椭圆形状","用锅铲轻轻推至盘中，整理外形，可在表面挤上少量番茄酱装饰"],"tips":"- 炒饭用隔夜饭不易粘锅，口感更好。\n- 打蛋时加入牛奶可以让蛋皮更加嫩滑。\n- 操作蛋皮时火力需小，避免底部焦糊。\n- 如果不擅长包裹造型，也可以直接将炒饭铺盘后盖上蛋皮。","kcal":695.0,"difficulty":"★★★"},{"id":"htc-0e9866e5643e6ccd","name":"蛋炒饭","course":"staple","category":"主食","path":"dishes/staple/蛋炒饭.md","ingredients":["冷饭","鸡蛋","火腿","黄瓜","胡萝卜","油","盐","胡椒粉","生抽","香葱","灯影牛肉丝/午餐肉/腊肠/卤肉...等熟肉（备选）","准备时，米饭可以参考米饭的做法。"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1-2 个人食用\n\n总量：\n\n* 冷饭（份数*500ml）\n* 鸡蛋 （份数*1.5 // 1 向下取整）\n* 火腿（份数*2 个）\n* 黄瓜（可选，份数*30g）\n* 胡萝卜（可选，份数*30g）\n* 油（份数*12ml）\n* 盐（份数\\*4g - 份数*6g）\n* 胡椒粉（份数*8g）\n* 香葱（份数*1 颗）\n* 生抽（份数*10ml）\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["米饭提前用铲子铲成小块","火腿肠、胡萝卜、黄瓜等根据需求切片或者块状","如果家里有熟肉 准备好味道更佳","将蛋白，蛋黄分开，分别打入一个大碗里，各自搅匀。注意，不要在这一步加盐。","大火热锅，待锅里冒烟放入食用油，放入蛋白，待主体凝固后盛出备用。","如果油够，则直接放入蛋黄，如果油不够则放入食用油并等其升温到大火热锅","待主体凝固后，将火调至中小火，倒入火腿肠、熟肉，胡萝卜、黄瓜等备料、翻炒 10 秒钟（到爆香）","重新倒入蛋白，翻炒 5s 钟，迅速倒入米饭大火翻炒，为的就是每一粒饭都裹上鸡蛋。","翻炒过程中将米饭的块状捣碎、这一步过程会比较长、待米饭全部捣碎再翻炒均匀即可","调至小火、加盐、胡椒粉、生抽","进一步翻炒均匀，能看到一些米饭在锅里有“跳起来”的时候其实就已经差不多了","最后倒入香葱再翻炒 10s","关火、盛入碗中"],"tips":"* 技术总结\n  - 使用隔夜的冷饭炒饭最佳，没有冷饭的同学也可以现煮（可以使用冰箱立马给米饭降温），不过要做到“粒粒分明”的口感就需要炒更久。\n  - 炒饭要做到“粒粒分明”其实就是要将饭炒干。为什么要用隔夜的冷饭是因为隔夜已经流失了一定的水分。","kcal":853.0,"difficulty":"★★★"},{"id":"htc-031354976c677d08","name":"螺蛳粉","course":"staple","category":"主食","path":"dishes/staple/螺蛳粉.md","ingredients":["> 出于家常菜考虑，从螺蛳，酸笋等工序开始制作螺蛳粉并不现实，因此本食谱基于袋装螺蛳粉实现。","袋装螺蛳粉一包，其中应该包含：\n米粉\n螺蛳肉包（可能放在配料包中）\n汤料包\n酸笋包、花生包、豆皮包、木耳包等配料包\n醋包、辣椒油等调味包"],"amountText":"- 根据个人经验，一包袋装螺蛳粉足够一人一餐食（虽然看着很大包）\n- 水 1L","steps":["锅中加水，将水烧开","下米粉，煮 3-5 分钟，期间用筷子搅拌，防止米粉粘在一起","下汤料包，按个人口味添加","下一部分配料包，如木耳，花生，螺蛳（这部分配料需要煮一会才入味）","下调味包，按个人口味添加","搅拌后捞出，放入碗中","下剩下的配料包，如酸笋，豆皮（这部分配料不适合被汤泡太久）","享用美食"],"tips":"- 如果想要更有嚼劲的粉，可以缩短第二步煮粉的时间\n- 如果想在螺蛳粉中添加炸蛋，请参考炸蛋的教程\n- 配料的选择请依照个人口味","kcal":1109.0,"difficulty":"★"},{"id":"htc-49e4e1e85bbfe8f8","name":"西红柿鸡蛋挂面","course":"staple","category":"主食","path":"dishes/staple/西红柿鸡蛋挂面/西红柿鸡蛋挂面.md","ingredients":["挂面或者鲜面条也行","西红柿一个","盐","鸡蛋","葱","酱油、蚝油或者鸡精","白砂糖（中和西红柿的酸味，西红柿如果不酸就不用加）","青椒（非线椒）","香油"],"amountText":"每次制作前需要确定计划做几份。如下分量正好够 1 个人食用\n\n总量：\n\n- 挂面 1 把（根据食量来）50-100g\n- 西红柿 1 个大概 200g 吧。\n- 鸡蛋 1~2 个\n- 盐 5g\n- 蚝油 5g 或鸡精 3g\n- 白砂糖 2g\n- 酱油 5-8g\n- 食用油的用量为 20g\n- 香油 5g","steps":["食材预处理很重要，无论做什么菜提前进行处理，在菜肴制作过程中才不会慌乱，并且制作是个很舒心的过程，这……可能就是为什么后厨需要一个单独的打荷岗位吧","小葱洗净并切成葱花","西红柿切块儿，如果不太会切建议先百度一下~","青椒切成菱形块","生鸡蛋打入一个小碗并打散，如果鸡蛋有点腥味可以加 2g 白醋去腥","起锅烧热，倒入 15~20g 食用油，鸡蛋炒嫩滑就得多一点油，同时为后面煸炒西红柿留一些底油","待油温到七成热时（手掌隔大概 10cm，能感觉到热），倒入蛋液快速划散","鸡蛋滑到凝固后，一点不会有蛋液了后倒入小碗备用，此处留一些底油","> 鸡蛋没有拍照用网图来代替吧","锅中留底油后先加入葱白、蒜末炒香","加入西红柿块、青椒，待西红柿炒出一点汁水","此时速速加入 5g 酱油和 2g 白砂糖","翻炒十几秒后加入一碗清水（刚刚好即将没过西红柿即可）","煮沸后加入炒好的鸡蛋，加入蚝油 5g 或者 2g 鸡精用于提鲜","中小火收汁，期间要搅拌防止粘锅，收汁到下图后加一点葱花（剩下的葱绿部分）和香油（不加也可以），臊子制作完成","可以不用洗锅，直接加清水 500ml","煮沸加入挂面，挂面煮软后加入 100ml 清水","再次煮沸后，若面条飘起来了，再加入 100ml 清水","煮沸后看面条两侧是否呈透明状，透明状则熟了","捞面到臊子碗中，拌面即可啦~"],"tips":"- 鸡蛋蛋液中可以加入 2g 黑胡椒味道更好\n- 熬臊子过程中加入 2g 白胡椒粉提升香辛口味\n- 煮面条如果一次性煮熟也可以，多次加水是为了让面条口感劲道，面条不粘黏，技巧在于煮沸就加冷水，循环往复两三次即可","kcal":654.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E8%A5%BF%E7%BA%A2%E6%9F%BF%E9%B8%A1%E8%9B%8B%E6%8C%82%E9%9D%A2/food.jpg"},{"id":"htc-ff9dea4298f08dcd","name":"豆角焖面","course":"staple","category":"主食","path":"dishes/staple/豆角焖面/豆角焖面.md","ingredients":["鲜面条（韭叶 or 二细<解释见最下方 关于面条粗细区别一栏）","肉（最好为五花肉）","盐","豆角","鸡精","耗油","味精","十三香","生抽","老抽","葱","蒜头","姜","热水","菜刀"],"amountText":"下面的量是仅仅 1 够一个人一餐的主食的量！请针对实际调整用料的量！\n\n* 鲜面条 300g。\n* 肉 100g。\n* 豆角 150g。\n* 盐的用量为：2g。\n* 食用油的用量为 10 - 18 ml。\n* 鸡精的用量为：2g。\n* 生抽的用量为：10ml。\n* 耗油的用量为：5g。\n* 十三香的用量为：1g。\n* 老抽的用量为：5ml。\n* 味精的用量为：1g。\n* 热水的用量为：150ml。\n* 葱 10g。\n* 姜 5g。\n* 蒜 10g。\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["将豆角切成 5cm - 6cm 的小段。","将葱切成 1cm - 2cm 小段。","将姜切成 1mm x 1mm x 3cm 的长条","将蒜放在砧板上拍碎，切成 1mm 的粒度。","将五花肉切成 2mm 厚度的肉片。","首先将锅烧热，烧去锅内全部水汽，手放过内距离锅底 10cm 处，感觉明显有些许烤手。","加入上述定量的食用油，手持锅柄，离灶 5cm 处，摇晃锅，使食用油充分挂满锅的三分之二（自下而上）。","> ps：不粘锅请忽略上述操作，静待3-5秒油热即可。","放入全部的姜和全部的葱段，翻炒爆香 5 秒（注意！此时有油飞溅的危险，建议带上手套或做好防护措施）。","放入全部的肉片，放入以后不着急饭锅，静置 5 秒后，再翻炒，使所有的肉都裹满食用油。","不断翻炒肉片，待到全部肉片都已经变色，沿锅边均匀淋如准备好的生抽，翻炒均匀。","依次加入准备好的盐、老抽、耗油、十三香、鸡精以及全部准备好的豆角，翻炒 2 分钟。","加入准备好的热水。","水开使用勺子舀出锅内 2 分之一菜汤（注意！不要将菜舀出）。","将所有面条平铺在菜的上方。","盖上锅盖，中火焖 5 分钟。","打开锅盖，将舀出的菜汤使用勺子，以每次一勺的量，均匀撒在面条上。","盖上锅盖，中火焖 3 分钟。","打开锅盖，将所有的蒜、味精均匀撒入。","> ps：此时锅内可能还有水，如果想吃湿一点的请关火，否则不用关火。","使用筷子不断翻炒，将菜与肉均匀搅拌。","关火"],"tips":"面条的粗细区别\n\n* 毛细（顾名思义，就像头发，其实就有点像细粉丝那样细）\n* 细（这个比毛细粗点，跟香头一样）\n* 二细（有点像一般的炒面条那样粗）\n* 三细（比二细稍微粗点，吃起来像吃粗粉条，不过面如果拉的比较劲道的话，这个嚼起来感觉很有味）\n* 韭叶（这鸡就像韭菜叶子一样宽）\n* 大宽（就像吃麻辣烫的那个宽粉一样）","kcal":1386.0,"difficulty":"★★★"},{"id":"htc-c638d9f85df8f09c","name":"酱拌荞麦面","course":"staple","category":"主食","path":"dishes/staple/酱拌荞麦面/酱拌荞麦面.md","ingredients":["荞麦面","黄瓜","红萝卜","老干妈"],"amountText":"每份：\n\n* 荞麦面 100 g\n* 黄瓜 0.5 根\n* 红萝卜 0.5 根\n* 老干妈 20 ml","steps":["荞麦面下冷水煮熟，8-10 分钟 后捞出沥干备用","黄瓜、萝卜 切成小条","将荞麦面、黄瓜、萝卜放入盘子，放上老干妈，搅拌"],"tips":"* 荞麦面沥干后可以放冰箱冰镇后口感更佳\n* 配料可以根据个人喜好选择其他，例如虾仁、肉沫等\n* 酱料可以根据个人喜欢选择其他，例如花生酱、芝麻酱等\n* 荞麦面跟其他面条热量几乎一致，所以不适合作为减脂的主食","kcal":475.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E9%85%B1%E6%8B%8C%E8%8D%9E%E9%BA%A6%E9%9D%A2/1.jpeg"},{"id":"htc-ecbf1bf555cf90ed","name":"酸辣蕨根粉","course":"staple","category":"主食","path":"dishes/staple/酸辣蕨根粉.md","ingredients":["蕨根粉","油泼辣子","酱油","香醋","小米辣（可选）","蒜（可选）","葱（可选）","盐","糖","一口有点深度的锅"],"amountText":"每份：\n\n* 酱油 : 醋 : 油泼辣子 = 3 : 2 : 2 （酱料具体量根据蕨根粉多少决定，这个比例仅为保证口味的方向不出错）\n* 如果觉得酱料较为清淡，可以加入 2 至 5 克盐\n* 如果想要酱料鲜一些，可以加入 2 克糖","steps":["锅中加入约为深度 3/5 的水，烧开","水沸腾后加入蕨根粉，中小火煮 8 分钟","出锅","根据配比，加入酱油、醋、油泼辣子","用筷子蘸取，尝一口","如果觉得此时酱油味稍浓，加入准备好的盐","如果觉得此时不够鲜，加入准备好的糖","充分搅拌至大部分颗粒状调料溶解","取一个碗","加入上一步调制的酱料","将蕨根粉过冷水后放入酱料中","充分搅拌","将准备的葱、蒜、小米辣切碎后撒在粉上","完成啦(｡･∀･)ﾉﾞ"],"tips":"* 葱姜蒜为附加调料，加入可以增添风味，不加也并无大碍\n* 糖和盐根据个人口味，需要加入的具体量不同，请酌情加入\n* 建议使用碗作为最终装盘餐具，因为使用盘子会使吃粉变得困难一些\n* 整体口味偏辣，如果不能吃辣请减少油泼辣子的量并且不加入小米辣","kcal":318.0,"difficulty":"★★"},{"id":"htc-4de3928e6efae0e0","name":"醪糟小汤圆","course":"staple","category":"主食","path":"dishes/staple/醪糟小汤圆.md","ingredients":["小汤圆","醪糟","白糖","枸杞（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1-2 个人食用\n\n总量：\n\n* 水 300 毫升 * 份数\n* 小汤圆 250 克 * 份数\n* 醪糟 50 克 * 份数\n* 枸杞 5 颗 * 份数\n* 白糖","steps":["将水倒入锅中并煮沸","放入小汤圆煮 8 分钟","放入醪糟和枸杞再煮 2 分钟","盛入碗中根据个人口味加入白糖并搅拌均匀","吃"],"tips":"* 白糖的用量根据个人口味更改\n* 若喜欢更浓的口感可以减少 100 毫升内的水\n* 若喜欢软点的枸杞口感，可以将枸杞和小汤圆同时煮","kcal":957.0,"difficulty":"★★"},{"id":"htc-9835d25396e15856","name":"陕西油泼面","course":"staple","category":"主食","path":"dishes/staple/陕西油泼面/陕西油泼面.md","ingredients":["鲜面条（扯面尤佳）","盐","葱","蒜","干辣椒面（或秦椒面）","食用油","生抽","香醋","青菜（油菜或菠菜均可）","锅"],"amountText":"男生一般 4 根，女生 3 根即可，量大者可适当增加\n\n- 盐 2g\n- 葱 1 根\n- 大蒜 3 瓣\n- 干辣椒面 15g\n- 食用油 50ml\n- 生抽 10ml\n- 香醋 5ml\n- 青菜 50g\n- 豆芽 50g（选配）","steps":["扯面的话，用擀面杖（没有擀面杖，用手也行）上下两边轻压，两手拽住左侧和右侧两端，轻轻拉开","葱切成葱花，蒜切成蒜末备用","青菜洗净，豆芽洗净备用（如使用）","锅中加入足量清水，大火烧开后加入 1g 盐","放入面条，用筷子轻轻搅动防止粘连，煮至面条浮起后再煮 1-2 分钟","在煮面的最后 1 分钟，放入青菜和豆芽焯水","将煮好的面条和青菜、豆芽捞出，沥干水分后放入碗中","在面条上依次加入生抽、香醋、葱花、蒜末和干辣椒面, 也可放点芝麻","炒锅中倒入食用油，同时放入花椒、八角、桂皮、香叶（如使用），小火炸出香味后捞出香料","待油温升至七成热（微微冒烟）时，迅速均匀地泼在碗中的干辣椒面上，听到“滋啦”声即可","用筷子将所有调料和面条充分拌匀即可食用"],"tips":"- 技术总结\n  - 辣椒面的选择很关键，建议使用陕西秦椒面，香而不辣; 陕西八大怪之一: 油泼辣子一道菜😂\n  - 泼油的油温是成败关键，油温过低辣椒不香，油温过高容易糊\n  - 喜欢吃肉的可以加入肉末做成肉臊子油泼面\n  - 传统陕西油泼面讲究“一青二白三红四绿”，即面条、蒜末、辣椒、葱花的颜色搭配\n\n成品","kcal":771.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E9%99%95%E8%A5%BF%E6%B2%B9%E6%B3%BC%E9%9D%A2/chemian.png"},{"id":"htc-c5e2191c72cc18cf","name":"韩式拌饭","course":"staple","category":"主食","path":"dishes/staple/韩式拌饭/韩式拌饭.md","ingredients":["米饭","鸡蛋","火锅牛肉卷","豆芽","蘑菇","胡萝卜","西葫芦","韩式辣酱","雪碧","芝麻","芝麻油"],"amountText":"每份：\n\n- 米饭 1 碗 (400g)\n- 鸡蛋 1 颗\n- 火锅牛肉卷 6 卷 60g\n- 豆芽 1 把 80g\n- 蘑菇 50g\n- 胡萝卜 1/4 根\n- 西葫芦 50g\n- 韩式辣酱 25ml\n- 雪碧  2 瓶盖, 20ml\n- 芝麻 10g\n- 芝麻油 20ml\n- 生抽 15ml","steps":["蔬菜清洗 切丝 放锅中翻炒 食材变软 便可称出","煮水 等沸腾时 焯牛肉卷 只需煮熟 大概三分钟即可捞出","煎溏心蛋","将米饭放在一个碗里 然后倒扣在大碗","将准备好的蔬菜和肉卷依次绕圈放在米饭上面 将煎蛋放中间","备酱汁\n10ml 韩式辣酱（甜辣口）+ 5ml 生抽 + 两瓶盖雪碧（减肥的话 可以放无糖雪碧）+ 10g 芝麻 + 5ml 芝麻油\n搅拌上述酱汁，可以再加生抽和盐","将备好的酱汁倒在摆好盘的碗中"],"tips":"- 这是道非常简单的菜 过程会比较繁琐 但当将菜肉米饭酱汁搅拌起来吃会很满足\n- 如果对外观有一定要求 可以用砂锅代替普通碗","kcal":1080.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E9%9F%A9%E5%BC%8F%E6%8B%8C%E9%A5%AD/%E9%9F%A9%E5%BC%8F%E6%8B%8C%E9%A5%AD.png"},{"id":"htc-b8edc500b99e3e9c","name":"韭菜盒子","course":"staple","category":"主食","path":"dishes/staple/韭菜盒子.md","ingredients":["韭菜","虾仁","鸡蛋","香油","盐","面粉"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 韭菜 500g\n- 虾仁 100g\n- 鸡蛋 3 枚\n- 香油 10ml\n- 盐 5g\n- 面粉 250g","steps":["将面粉放入大碗中，加入水，搅拌成光滑的面团，静置 30 分钟。","韭菜洗净切碎，加入打散的鸡蛋、5g 盐，搅拌均匀。","将面团分成小剂子，擀成薄圆饼，包入韭菜、虾仁、鸡蛋液。","热锅，加入食用油，放入包好的韭菜盒子，煎至两面金黄，约 3-4 分钟。","盛盘，稍凉后即可享用。"],"tips":"- 制作时可根据个人口味添加豆腐干等配料。\n- 注意煎制时火候，避免外焦内生。","kcal":794.0,"difficulty":"★★★"},{"id":"htc-8deffad10bd66074","name":"鲜肉烧卖","course":"staple","category":"主食","path":"dishes/staple/鲜肉烧卖.md","ingredients":["烧卖皮","猪肉末（肥瘦 3:7，如果想做低脂版本，用猪里脊肉或猪前腿肉）","生姜末","葱末（只用绿色部分）","生抽","料酒","盐","糖（可选）","白胡椒粉（可选）","芝麻油","高汤或浓汤宝","冬笋（可选）","皮冻（可选但推荐）","香菇（或干香菇泡发，可选）","虾仁（可选）","猪油（或鸡油）（低脂版本）","复配食品增稠剂（κ-卡拉胶 45%、瓜尔胶 35%、氯化钾 20%）（或玉米淀粉）（低脂版本）","蒸笼垫（推荐顺序为刷油竹垫、草垫、粽叶、带孔硅油纸，传统上用草垫，现在更多用带孔硅油纸）"],"amountText":"每次制作前需要确定计划做几份。一份够 2-3 个人吃。\n\n每份：\n\n- 烧卖皮 240-465 g（约 24-31 张，建议用每张 10g 的烧卖皮 30 张）\n- 猪肉末 300 g（低脂版本用猪里脊或猪前腿肉 280 g）\n- 生姜末 5-10 g\n- 葱末 10-20 g\n- 生抽 15 mL\n- 料酒 10 mL\n- 盐 3-5 g（如果使用浓汤宝，减少 3 g）\n- 糖 2-3 g\n- 白胡椒粉 2 g\n- 芝麻油 5 mL\n- 高汤 30 mL\n- 浓汤宝 6 g（建议家乐牌，约 1/8 块）\n- 冬笋 50 g\n- 皮冻 100 g\n- 香菇 75 g（或干香菇 30 g 泡发）\n- 虾仁 100-200 g（约 20-25 个）\n- 复配食品增稠剂 1.2 g（或玉米淀粉 2 g）\n- 猪油（或鸡油）15 g","steps":["（低脂版本）取 10 mL 冷水，加入复配食品增稠剂，调成糊糊","（低脂版本）加入 25 mL 开水，搅拌至半透明凝胶","（低脂版本）冷却后混入 280 g 纯瘦肉糜 + 15 g 融化猪油（或鸡油）","将猪肉末与生姜末、葱末混合，加入酱油、料酒、盐、糖、白胡椒粉，顺一个方向搅拌上劲","如果使用浓汤宝，取浓汤宝块加入 15 mL 热水混合，搅拌至乳浊液完全分散，再加入 15 mL 常温水","慢慢加入水或高汤，继续搅拌，直到馅料吸收水分，变得粘稠，如果觉得肉馅太稠，补 5 mL 水继续搅拌","加入可选配料（冬笋、皮冻、香菇），最后淋上芝麻油，拌匀。冷藏 30 分钟，让味道融合","取一张烧卖皮，放上约 20-25 g 馅料（别太贪心，否则包不住）","用虎口轻轻收拢皮子边缘，形成“花瓶”状，顶部留开口","用手指轻轻压实底部，确保站立稳定","如果要加虾仁，在顶部加一颗虾仁","重复包烧卖的步骤，直到包好","放在蒸笼里，间隔开，避免粘连","大火蒸 8-10 分钟即可"],"tips":"- 烧卖中的脂肪主要来自肥肉，低脂版本中的肥肉被移除后为保证口感需要使用少量动物油来补偿\n- 如果没有烧卖皮，可用大馄饨皮，或者饺子皮擀薄\n- 皮的直径在 8-10 cm 之间，每张皮重约 10-15g，皮和馅的比例控制在 1:2 - 1:2.5\n- 绞肉机建议用中档，这样肉末不会太细（像糊糊）也不会太粗（像碎块），保持适中纹理，让馅料口感 Q 弹\n- 使用姜末 5 g，葱末 10 g 不容易掩盖鲜肉的味道；姜末 10 g，葱末 20 g 有点像饺子馅\n- 包烧卖的时候在虎口抹点油，收口不会粘手\n- 蒸的时候记得水开了再上笼，这样皮子不会塌掉\n- 做多了可 -18 ℃ 冷冻保存，冷冻保存的需要蒸 12-15 分钟\n- 蘸上玫瑰米醋更好吃，也可以根据口味配上桐乡辣酱、油泼辣子、生抽、姜丝\n- 参考资料：【鲜肉烧麦的做法步骤图，鲜肉烧麦怎么做好吃】小什么l_下厨房","kcal":1485.0,"difficulty":"★★★★"},{"id":"htc-c3250cf8bae4fdf3","name":"鲣鱼海苔玉米饭","course":"staple","category":"主食","path":"dishes/staple/鲣鱼海苔玉米饭/鲣鱼海苔玉米饭.md","ingredients":["必备：东北米（金龙鱼 30 元 5kg 的就行，推荐使用米家 IH 电饭煲煮，教程用的是米家小饭煲，不推荐使用高压锅煮饭）","必备：鲣鱼海苔碎（JD 和淘宝都有，可以搜索：日式拌饭料）","必备：玉米粒（淘宝搜索：玉米粒 即食）"],"amountText":"- 鲣鱼海苔碎 20g\n- 玉米粒 80g/袋","steps":["盛好米饭，放入玉米粒拌好","放入鲣鱼海苔碎"],"tips":"- 使用米家小饭煲煮东北米的话，水没过米 3 毫米就行，太多水煮出来不是一粒一粒的饭","kcal":383.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/staple/%E9%B2%A3%E9%B1%BC%E6%B5%B7%E8%8B%94%E7%8E%89%E7%B1%B3%E9%A5%AD/%E7%B1%B3%E9%A5%AD.jpg"},{"id":"htc-343910aaf7673e11","name":"鹰嘴豆炸饼","course":"staple","category":"主食","path":"dishes/staple/鹰嘴豆炸饼.md","ingredients":["鹰嘴豆（干）","中筋面粉","酸奶","洋葱","番茄","生姜","大蒜","青辣椒","香菜","红茶包（用于鹰嘴豆上色）","食用油","姜黄粉","红辣椒粉","香菜粉","孜然粉","印度综合香料粉(Garam Masala)","石榴粉(Amchur/Anardana)— 可用柠檬汁替代","盐","小苏打","深锅（炸饼用）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2-3 个人食用。\n\n每份：\n\n**鹰嘴豆咖喱(Chole)部分：**\n\n- 干鹰嘴豆 200g（提前浸泡 8 小时）\n- 洋葱 2 个（约 200g），切碎\n- 番茄 3 个（约 300g），切碎\n- 生姜 10g，磨碎\n- 大蒜 4 瓣（约 12g），磨碎\n- 青辣椒 2 根，切缝\n- 食用油 30ml\n- 红茶包 1 个\n- 姜黄粉 3g\n- 红辣椒粉 5g\n- 香菜粉 8g\n- 孜然粉 5g\n- 印度综合香料粉 5g\n- 石榴粉 3g（或柠檬汁 15ml）\n- 盐 6g\n- 水 500ml\n\n**炸饼(Bhature)部分：**\n\n- 中筋面粉 250g\n- 酸奶 60ml\n- 食用油 15ml（和面用）\n- 小苏打 2g\n- 盐 3g\n- 温水 约 60ml\n- 食用油 500ml（炸饼用）","steps":["将干鹰嘴豆用清水浸泡过夜（至少 8 小时），浸泡后体积会膨胀至约两倍","将浸泡好的鹰嘴豆沥干水分","放入锅中，加入 500ml 水和 1 个红茶包（用于上色）","大火煮沸后转中火，煮 25-30 分钟，直至*鹰嘴豆用手指可以轻松压碎*","取出红茶包，保留煮豆的汤水，备用","在炒锅中倒入 30ml 食用油，中火加热","放入切碎的洋葱，翻炒至*金棕色*（约 6-8 分钟）","加入磨碎的生姜和大蒜，翻炒 1 分钟","加入切碎的番茄，翻炒至*番茄完全软烂出油*（约 5 分钟）","加入姜黄粉 3g、红辣椒粉 5g、香菜粉 8g、孜然粉 5g、盐 6g","翻炒 2 分钟，使香料充分释放香味","将煮好的鹰嘴豆连同汤水一起倒入锅中","加入青辣椒，搅拌均匀","大火煮沸后转小火，炖 15-20 分钟，期间可用铲子背面压碎一些鹰嘴豆使汤汁变稠","加入印度综合香料粉 5g 和石榴粉 3g（或柠檬汁 15ml）","搅拌均匀后关火，备用","在大碗中混合中筋面粉 250g、小苏打 2g、盐 3g","加入酸奶 60ml 和食用油 15ml","逐渐加入温水，边加边揉，揉成*光滑柔软*的面团（面团应比普通面团稍软）","用湿布盖住面团，静置 30 分钟","将面团分成 8 个等大的小剂子","取一个剂子，手上沾少量油，擀成直径约 15cm、厚度约 3mm 的圆形面饼","在深锅中倒入 500ml 食用油，中大火加热至油温约 180°C","将面饼轻轻滑入热油中，用漏勺轻轻按压面饼使其*膨胀鼓起*","炸 1-2 分钟，翻面炸至*两面金黄*","捞出，用厨房纸吸去多余油分","将鹰嘴豆咖喱重新加热","炸饼趁热上桌，搭配鹰嘴豆咖喱食用","可搭配切片洋葱、青辣椒和柠檬角"],"tips":"- 鹰嘴豆提前浸泡是必须步骤，不泡的话煮不软。如果时间紧迫，可以用高压锅将未泡的鹰嘴豆压 20 分钟。\n- 红茶包的作用是给鹰嘴豆上色，使其呈现深棕色。这是印度餐厅的秘诀。\n- 炸饼面团中的酸奶和小苏打是其松软蓬松的关键。面团不宜太硬。\n- 这道菜在印度是国民级的早午餐，从路边摊到高档餐厅都有供应。在中国的印度餐厅中通常被称为\"鹰嘴豆咖喱配炸饼\"。","kcal":1098.0,"difficulty":"★★★★"},{"id":"htc-e5f0719e22719962","name":"麻油拌面","course":"staple","category":"主食","path":"dishes/staple/麻油拌面.md","ingredients":["风干快熟面/任何牌子的快熟面（不需要调味料）","麻油","胡椒粉","老抽","盐"],"amountText":"每份：\n\n* 水 1 升\n* 快熟面 1 块\n* 麻油 15ml\n* 老抽 10 克\n* 盐 30 克（可选，这 30g 盐不会被全部食用）\n* 胡椒粉 10 克\n* 生抽 5 克（可选）","steps":["将水倒入锅中并煮沸 （喜欢吃 q 弹面的同学，可在水里加入 30 克盐，用盐水煮出来的面会比较 q 弹）","将快熟面放入锅中 3 分钟（也可参考当下品牌快熟面的烹饪时间）","当面开始散了可以开始搅拌，让面受热均匀","将水滤干把面倒入碗中","按照上面的计量放入麻油，老抽，胡椒粉，生抽（可选）","筷子搅拌均匀","一道简单即省钱的懒人麻油拌面就完成啦"],"tips":"","kcal":451.0,"difficulty":"★"},{"id":"htc-163edd1cb5ff4c8b","name":"麻辣减脂荞麦面","course":"staple","category":"主食","path":"dishes/staple/麻辣减脂荞麦面.md","ingredients":["调味料：火锅底料、花生酱、全脂牛奶、生抽、辣椒油、醋、花椒油","原料：半干荞麦面、娃娃菜、生菜","洗菜盆、直径 18cm 的小锅","> 建议购买方案：","> 荞麦面：pdd买食尚烩荞麦面，一包400g，价格4.9元，可以做4份","> 火锅底料：某宝小龙坎传统清油火锅底料味道最佳，29.8元一包，可以做20份","> 花生酱：pdd莺歌花生酱 24.8元两瓶，可以做68份","> 花椒油：pdd五丰黎红花椒油400ml,32元两瓶，可以做80份","> 其他：随便，不会影响到口味"],"amountText":"每份：\n\n- 半干荞麦面 100g\n- 娃娃菜 8 片（共 150g）\n- 生菜 6 片（共 80g）\n- 火锅底料 25g\n- 花生酱 15g\n- 全脂牛奶 150ml\n- 生抽 6ml\n- 辣椒油 10ml\n- 醋 20ml\n- 花椒油 10ml\n- 水 500ml","steps":["娃娃菜、生菜洗好，备用","锅内倒入 500ml 水，开大火，将荞麦面和娃娃菜放进去，等待水沸腾","水沸腾后，转小火，加入火锅底料、花生酱、牛奶、生抽、辣椒油，水开后煮 5 分钟","加入生菜，再煮 2 分钟","加入醋、花椒油，关火，直接端着小锅开吃。"],"tips":"* 一定要选半干荞麦面，口感最好\n* 可以随意添加其他东西，比如火锅丸、蛋饺等\n* 火锅底料、花生酱、牛奶一定要加，口味三大巨头\n* 如果不能吃酸，可以不加醋","kcal":790.0,"difficulty":"★★"},{"id":"htc-a05b627440bbbb05","name":"上汤娃娃菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/上汤娃娃菜/上汤娃娃菜.md","ingredients":["娃娃菜","皮蛋","午餐肉（火腿肠）","葱","姜","蒜","盐","糖","淀粉"],"amountText":"注意，这道菜仅有足够 2-4 人食用的版本。\n\n- 娃娃菜 700g\n- 金针菇 10g（看个人喜好, 不喜欢 see you tomorrow 的就不放 😂）\n- 皮蛋 一个（没有也可以不放）\n- 午餐肉（火腿肠都可以替代）","steps":["娃娃菜洗净, 竖着切开切成段。","葱 3g 切 小段。蒜 10g 切片。姜 10g 切小片。","皮蛋切成丁, 火腿肠或者午餐肉切成丁（1cm 大小的丁）","金针菇洗净撕开","烧热水娃娃菜放进去十秒钟出一下水捞出。","热锅凉油, 加热锅倒入油过一遍就倒出来, 重新倒入一点油。","调至小火加入葱姜蒜，煎炒出香味即可。","加入适 300g 清水（水量没过娃娃菜即可）, 放入娃娃菜, 金针菇, 午餐肉","加入调味料蚝油、糖、盐、味精烧开。","煮 3 分钟, 煮开后开始装盘, 盛出娃娃菜后皮蛋放在上面把汤汁浇上去就可以了","拍照技术有限, 味道还是很不错的"],"tips":"","kcal":158.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E4%B8%8A%E6%B1%A4%E5%A8%83%E5%A8%83%E8%8F%9C/%E4%B8%8A%E6%B1%A4%E5%A8%83%E5%A8%83%E8%8F%9C.png"},{"id":"htc-e9b1f03369e37ab3","name":"乾隆白菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/乾隆白菜/乾隆白菜.md","ingredients":["大白菜（取黄心嫩叶，冬季黄心白菜最佳）","芝麻酱","陈醋（推荐镇江香醋或山西老陈醋）","白糖","香油","熟白芝麻（可选，用于点缀）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 大白菜嫩叶 300g\n- 芝麻酱 30g（约 2 汤匙）\n- 陈醋 45ml（约 3 汤匙，醋与麻酱比例约 3:2）\n- 白糖 5g（约 1 茶匙）\n- 香油 5ml\n- 食盐 1g\n- 熟白芝麻 3g（可选）","steps":["大白菜只取内部嫩叶（黄色部分），去除菜帮，用手撕成半个巴掌大的块，不要用刀切（手撕截面粗糙更易挂酱）","将撕好的白菜叶冲洗干净，充分控干水分，水分残留会导致酱汁无法挂附","碗中加入 30g 芝麻酱，先加入 45ml 陈醋，沿同一方向搅拌，将麻酱慢慢稀释开，直至*成细线状滴落*为止（切勿来回搅拌，会导致芝麻酱\"走油\"）","向麻酱汁中加入 5g 白糖，搅拌均匀；再加入 1g 食盐，搅拌均匀；最后加入 5ml 香油，搅拌均匀（各调料需分次加入并分别搅拌，边加边感受稀稠度）","将调好的麻酱汁均匀淋在白菜叶上，用手轻轻抓拌，使每片菜叶都裹上酱汁","撒上熟白芝麻，装盘即可食用；若时间充裕，可静置 5 分钟待其入味后再食用"],"tips":"- 白菜控水是关键，越干越好；湿菜叶挂不住麻酱，整道菜口味会被稀释。\n- 调麻酱汁时必须先用醋\"解\"酱，再依次加入其他调料，切勿一次全部倒入。\n- 陈醋优先选用镇江香醋，颜色与酸香均最为适宜；不建议使用米醋（太淡）或白醋（色浅且味薄）。\n- 本配方为醋糖版，如希望口味更醇厚圆润，可将白糖的一半替换为蜂蜜。","kcal":150.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E4%B9%BE%E9%9A%86%E7%99%BD%E8%8F%9C/%E4%B9%BE%E9%9A%86%E7%99%BD%E8%8F%9C.jpg"},{"id":"htc-9d5b2964d96ab532","name":"凉拌木耳","course":"veg","category":"素菜","path":"dishes/vegetable_dish/凉拌木耳/凉拌木耳.md","ingredients":["干木耳 （湿木耳也可，但不能太久之前泡发的，必须是新鲜的湿木耳）","蒜瓣","白糖","小米辣","盐","香油","生抽","醋","芥末 （可以不用）"],"amountText":"每份（1 人量）:\n\n* 干木耳: 20g / 湿木耳: 120g\n* 蒜瓣: 2-3 个\n* 小米辣: 2 个\n* 盐: 2 g\n* 糖: 5-10g（依个人口味）\n* 生抽: 15ml\n* 醋: 15ml\n* 香油: 5ml\n* 芥末: （约 2cm）","steps":["泡发干木耳, 水量约为 400ml, 泡发约 45 分钟。 （湿木耳跳过此步骤）","将泡发好的木耳, 进行去根处理（如图 4, 5, 6）, 并彻底洗净。","起锅烧水，水开后放入木耳, 大火煮 1.5-2 分钟。","将蒜瓣、小米辣切碎放入碗中 （可选取中大碗）, 并依次加入盐、糖、生抽、醋、香油、芥末, 用量如上。","木耳盛出后沥水, 放入上一步碗中。","搅拌充分，端盘。"],"tips":"* 调味品的数量可以根据个人口味进行调整, 如果不喜欢芥末, 可以不加入。\n* 等木耳冷却入味后口味更佳, 约 15 分钟。","kcal":129.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E5%87%89%E6%8B%8C%E6%9C%A8%E8%80%B3/1.jpg"},{"id":"htc-9fa6e69063175a41","name":"凉拌油麦菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/凉拌油麦菜.md","ingredients":["油麦菜","芝麻酱","酱油","醋","蚝油","白糖","香油","蒜","盐"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1-2 个人食用\n\n总量：\n\n* 1 颗 油麦菜（约 200g） * 份数\n* 15ml 醋 * 份数\n* 5ml 酱油 * 份数\n* 10ml 芝麻酱 * 份数\n* 5ml 香油 * 份数\n* 5g 糖 * 份数\n* 10ml 蚝油 * 份数\n* 两**头**蒜 * 份数","steps":["蒜拍碎切末","醋，酱油，芝麻酱，香油，糖，蚝油，蒜末放到碗里搅拌均匀","油麦菜切段，每段不超过 4cm","油麦菜放到一个大点的盆里，倒入上述碗中酱料，充分搅拌均匀."],"tips":"* 芝麻酱可以用花生酱代替\n* 芝麻酱一定要和油麦菜混合均匀才更好吃.","kcal":191.0,"difficulty":"★"},{"id":"htc-fc120554b9fc57fb","name":"凉拌莴笋","course":"veg","category":"素菜","path":"dishes/vegetable_dish/凉拌莴笋/凉拌莴笋.md","ingredients":["莴笋","萝卜","小米辣","姜","蒜头","盐","食用油"],"amountText":"每份：\n\n* 莴笋 1 根\n* 萝卜 0.25 根\n* 小米辣 2 个\n* 姜 1 片\n* 蒜头 2 粒\n* 盐 5 g\n* 食用油 25 ml","steps":["莴笋削皮，切小条。萝卜切条，一起放入大碗，加入盐搅拌，放置 10 分钟","放置后的莴笋用水清洗 1-2 遍","起锅烧水，放入莴笋，水煮 1 分钟 捞出，沥干水分，放入大碗","起锅烧油，放入姜片、蒜粒、小米椒煸炒 30-45 S ，倒入莴笋中","搅拌充分，端盘"],"tips":"* 萝卜非必须，只是为了增加菜色\n* 端盘后，可以根据个人口味，额外增加生抽、白砂糖、香醋、芝麻等佐料\n* 莴笋条的大小看个人口感决定，但莴笋皮要尽量多削点，不然真的影响口感\n* 冰镇效果更加","kcal":295.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E5%87%89%E6%8B%8C%E8%8E%B4%E7%AC%8B/1.jpeg"},{"id":"htc-8d02690da7199d2d","name":"凉拌豆腐","course":"veg","category":"素菜","path":"dishes/vegetable_dish/凉拌豆腐.md","ingredients":["豆腐 （推荐选用北豆腐或老豆腐）","小葱","大蒜","生抽","香油","醋（可选）","白糖（可选）","辣椒油（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人吃。\n\n每份：\n\n- 豆腐 250 g （约 1 块常见大小的豆腐）\n- 小葱 10 g\n- 大蒜 2-3 瓣\n- 生抽 15 ml\n- 香油 5 ml\n- 醋 5 ml（可选）\n- 白糖 2 g（可选）\n- 辣椒油 5 ml（可选）","steps":["将 豆腐 切成 2 cm 见方的小块，备用。","锅中加入 500 ml 饮用水，大火烧开。","放入 豆腐 块，煮 1-2 分钟，以去除豆腥味并使豆腐口感更紧实。","将 煮好的 豆腐 块捞出，沥干水分，放入碗中，备用。","将 小葱 洗净，切成葱花，备用。","将 大蒜 去皮，切成蒜末，备用。","在一个干净的小碗中，加入 15 ml 生抽，5 ml 香油，5 ml 醋（可选），2 g 白糖（可选）。","加入切好的 大蒜末。","搅拌均匀，使 白糖 充分溶解，酱汁混合均匀。","将制作好的酱汁均匀淋在 豆腐 块上。","撒上切好的 小葱花。","根据个人喜好，淋上 5 ml 辣椒油（可选）。","用 筷子 或勺子轻轻拌匀，即可食用。"],"tips":"- 制作凉拌豆腐时，建议选用质地较硬的北豆腐或老豆腐，不易碎裂，口感更佳。\n- 如果喜欢更清淡的口感，可以省略醋和辣椒油。\n- 酱汁的比例可以根据个人口味进行调整。","kcal":343.0,"difficulty":"★★"},{"id":"htc-a4fb0751e1704362","name":"凉拌金针菇","course":"veg","category":"素菜","path":"dishes/vegetable_dish/凉拌金针菇.md","ingredients":["金针菇","小葱","大蒜","生抽","醋","白糖（可选）","香油（可选）","辣椒油（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人吃。\n\n每份：\n\n- 金针菇 150 g （约 1 小包）\n- 小葱 5 g\n- 大蒜 2 瓣\n- 生抽 15 ml\n- 醋 10 ml\n- 白糖 3 g（可选）\n- 香油 5 ml（可选）\n- 辣椒油 5 ml（可选）","steps":["将 金针菇 根部切除，用清水冲洗干净，备用。","将 小葱 洗净，切成葱花，备用。","将 大蒜 去皮，切成蒜末，备用。","锅中加入 1000 ml 饮用水，大火烧开。","放入 金针菇，煮 1-2 分钟，至金针菇变软。","将 煮好的 金针菇 捞出，沥干水分，放入一个较大的碗中，备用。","在另一个干净的小碗中，加入 15 ml 生抽，10 ml 醋，3 g 白糖（可选），5 ml 香油（可选）。","加入切好的 大蒜末。","搅拌均匀，使 白糖 充分溶解，酱汁混合均匀。","将制作好的酱汁均匀淋在 金针菇 上。","撒上切好的 小葱花。","根据个人喜好，淋上 5 ml 辣椒油（可选）。","用 筷子 轻轻拌匀，即可食用。"],"tips":"- 金针菇焯水时间不宜过长，以免影响口感。\n- 酱汁的比例可以根据个人口味喜好进行调整。\n- 如果不喜欢吃辣，可以省略辣椒油。","kcal":163.0,"difficulty":"★★"},{"id":"htc-f5e44764c0542396","name":"凉拌黄瓜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/凉拌黄瓜.md","ingredients":["黄瓜","醋","酱油","蒜"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n* 黄瓜 200 克  * 份数\n* 醋 7.5 ml + 4 ml * 份数\n* 酱油 5 ml + 2.5 ml * 份数\n* 蒜 3 瓣 * 份数\n* 盐 0.4 克 + 0.2 克 * 份数\n* 香油 5 ml + 2 ml * 份数\n* 蚝油 5 ml","steps":["用菜刀将黄瓜拍扁，再剁成长 3 厘米的碎块","将碎黄瓜装入碗中","将蒜拍碎切成碎末","将碗中放入 5 克白糖，搅拌均匀腌制 15 分钟（用糖腌制更好吃，且成色更好不会蔫）","将醋，酱油，盐，蚝油和蒜依次倒入碗中搅拌均匀","将香油倒入碗中并均匀搅拌"],"tips":"* 部分情况下黄瓜端头有苦味，请洗净切下后确认\n* 做好之后直接开吃，亦可先准备好后放入冰箱冷藏（并非冷冻）后食用\n* 若放入冰箱冷藏，则需使用保鲜膜包紧，并在 8 小时内食用完毕，否则黄瓜会因过度腌制失去清脆口感\n* 推荐黄瓜去皮，口感更好","kcal":107.0,"difficulty":"★"},{"id":"htc-1a65efb5c3b641c0","name":"包菜炒鸡蛋粉丝","course":"veg","category":"素菜","path":"dishes/vegetable_dish/包菜炒鸡蛋粉丝/包菜炒鸡蛋粉丝.md","ingredients":["包菜","鸡蛋","粉丝","胡萝卜","菜籽油","盐、生抽、老抽、蚝油","葱、蒜、干辣椒"],"amountText":"每份：\n\n* 包菜 半 颗\n* 鸡蛋 2 个\n* 粉丝 1 把\n* 胡萝卜 半 根\n* 菜籽油 20 ml\n* 盐 2 g、生抽 15 ml、老抽 10 ml、蚝油 10 ml\n* 葱 半 根、蒜瓣 2 片、干辣椒 5 根","steps":["胡萝卜、包菜切丝备用","粉丝先用冷水浸泡 1 小时，然后将粉丝放入锅中，加入开水烧至粉丝烫软捞出备用","鸡蛋打入碗中，加入盐后搅拌 15 秒","葱、蒜、辣椒切成小粒备用","起锅烧油，倒入鸡蛋，打散炒熟盛出","再倒入油，放入葱、蒜、干辣椒翻炒 8 秒","下胡萝卜、包菜丝儿翻炒 30 秒","放入粉丝","放调料，生抽 15 ml，老抽 10 ml，蚝油 10 ml，盐 2 克","放入之前炒好的鸡蛋，翻炒约 15 秒","出锅摆盘"],"tips":"","kcal":570.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E5%8C%85%E8%8F%9C%E7%82%92%E9%B8%A1%E8%9B%8B%E7%B2%89%E4%B8%9D/1.jpg"},{"id":"htc-02e515d6befb2d79","name":"印度土豆花菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/印度土豆花菜.md","ingredients":["土豆","花菜（菜花）","洋葱","番茄","生姜","大蒜","青辣椒","香菜","食用油","孜然籽","姜黄粉","红辣椒粉","香菜粉","印度综合香料粉(Garam Masala)","盐","炒锅（带盖）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2-3 个人食用。\n\n每份：\n\n- 土豆 2 个（约 250g），去皮切块（约 2cm 大小）\n- 花菜 1 个（约 300g），掰成小朵\n- 洋葱 1 个（约 100g），切碎\n- 番茄 1 个（约 100g），切碎\n- 生姜 8g，磨碎\n- 大蒜 3 瓣（约 9g），切碎\n- 青辣椒 1 根，切碎\n- 食用油 30ml\n- 孜然籽 3g\n- 姜黄粉 3g\n- 红辣椒粉 3g\n- 香菜粉 5g\n- 印度综合香料粉 3g\n- 盐 5g\n- 香菜叶 15g（装饰用）","steps":["将土豆去皮切成约 2cm 的块状","将花菜掰成均匀的小朵，大朵可用刀切小","在炒锅中倒入 30ml 食用油，中火加热","油热后放入孜然籽 3g，炸至*孜然籽变深色且散发香味*（约 10 秒，注意不要炸糊）","放入切碎的洋葱，翻炒至*洋葱变透明微黄*（约 3-4 分钟）","加入生姜、大蒜和青辣椒，翻炒 1 分钟","加入切碎的番茄，翻炒至*番茄软烂*（约 2-3 分钟）","加入姜黄粉 3g、红辣椒粉 3g、香菜粉 5g、盐 5g","翻炒 1 分钟，使香料与蔬菜融合","放入土豆块，翻炒 2 分钟使土豆表面裹上香料","放入花菜朵，轻轻翻拌均匀","盖上锅盖，转中小火，焖 12-15 分钟，期间每 3-4 分钟打开翻炒一次防止粘锅","当*土豆用筷子可轻松戳透、花菜略有焦边*时，撒入印度综合香料粉 3g","翻炒 1 分钟","关火，撒上香菜叶，盛盘"],"tips":"- 这道菜是干炒风格(Dry)，不需要加水。如果觉得太干容易粘锅，可以加入极少量水（约 15-30ml），但不宜过多。\n- 土豆块不要切太小，否则容易炒散。\n- 花菜的边缘略微焦黄是正常的，反而会增添风味。\n- Aloo Gobi 因 2001 年的英国喜剧电影\"Bend It Like Beckham\"（像贝克汉姆一样踢球）而在西方世界广为人知。\n- 这道菜可以搭配印度烤饼(Naan)、印度薄饼(Roti)或米饭食用。","kcal":668.0,"difficulty":"★★★"},{"id":"htc-1e38411f713685dd","name":"印度葫芦丸子","course":"veg","category":"素菜","path":"dishes/vegetable_dish/印度葫芦丸子.md","ingredients":["瓠瓜（葫芦）","鹰嘴豆粉(Besan)","洋葱","番茄","生姜","大蒜","青辣椒","香菜","姜黄粉(Turmeric)","红辣椒粉","香菜粉(Coriander Powder)","孜然粉","印度综合香料粉(Garam Masala)","盐","食用油","深锅或炒锅"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2-3 个人食用。\n\n每份：\n\n**丸子部分：**\n\n- 瓠瓜（葫芦）1 根（约 400g）\n- 鹰嘴豆粉 80g\n- 盐 3g\n- 红辣椒粉 3g\n- 香菜粉 3g\n- 食用油（炸丸子用）500ml\n\n**酱汁部分：**\n\n- 洋葱 2 个（约 200g），切碎\n- 番茄 3 个（约 300g），切碎\n- 生姜 10g，磨碎\n- 大蒜 4 瓣（约 12g），磨碎\n- 青辣椒 1 根，切碎\n- 食用油 30ml\n- 姜黄粉 3g\n- 红辣椒粉 5g\n- 香菜粉 5g\n- 孜然粉 3g\n- 印度综合香料粉 3g\n- 盐 5g\n- 水 200ml\n- 香菜叶（装饰用）10g","steps":["将瓠瓜去皮，用刨丝器刨成细丝","用手将瓠瓜丝中的水分挤干，*尽量挤干*，否则丸子炸不成型","在挤干水分的瓠瓜丝中加入鹰嘴豆粉 80g、盐 3g、红辣椒粉 3g、香菜粉 3g","用手充分混合均匀，揉成不粘手的面团状","将混合物搓成直径约 3cm 的小丸子，备用","在深锅中倒入 500ml 食用油，中火加热至油温约 170°C（放入一小块面团，能快速浮起且冒泡即可）","将丸子分批放入油中，炸 4-5 分钟，直至*表面金黄酥脆*","炸好的丸子用厨房纸吸去多余油分，备用","在炒锅中倒入 30ml 食用油，中火加热 10 秒","放入切碎的洋葱，翻炒至*洋葱变成金棕色*（约 5-7 分钟）","加入磨碎的生姜和大蒜，翻炒 1 分钟至*香味散出*","加入切碎的番茄，翻炒至*番茄完全软烂出油*（约 5 分钟）","加入姜黄粉 3g、红辣椒粉 5g、香菜粉 5g、孜然粉 3g、盐 5g","翻炒 2 分钟，使香料与番茄充分融合","加入 200ml 水，搅拌均匀，煮沸后转小火炖 5 分钟","将炸好的丸子轻轻放入酱汁中，小火炖 3-5 分钟，使丸子吸收酱汁","撒上印度综合香料粉 3g 和切碎的青辣椒","关火，撒上香菜叶装饰，盛盘"],"tips":"- 瓠瓜挤水是关键步骤，水分过多会导致丸子散开无法成型。\n- 丸子不宜在酱汁中炖太久，否则会变软失去口感。\n- 此菜在印度通常搭配印度烤饼(Naan)或蒸米饭(Chawal)食用。\n- \"Kofte\"一词源自波斯语/阿拉伯语，意为\"压碎、磨碎\"，广泛流传于南亚和中东地区。","kcal":571.0,"difficulty":"★★★★"},{"id":"htc-0250e6ee464f70c8","name":"地三鲜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/地三鲜/地三鲜.md","ingredients":["茄子","土豆","尖椒","葱","姜","蒜","豆瓣酱","生抽","糖","淀粉"],"amountText":"注意，这道菜仅有足够 2-4 人食用的版本。\n\n- 茄子 200g\n- 土豆 150g\n- 尖椒 3 - 4 个\n- 淀粉 8g\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["土豆、茄子、尖椒洗净。","土豆去皮。","茄子、土豆均切成 15g 的不规则的小块。","尖椒用手顺着纹路撕即可，撕成比土豆、茄子略大 25%的块。","尽可能除去青椒表面的水分，避免后续炸的时候炸水。考虑使用厨房纸或风干半小时。","葱切 0.5cm 小段，共取 5g。蒜剁碎成蒜蓉取 15g，分成两份，各 7.5g。姜切沫取 5g。","拿一个空碗，放入生抽 10ml、糖 10g、淀粉 8g，加入 80ml 清水，彻底搅拌均匀，作为调料碗，备用。","热锅，加入 150ml 油。","加入土豆，煎炸大约 3-4 分钟，以显示金黄色、筷子能轻松扎透为准。","捞出土豆，留下油。","加入茄子，煎炸大约 2-3 分钟，待其到大约 7 分熟，以茄子变软、边缘微焦且吐出多余油脂为准。","捞出茄子，留下油。（也可能没有残余的油了）","如果锅内已经没有流动的油，可以考虑补充 15ml 油。","加入尖椒块，煎炸大约 15 秒，边缘稍微起虎皮后，立刻捞出。倒出锅里的油。","重新热锅，重新加入 15ml 新底油。","放入葱 5g，姜 5g，蒜 7.5g。中小火爆香。","放入豆瓣酱 15ml。转小火，炒出红油和酱香味。","倒入调料碗。立刻转大火，高速搅拌避免糊锅！大约 10 秒后汤汁就会开始冒泡并变得黏稠。","立刻放入之前准备好的全部土豆、茄子和尖椒。","翻炒 20 秒，让浓稠的酱汁均匀挂在食材上。","关火，撒入 7.5g 蒜。翻拌均匀，盛盘。"],"tips":"* 糖比淀粉多是非常合理的。淀粉在这里不负责提供味道，它只是一种物理增稠剂。\n* 茄子在煎炸以后，体积会缩小 4 倍。所以拿的时候可能会注意到茄子下锅很多，出锅很少。这是正常的。\n* 青椒下锅的瞬间可能会爆发很多水分，导致油飞溅。务必下锅时用锅盖当盾牌挡在身前，小心下锅。","kcal":264.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E5%9C%B0%E4%B8%89%E9%B2%9C/%E5%9C%B0%E4%B8%89%E9%B2%9C.jpg"},{"id":"htc-5097e0e1af4e2096","name":"家常日本豆腐","course":"veg","category":"素菜","path":"dishes/vegetable_dish/家常日本豆腐.md","ingredients":["日本豆腐（玉子豆腐）","青椒","胡萝卜","火腿肠（可选）","黑木耳（可选）","洋葱（可选）","生粉","蒜","油（煎豆腐用，能没过一大半就行）","生抽 8 ml","蚝油 15 ml","盐（咸鲜口）","鸡精（咸鲜口，可选）","番茄酱（酸甜口）","白砂糖（酸甜口）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 日本豆腐 300 g（约 3 个）  \n- 青椒 120 g（中等大小 1 个）\n- 胡萝卜 50 g\n- 火腿肠 50 g（约 1 根）\n- 黑木耳 30 g（干黑木耳约 10 g 泡发）\n- 生粉 80 g\n- 洋葱 30 g\n- 蒜 10 g（约 2 瓣）\n- 油 160-165 ml\n- 生抽 8 ml\n- 蚝油 15 ml\n- 盐 2 g（如果添加了鸡精，只放 0.5g 或不放）\n- 鸡精 3 g\n- 白砂糖 10 g\n- 番茄酱 15 ml","steps":["胡萝卜切片，尖椒切薄块，葱蒜碎切好","把买好的日本豆腐打开袋子切好，切成大概 1 cm 厚的圆柱体","生粉放到平盘中，准备给豆腐裹面","轻轻把豆腐放到面粉上，上下两面和周边都裹上面粉，注意不要包裹的太厚","在平底锅里放 150 ml 油，油能没过豆腐一大半即可，看边缘颜色变成金黄，翻面煎就可以了","两边都煎好的时候捞出来放在干净的盘里备用","在炒锅中倒入 10-15 ml 油，放入葱蒜，爆香后放入青椒、胡萝卜、火腿肠、黑木耳","加入蚝油、生抽、盐、鸡精、白砂糖、番茄酱","轻轻翻炒至颜色均匀"],"tips":"- 煎好的豆腐不要放太久，提前准备好配料\n- 参考资料：【步骤图】家常红烧日本豆腐～超级下饭菜！🎊的做法_家常红烧日本豆腐～超级下饭菜！🎊的做法步骤_下饭菜_下厨房","kcal":946.0,"difficulty":"★★★"},{"id":"htc-a5e465c958471c82","name":"小炒藕丁","course":"veg","category":"素菜","path":"dishes/vegetable_dish/小炒藕丁/小炒藕丁.md","ingredients":["大葱","小米辣","莲藕","生抽","老抽","耗油","油"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 大葱 1 段\n- 小米辣 1-2 根 （看个人吃辣程度）\n- 莲藕 1 段\n- 生抽 30 ml\n- 老抽 15 ml\n- 耗油 15 ml\n- 食用油 10-15ml","steps":["大葱、小米辣切小段，备用","莲藕去皮，切成不超过 3cm 的小块，放入水中备用（防止氧化发黑）","取炒锅，锅内放入 500ml 凉水，煮沸","将藕丁下入沸水中，焯水 2 分钟后，取出放入盘中备用","将锅中水倒掉后，将锅加热干燥，加入 10-15 ml 食用油","待油温升高后，下入葱花，小米辣爆香","将处理好的藕丁下入锅中，大火翻炒","加入生抽、老抽、耗油","翻炒 2 分钟即可出锅"],"tips":"- 食用莲藕要挑选外皮呈黄褐色、肉肥厚而白的。如果发黑，有异味，则不宜食用。\n- 请尽量不要使用铁器，会导致莲藕发黑","kcal":214.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E5%B0%8F%E7%82%92%E8%97%95%E4%B8%81/%E5%B0%8F%E7%82%92%E8%97%95%E4%B8%81.jpg"},{"id":"htc-9a9db7b859276bb5","name":"干锅花菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/干锅花菜/干锅花菜.md","ingredients":["花菜","五花肉","辣椒","生抽","白糖","蒜","盐","油"],"amountText":"每份：\n\n- 花菜 400 g\n- 五花肉 100 g\n- 辣椒 1-2 根\n- 生抽 10 ml\n- 白糖 5g\n- 蒜瓣 3-4 个\n- 盐 2 g\n- 油 10 ml","steps":["花菜朵朝下，没入淡盐水中浸泡 20 分钟。然后洗净用小刀拆成小朵","入开水锅中焯水 1 分钟，捞出立即用冷水冲淋至完全凉透，沥水备用","五花肉切成薄片，大蒜白色切下用刀背拍扁，小红辣椒切成段","锅烧热放油，油热下大葱白爆香","下五花肉片入锅，用中火煸炒至表面全部变色，继续煸炒一会儿，把肥肉部分的油份逼出一部分","倒入红辣椒段和花菜，翻炒几下","加入 10 ml 生抽","再加入 5 g 白糖，转大火不断翻炒 1 分钟","把大蒜叶部分切成段，放入锅中，翻炒几下后，关火盖上盖子焖 1 分钟即可"],"tips":"","kcal":759.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E5%B9%B2%E9%94%85%E8%8A%B1%E8%8F%9C/%E5%B9%B2%E9%94%85%E8%8A%B1%E8%8F%9C.jpg"},{"id":"htc-cf8cf91d51ff6fae","name":"手撕包菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/手撕包菜/手撕包菜.md","ingredients":["包菜","五花肉","小米辣","食用油","料酒","生抽","香醋","鸡精","姜","蒜头","蒜苗","盐"],"amountText":"每份：\n\n* 包菜 1 颗\n* 五花肉 200 g\n* 小米辣 2 根\n* 食用油 60 ml\n* 料酒 5 ml\n* 生抽 5 ml\n* 香醋 5 ml\n* 鸡精 2 g\n* 姜 2 片\n* 蒜头 2 粒\n* 蒜苗 0.5 根\n* 盐 5 g","steps":["包菜对半切开，去掉中间白色部分【参见图一】","手撕包菜，碗中放入 2 g 盐，清洗包菜并沥干备用【参见图二】","姜片、蒜头、小米辣、蒜苗处理后备用【参见图三】","五花肉切片，清水清洗后备用","锅中加入 30 ml 食用油，倒入包菜翻炒，大火翻炒 1 分钟 后，加入 3 g 盐 ，继续翻炒 2 分钟 后取出备用","锅中加入 30 ml 食用油，倒入五花肉，大火翻炒 1 分钟","倒入姜片等材料，翻炒 1 分钟","倒入包菜翻炒后，加入 香醋、料酒、鸡精、料酒，大火继续翻炒，2 分钟 后出锅"],"tips":"* 步骤五中，翻炒时间需要实际情况做调整，一般是炒到包菜七分熟后即可。七分熟是指包菜已经出水质感变软\n* 步骤五中，加盐的作用是锁住包菜水分的同时，给包菜上一点味道\n* 最后一个步骤中，翻炒时间根据实际情况和个人口感做灵活调整","kcal":1663.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E6%89%8B%E6%92%95%E5%8C%85%E8%8F%9C/1.jpeg"},{"id":"htc-4378c05c5f7be12d","name":"拔丝土豆","course":"veg","category":"素菜","path":"dishes/vegetable_dish/拔丝土豆/拔丝土豆.md","ingredients":["土豆","食用油","淀粉","白砂糖","水","芝麻"],"amountText":"每份：\n\n* 土豆 2 个\n* 食用油 300 ml （土豆能浮在油上面即可）\n* 淀粉 30 g\n* 白砂糖 120 g （要多放糖，这是为了在土豆上面裹上一层厚厚的糖浆，从而产生拔丝的效果）\n* 水 100 ml\n* 芝麻 5 g","steps":["土豆去皮，切均匀的小块。放入淀粉（不加水）搅拌，使得淀粉覆盖土豆表面","起锅烧油，放入土豆块，缓缓翻滚煎炸 5-7 分钟 ，直至筷子可以插进土豆","取出土豆，放入大碗备用","锅中加入水、白砂糖，沿着一个方向慢慢搅动白砂糖，直到白砂糖颜色变成褐色","重新倒入土豆，翻炒 30 S 后 出锅","土豆盛盘，散上芝麻"],"tips":"* 土豆煎炸不可太熟透，否则在拔丝端盘时不容易定型，影响美观\n* 对于使用剩余的食用油，可以考虑重新收集到油壶。","kcal":1158.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E6%8B%94%E4%B8%9D%E5%9C%9F%E8%B1%86/1.jpeg"},{"id":"htc-b9ce9dd134001c23","name":"松仁玉米","course":"veg","category":"素菜","path":"dishes/vegetable_dish/松仁玉米.md","ingredients":["玉米粒（建议使用甜玉米）","熟松子仁","胡萝卜（可选，增加色彩）","食用油","白砂糖","盐","淀粉","水"],"amountText":"每份：\n\n* 玉米粒 200 g（可用罐头甜玉米，也可自备煮熟）\n* 熟松子仁 30 g\n* 胡萝卜 50 g（切小丁，可省略）\n* 食用油 15 ml\n* 白砂糖 10 g\n* 盐 1 g\n* 淀粉 5 g\n* 水 20 ml（用于调淀粉水）","steps":["玉米粒和胡萝卜丁提前焯水 1 分钟，捞出沥干备用","热锅凉油，放入胡萝卜丁略炒，再加入玉米粒翻炒","加入白砂糖和盐，炒匀","混合水与淀粉成水淀粉，倒入锅中快速翻炒使汤汁略稠","加入熟松仁翻炒均匀","出锅装盘"],"tips":"* 松仁可以提前用小火干炒至微微金黄香脆，更加美味\n* 使用罐头玉米时应先沥干水分，避免炒制过程中出水过多\n* 炒制时火候不宜过大，以防糊锅或松仁焦糊","kcal":580.0,"difficulty":"★★"},{"id":"htc-dea3a1be2e77f36a","name":"椒盐玉米","course":"veg","category":"素菜","path":"dishes/vegetable_dish/椒盐玉米/椒盐玉米.md","ingredients":["玉米粒","椒盐","芝麻粒","油","淀粉","两个塑料簸箕","若干吸油纸"],"amountText":"这道菜分量和在川菜馆点的标准分量一样\n\n- 玉米粒（袋装） 350g\n- 淀粉（在锅里完全能盖住玉米粒表面为准，在 40 - 70g）\n- 椒盐粉 10g\n- 芝麻粒 10g","steps":["玉米粒都是剥好的，直接解冻即可，温水泡 15 分钟或者灶上开水煮 5 分钟。","拿出一个簸箕，将其假设为 BoxA，垫上吸油纸，倒进解冻好的玉米粒。","shaking shaking shaking! - 直到吸油纸全部变湿为止。","拿出第二个簸箕 BoxB，垫上吸油纸，将 BoxA 的玉米粒全部倒入 BoxB 中。","shaking shaking shaking! - 直到吸油纸全部变湿为止。","重复上述操作多次，直到玉米表面没有明显可见的水滴但保持湿润的状态。","倒入大量淀粉，能够完全盖住玉米粒。","shaking shaking shaking! - 直到淀粉裹住了玉米粒","开灶 - 放锅 - 倒入油 尽量铺满锅底 但不要太多。","油热 8 成，倒入裹上了淀粉的玉米粒。","中火先煎 30s，不要翻炒，不然淀粉会掉。","轻微翻炒 3 分钟即可出锅。","最重要的一步：撒上 3g 椒盐，撒上芝麻粒！","香喷喷的”椒盐玉米“就做好了"],"tips":"玉米粒不要自己剥，费手的，可以直接外卖软件买菜”已经剥好的玉米粒“，30 分钟 送达后温水解冻。\n开水解冻慢就拿开水煮！（ 千万别煮玉米本身，带着包装一起煮，撕掉一个口","kcal":693.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E6%A4%92%E7%9B%90%E7%8E%89%E7%B1%B3/%E6%A4%92%E7%9B%90%E7%8E%89%E7%B1%B3.jpeg"},{"id":"htc-902ce562e2268ddc","name":"榄菜肉末四季豆","course":"veg","category":"素菜","path":"dishes/vegetable_dish/榄菜肉末四季豆/榄菜肉末四季豆.md","ingredients":["四季豆","五花肉","橄榄菜","大蒜","小米辣（不吃辣可以不放）"],"amountText":"* 四季豆 220g\n* 五花肉 100g\n* 橄榄菜 20g\n* 大蒜 10g\n* 小米辣 10g","steps":["将四季豆洗净，并把筋撕干净，然后切成大小均匀的颗粒备用。","将大蒜拍碎剁成蒜末备用。","将小米辣切成大小均匀的颗粒备用。","将五花肉去皮，然后剁成肉末备用。","将锅烧热，然后加入 20ml 油滑锅，锅滑好之后将热油倒出，然后加入 10ml 冷油，这就是传说中热锅冷油，这么做主要是防止肉末粘锅。","如果家里没有晾油瓶的话，也可以不用滑锅，放入油之后，直接加入肉末开始煸炒，小火煸炒两分钟，炒出猪油。","肉末炒香之后加入蒜末，橄榄菜和小米辣，炒出香味。","加入四季豆开中火煸炒，四季豆至少要炒 5 分钟，一定要保证四季豆熟透，否则可能会食物中毒。","四季豆炒熟后加入 2ml 酱油从锅边淋入，然后加入 2g 盐、1g 鸡精、1g 胡椒粉和 0.5g 糖。","将调料翻炒均匀。","出锅，装盘。"],"tips":"","kcal":720.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E6%A6%84%E8%8F%9C%E8%82%89%E6%9C%AB%E5%9B%9B%E5%AD%A3%E8%B1%86/%E6%A6%84%E8%8F%9C%E8%82%89%E6%9C%AB%E5%9B%9B%E5%AD%A3%E8%B1%86.JPG"},{"id":"htc-946a3f88bdeca579","name":"水油焖蔬菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/水油焖蔬菜.md","ingredients":["食用油","盐","蚝油（可选）","叶菜类蔬菜"],"amountText":"叶菜类蔬菜含水量较多，在准备时可能看起来体积很大。实际受热后体积会迅速减小。\n\n* 叶菜类蔬菜：300g ~ 500g","steps":["洗净蔬菜","锅中加入 150ml 水，并烧开。（水不需要能完全没过蔬菜）","加入 3g 盐","（可选）加入 3ml 蚝油","加入 2ml 食用油","下菜， 翻拌一下，然后盖上锅盖焖 1 分钟","盛盘"],"tips":"* 不确定咸淡的情况， 可以先少放盐， 在出锅前尝味， 考虑调整加盐\n* 可以用鸡汤、骨头汤等替代水， 更好吃\n* 焖的时间不可过长","kcal":92.0,"difficulty":"★★"},{"id":"htc-bf3ccf273f058637","name":"油醋爆蛋","course":"veg","category":"素菜","path":"dishes/vegetable_dish/油醋爆蛋.md","ingredients":["鸡蛋","小米辣","小葱","蒜","油","香醋","生抽","蚝油（可选但推荐）","白糖（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 鸡蛋 4 个\n- 小米辣 10 g（约 3 个）\n- 食用油 35-50 mL\n- 小葱 10 g\n- 蒜 5 g\n- 香醋 15 mL\n- 生抽 10-15 mL\n- 蚝油 10 g\n- 白糖 0-5 g","steps":["鸡蛋不需打散，直接打入碗中备用","香葱切 3cm 长小段即可","蒜瓣和小米辣放入打蒜器，打成沫","将香醋、生抽、蚝油、白糖、水加入小碗，搅拌均匀作为糖醋料汁","油热倒入鸡蛋，等鸡蛋凝固之后铲成大块，倒入蒜沫、小米辣沫、倒入糖醋料汁","大火收汁、快出锅时加入葱段即可"],"tips":"- 亲测老恒和酿造香醋零添加口味最好，醋香是本菜灵魂所在。","kcal":471.0,"difficulty":"★★"},{"id":"htc-11b4b5d7abe0bafa","name":"洋葱炒鸡蛋","course":"veg","category":"素菜","path":"dishes/vegetable_dish/洋葱炒鸡蛋/洋葱炒鸡蛋.md","ingredients":["鸡蛋","洋葱","食用油","盐","葱","料酒"],"amountText":"每份：\n\n* 鸡蛋 2 个\n* 洋葱 50 g\n* 食用油 50 ml\n* 盐 2 g\n* 葱 半 根\n* 料酒 2 ml","steps":["鸡蛋打入大碗中，加入洋葱片、盐后搅拌 60 S","起锅烧油，倒入鸡蛋，一面煎炸 30-45 S ，翻面继续翻炒，反复 2-3 分钟 后散上料酒出锅","鸡蛋装盘，散上葱花"],"tips":"","kcal":562.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E6%B4%8B%E8%91%B1%E7%82%92%E9%B8%A1%E8%9B%8B/1.jpeg"},{"id":"htc-5a5cd50a4aaddb61","name":"清炒花菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/清炒花菜.md","ingredients":["花菜","大蒜","盐"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人食用（作为配菜）。\n\n每份：\n\n- 花菜 约 300 g （约 1/2 中等大小的花菜）\n- 大蒜 2-3 瓣\n- 盐 3 g\n- 食用油 15 ml\n- 饮用水 50 ml （用于炒制过程）","steps":["将 花菜 洗净，用刀或手掰成小朵，粗茎部分可以切片，备用。","将 大蒜 去皮，切成蒜片，备用。","锅中加入 1000 ml 饮用水，大火烧开。","放入 花菜 朵，煮 2-3 分钟，至花菜颜色变浅，口感稍微软化。","将 煮好的 花菜 捞出，沥干水分，备用。","热锅，加入 15 ml 食用油，大火烧热。","放入 蒜片，快速煸炒出香味。","放入 焯好水的 花菜 朵，转中大火，快速翻炒约 2 分钟，使花菜均匀受热。","加入 3 g 盐，继续翻炒均匀。","沿锅边淋入 50 ml 饮用水，盖上锅盖，焖 1 分钟，帮助花菜完全熟透入味。","开盖，快速翻炒均匀，即可出锅。"],"tips":"- 提前将花菜焯水可以缩短炒制时间，并使花菜更容易熟透。\n- 炒制时间可以根据个人喜欢的花菜软硬程度调整。喜欢脆一些可以缩短时间。","kcal":211.0,"difficulty":"★★"},{"id":"htc-d1ede91e3649f27a","name":"清蒸南瓜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/清蒸南瓜.md","ingredients":["南瓜","蒸锅"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1-2 个人吃。\n\n每份：\n\n- 南瓜 300 g\n- 饮用水 1000 ml （用于蒸锅）","steps":["将 南瓜 外皮洗净，去除瓜瓤和籽。","将 南瓜 切成厚度大约 2 cm 的片，备用。","在 蒸锅 的锅中加入 1000 ml 饮用水。","将切好的 南瓜 片均匀摆放在盘中。","待蒸锅中的水烧开后，将装有 南瓜 的盘子放入蒸锅中。","盖上锅盖，保持大火蒸 15-20 分钟，直至南瓜变软，可以用筷子轻松穿透。","关火，小心取出盘子。"],"tips":"- 南瓜的品种不同，甜度和口感会有差异。老南瓜通常更甜更面。\n- 南瓜皮含有营养，如果喜欢也可以不去皮蒸，但需要彻底洗净。\n- 蒸的时间取决于南瓜块的大小和厚度，以及南瓜的品种。用筷子测试是判断是否蒸熟的好方法。","kcal":80.0,"difficulty":"★"},{"id":"htc-822fa695f8afb97b","name":"炒土豆和胡萝卜蒸菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/炒土豆和胡萝卜蒸菜.md","ingredients":["土豆","胡萝卜","香葱","蒜瓣","盐","李大厨牌子的炒菜料","李大厨牌子的肉香味","味精","干辣椒"],"amountText":"每份：\n\n- 土豆 320 克\n- 胡萝卜 200 克\n- 香葱 20g\n- 蒜粒 3 瓣\n- 食盐 1/2 茶匙\n- 李大厨牌子的炒菜料 1/2 茶匙\n- 李大厨牌子的肉香味 1/2 茶匙\n- 味精 1/4 茶匙\n- 干辣椒 半根","steps":["胡萝卜和土豆切成细丝（可以使用擦丝器）","给胡萝卜和土豆丝裹上面粉（胡萝卜颜色裹成像个小香肠一样，土豆裹的像是面条一样，根根分明,干手抓起来零散的毫不粘连的掉下）","把弄散了混合好的，土豆和胡萝卜丝，使用电蒸锅蒸5分钟/蒸锅在上气后大火蒸5分钟","注意不能直接锅盖 盖上开蒸，而是先不盖，开蒸后产生热蒸汽，再盖锅（防止粘连）","开大火后 15 秒先道友加葱翻炒，把葱炒香/炒 40 秒,加入混合的土豆和胡萝卜丝翻炒","20 秒后加入李大厨牌子的炒菜料，随后加入李大厨牌子的肉香味儿，然后加入食盐，然后加入味精，一会儿后出锅，关火"],"tips":"","kcal":610.0,"difficulty":"★"},{"id":"htc-adad77ab51fa2d94","name":"炒滑蛋","course":"veg","category":"素菜","path":"dishes/vegetable_dish/炒滑蛋/炒滑蛋.md","ingredients":["鸡蛋（最好是无菌蛋）","牛奶"],"amountText":"每份：\n\n- 鸡蛋 4 颗\n- 牛奶 30ml\n- 食用油 10ml","steps":["鸡蛋加入牛奶以及 5ml 食用油搅拌均匀，备用","大火烧热平底锅约 30s, 加入 5ml 食用油","烧 30s 转小火, 并且放入搅拌好的鸡蛋","在锅中静置 5 秒后，用锅铲将蛋液从边缘缓慢推向中间","翻炒至鸡蛋大致凝固后关火，装盘"],"tips":"- 最后可根据个人口味撒些黑胡椒或者盐来调味。\n\n参考资料\n\n- 甜琛廚房","kcal":391.0,"difficulty":"★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E7%82%92%E6%BB%91%E8%9B%8B/%E7%82%92%E6%BB%91%E8%9B%8B.jpg"},{"id":"htc-51a4793a1e08410d","name":"炒茄子","course":"veg","category":"素菜","path":"dishes/vegetable_dish/炒茄子.md","ingredients":["茄子","八角（可选）","虾皮（可选）","香葱（可选）","肉末（可选）","酱油","糖（可选）","醋（可选）","菜籽油或花生油"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1-2 个人食用\n\n总量：\n\n- 茄子数量 = 份数 *  1.8 个\n- 八角 = 份数 * 1 个\n- 虾皮 = 份数 * 正常男子手抓半把\n- 香葱 = 份数 * 2 颗\n- 肉末 = 份数 * 50 g\n- 酱油 = 份数 * 40 ml\n- 糖 = 份数 * 5 g\n- 醋 = 份数 * 10 ml\n\n> 注：油、酱油这俩种材料在操作中也有体现，大家可以交叉对比来确定添加材料的数量","steps":["将茄子洗净，一刀分为两段（竖切）。每段的茄子切菱形块，将切好的茄子放入碗中待命。","将香葱洗净，并切成葱花放到案板上待命。","切好八角，放到案板上待命。","如果打算放肉末，先用 10 ml（如果是纯瘦肉，用 15 ml）油中火炒至变色（约 1 分钟），然后盛出备用。","开火热锅，直至锅内没有水。","往锅内倒食用油，没过锅底的两倍（油可以多加，但不可少加）。","热油约 6 成熟，放入八角、虾皮、香葱这三种可选性材料。","如果没有八角等可选材料，热油至 9 成熟。","待锅内的油到 9 成熟，将碗中的茄子倒入锅内用锅铲进行翻炒。","翻炒约 40 秒，将锅铲悬空，与锅平行，把酱油倒入锅铲内。一人约 2.5 锅铲（酱油可以少加，但不可多加，会咸）。","茄子炒到半软时（约 1 分钟后），放回预炒的肉末，快速搅拌均匀。","如果打算加入糖和醋，加入糖和醋。","继续进行翻炒。","等到锅内所有茄子变色且变软时捞出。"],"tips":"- 因为酱油的缘故，所以本菜不必加盐。出锅之前可以尝一下，如果不咸可以加微量的盐，下次炒时酱油量要增加\n- 如果加了虾皮，可以将酱油量酌情减少。\n- 炒本菜时，一直大火即可。\n- 切忌！一定不可加水，会变成水煮茄子，口感差，所以油可多放，不可少放。\n- 如果家用灶达到 7 成油温后温度不再继续明显上升，可直接进行下一步，不必强求 9 成油温。\n- 糖和醋在最后阶段加，翻炒 20 秒就出锅，避免过早加醋，否则酸味挥发。","kcal":610.0,"difficulty":"★★★"},{"id":"htc-8b9856cd20471044","name":"炒青菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/炒青菜.md","ingredients":["青菜"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n- 青菜 100g * 份数\n- 蒜瓣 2 粒 * 份数\n- 食用油 10-15ml（覆盖锅底即可）\n- 食盐 2g * 份数\n- 饮用水 70ml * 份数\n- 白糖 5g * 份数","steps":["青菜掰成小瓣，用清水洗净，备用。","将蒜瓣剁碎，备用","中火或大火热锅后，锅内放入 10-15ml 食用油。再等待 30 秒让油温升高。","将准备好的青菜倒入锅中，翻炒至青菜变软（约 1 分钟）。","放入剁碎的蒜瓣","倒入计算好的清水，水位应当完全浸润或即将没过青菜，加入食盐 （2g * 份数），继续翻炒约 1 分钟。","最后加入白糖小火加热 2 分钟，加热时盖上锅盖。","盛盘。"],"tips":"加入白糖，会让青菜颜色更绿。","kcal":152.0,"difficulty":"★★"},{"id":"htc-4feef09f05b2b452","name":"炸洋葱花","course":"veg","category":"素菜","path":"dishes/vegetable_dish/炸洋葱花/炸洋葱花.md","ingredients":["黄洋葱（即甜洋葱，选直径 9cm 以上的大颗，瓣厚、甜度高，是这道菜的关键）","鸡蛋","低筋面粉","玉米淀粉","辣椒粉（可选项，不吃辣可省略）","黑胡椒粉","食盐","食用油（用于油炸，需能没过整颗洋葱）","深锅（选直径 16cm 以下的深锅或汤锅，锅壁要高于洋葱，不能用浅口平底锅）","厨房温度计","漏勺"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 人食用，按每份计算如下。\n\n每份：\n\n- 黄洋葱 1 颗（直径 9cm 以上，约 350g）\n- 鸡蛋 1 个（约 50g）\n- 低筋面粉 120g（其中 40g 用于第一次拍粉）\n- 玉米淀粉 40g\n- 冰水 100ml\n- 辣椒粉 2g\n- 黑胡椒粉 1g\n- 食盐 3g\n- 食用油 1200ml（油炸用，实际消耗约 80ml）","steps":["黄洋葱剥去外层干皮，切掉顶部 5mm，保留底部根盘不切","从顶部下刀，沿直径方向垂直切到距根盘 1cm 处停止，即不切断根盘","按同样方式每间隔约 45 度切一刀，共切 16 刀，把整颗洋葱分成 16 瓣","把洋葱翻面，根盘朝上，同样方式在每两瓣之间补切 1 刀，共补 8 刀","把切好的洋葱根盘朝上放入冰水，浸泡 20 分钟","泡好后取出，根盘朝上静置 5 分钟沥干水分","取 40g 低筋面粉，均匀撒在洋葱的花瓣之间，边撒边把花瓣拨开，让每一层花瓣内侧都挂上干粉","将剩余 80g 低筋面粉、40g 玉米淀粉、2g 辣椒粉、1g 黑胡椒粉、3g 食盐混合均匀，备用","将 1 个鸡蛋与 100ml 冰水混合，搅打 30 秒至完全均匀，备用","把洋葱根盘朝上浸入蛋液，翻转 3 次，使每片花瓣正反面都沾上蛋液","把洋葱根盘朝上放入混合粉中，用手抓粉从中心向四周撒进花瓣缝隙，翻转 3 次","提起洋葱抖掉多余的粉，检查花瓣根部有无露白，露白处补撒混合粉","静置 2 分钟让挂粉回潮，此时外壳应呈现均匀的白色粉层","深锅倒入 1200ml 食用油，中火加热至 170℃","把洋葱根盘朝下放入油中，此时油面会剧烈起泡","保持 165℃ - 175℃ 油炸 3 分钟，期间用漏勺舀热油反复浇淋洋葱顶部","把洋葱翻面，根盘朝上继续油炸 2 分钟","待花瓣呈金黄色、外壳变硬时捞出，判断标准是洋葱能浮在油面且花瓣完全张开","放在漏勺上沥油 2 分钟","把洋葱根盘朝下放在盘子上，花瓣自然摊开","中心放 30ml 蘸酱（番茄酱、蛋黄酱或蜂蜜芥末酱均可）"],"tips":"- 洋葱必须是黄洋葱（甜洋葱）且个头大，紫洋葱辛辣、白洋葱偏水，小颗洋葱瓣太薄容易断\n- 切洋葱时可以用两根筷子垫在洋葱两侧，刀碰到筷子就停，能避免切断根盘\n- 泡冰水能让花瓣变脆并自然张开，这一步不能省\n- 裹粉不充分是失败的首要原因，花瓣内侧没挂上粉的位置炸完会发软塌陷\n- 用深锅而不是平底锅，是为了让油能没过整颗洋葱，否则顶部花瓣炸不到\n- 油温高于 180℃ 时外层会先焦而内部还没有熟，全程控制在 180℃ 以下\n- 没有厨房温度计可以把筷子插入油中，筷子周围密集冒小泡时约为 170℃\n- 蘸酱可参考 蒜香酱油","kcal":850.0,"difficulty":"★★★★★"},{"id":"htc-6573f2eb3d7f337c","name":"烤茄子","course":"veg","category":"素菜","path":"dishes/vegetable_dish/烤茄子/烤茄子.md","ingredients":["茄子","食用油","酱油（生抽）","蒜蓉","辣椒","孜然","食用盐"],"amountText":"按照两个人的份量：\n\n- 茄子 1 个 （大约 200g）\n- 食用油 20-30 毫升\n- 酱油 4-6 克\n- 小米椒 1 个 （大约 20g）\n- 蒜蓉 3-4 瓣\n- 孜然 1-3 克\n- 食用盐 0.5-2 克","steps":["将酱油、孜然、食用盐、蒜蓉和切碎的小米椒置于碗中，均匀搅拌备用","茄子洗净，用纸巾擦干表面的水分","用叉子在茄子的一侧扎 4-8 下","使用 15-25ml 的食用油涂满茄子表面","将烤箱温度设置为 200℃ （打开烤箱风扇 大火），预热 2 分钟","将茄子放入烤箱中层或者上层，烤制 12-15 分钟 （茄子表面有褶皱，且能按压 0.3-0.5cm 的深度即可）","取出茄子，用刀茄子上竖着划一个口子。口子居中，上下距 1-1.5cm","用小刀或者叉子伸入口子，竖着切割茄子内部","将口子微微掰开，倒入第一步准备的酱料","再次将茄子放入烤箱，将烤箱温度设置为 200℃ ，烤制 4-7 分钟","取出，关闭烤箱电源"],"tips":"最终成品和楼下烧烤摊的烤茄子差不多，太香了！\n\n注意事项：\n茄子表面有水分、未涂满食用油或未使用叉子扎孔可能导致茄子在烤制的过程中爆裂\n\n可以改进的环节：\n第一次用刀划口子的时候，可以直接将茄子竖直切成两半，然后切割出纹路后涂抹上酱料","kcal":145.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E7%83%A4%E8%8C%84%E5%AD%90/%E7%83%A4%E8%8C%84%E5%AD%90.jpg"},{"id":"htc-c8756846df80e0f4","name":"白灼菜心","course":"veg","category":"素菜","path":"dishes/vegetable_dish/白灼菜心/白灼菜心.md","ingredients":["新鲜菜心","生抽、蚝油、盐","大蒜、小米辣","食用油"],"amountText":"如下的量两个人够吃，一个人吃直接搭配个米饭也可以的。\n\n- 新鲜菜心 250g\n- 食用油 10g\n- 调一个灵魂料汁儿\n  - 生抽 5g\n  - 蚝油 5g\n  - 盐、糖 5g\n- 大蒜四五瓣、小米辣一两根","steps":["菜心洗净，去除根部比较硬或老的地方。此处还用刀刮了刮菜心根茎部分，刮掉外面那层比较硬的，菜心内部更可口，但要注意根茎白灼时长，时间太长的话根茎不脆了","大蒜切成蒜末，有洋葱顺便加了点洋葱","调制灵魂料汁：生抽 5g 吧、蚝油 5g，加 3g 糖和 100g 清水半碗成一碗汁儿",">如果要是加淀粉，汤汁儿煮沸后更容易挂在菜心上，味道会更重一些，广东人可能吃不惯","一锅 500ml 清水加 5g 盐和 10g 食用油烧开","将菜心根茎在沸水中烫 1 分钟，直到根茎颜色变成深绿。再将整个菜心放到锅中烫熟 1 分钟，捞起来码入盘中","开另一小锅将兑好的料汁倒入，小火烧开，放入一半的蒜末，一点点姜丝和小米椒碎。在制作时加了一点点洋葱碎和大蒜，先在锅底倒油，五成热后倒入蒜末、洋葱，稍稍爆香后再加入料汁，加入小米辣煮开","料汁稍微收汁，煮沸后稍等十来秒吧，后直接浇在菜心上，不要特别多，但蒜末还是很给力的不要少蒜"],"tips":"- 选择菜心一定要比较新鲜！新鲜！\n- 锅内烧清水要加油和盐","kcal":86.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E7%99%BD%E7%81%BC%E8%8F%9C%E5%BF%83/%E7%99%BD%E7%81%BC%E8%8F%9C%E5%BF%83.jpg"},{"id":"htc-26f2457ef559816f","name":"皮蛋豆腐","course":"veg","category":"素菜","path":"dishes/vegetable_dish/皮蛋豆腐.md","ingredients":["皮蛋","内酯豆腐","生抽","白砂糖","醋（推荐镇江香醋）","香油（可选）","辣椒油（可选）","花生碎（可选）","葱花（可选）","香菜（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人吃。\n\n每份：\n\n- 皮蛋 2 个\n- 内酯豆腐 1 盒\n- 生抽 15 ml\n- 白砂糖 2.5g\n- 醋 15 ml\n- 香油 15 ml\n- 辣椒油 10 ml\n- 花生碎 10 g\n- 葱花 15 g\n- 香菜 1 株","steps":["先把皮蛋剥壳，切成四瓣。","嫩豆腐切块或者切片放中间。","将生抽、白砂糖、醋、香油、辣椒油调成酱汁，淋上去。","最后可选撒上花生碎、葱花、香菜。"],"tips":"- 豆腐先焯水去豆腥味可以去除豆腥味\n- 皮蛋切瓣时刀上可以抹点香油防止粘刀\n- 参考资料：涼拌皮蛋豆腐 by 低配版小當家 - 愛料理","kcal":566.0,"difficulty":"★"},{"id":"htc-d051be3bc11e466c","name":"糖拌西红柿","course":"veg","category":"素菜","path":"dishes/vegetable_dish/糖拌西红柿/糖拌西红柿.md","ingredients":["西红柿","白砂糖","冰箱"],"amountText":"一份正好够 2 人吃。\n\n每份：\n\n- 西红柿 2 个（每个西红柿约 100g，共 200g）\n- 白砂糖 20g","steps":["用刀将西红柿皮米字型划开","用筷子插入西红柿的菊花，在燃气上转动烤 10 秒（或用开水冲 30 秒），直到西红柿皮卷边","把西红柿的衣服脱光","再西红柿大卸八块（沿纹路切可以更多的留汁水），去掉头部根蒂部，备用","全部切好后，将西红柿在盘子中均匀码一层","撒上白糖，重复上面一步直到全部西红柿放完","放入冰箱冷藏 10 分钟","一盘糖拌西红柿就好了，营养美味，酸甜爽口，夏日解暑又解腻"],"tips":"在制作过程中 请您小心使用刀具。","kcal":104.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E7%B3%96%E6%8B%8C%E8%A5%BF%E7%BA%A2%E6%9F%BF/%E7%81%AB%E5%B1%B1%E9%A3%98%E9%9B%AA.jpg"},{"id":"htc-d3e98d659448e21e","name":"素炒豆角","course":"veg","category":"素菜","path":"dishes/vegetable_dish/素炒豆角.md","ingredients":["豆角","小米椒","葱","蒜","生抽","老抽","耗油","盐"],"amountText":"注意，受食材个体影响，本菜谱为 2 人份菜谱\n\n- 豆角 250g\n- 小米椒 2 个\n- 葱 3 圈\n- 蒜 2 颗\n- 生抽 6ml\n- 老抽 2ml\n- 耗油 6ml\n- 盐 6g","steps":["葱切花，蒜切沫，备用。","生抽、老抽、耗油、盐混合调料汁，备用。","小米椒切圈，备用。","豆角去筋，45° 斜切*4-10cm*小段，备用。","起锅烧油(10ml - 15ml)，冒烟后放入葱、小米椒，翻炒至闻到香味；","加入豆角，翻炒*30s*,","加入料汁，开大火翻炒*2分钟*","倒入 150ml 水","转中小火，盖上锅盖焖制 8-10 分钟","加入蒜切沫，出锅。"],"tips":"- 切豆角需要一定的刀工，不会的可以使用剪刀","kcal":107.0,"difficulty":"★★"},{"id":"htc-afde2c6a34186f7e","name":"红烧冬瓜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/红烧冬瓜/红烧冬瓜.md","ingredients":["冬瓜","食用油","料酒","淀粉","生抽","老抽","鸡精","香葱","姜末","蚝油"],"amountText":"每份：\n\n* 冬瓜 300 g\n* 食用油 50 ml\n* 料酒 2 ml\n* 淀粉 10 g\n* 生抽 10 ml\n* 老抽 15 ml\n* 鸡精 3 g\n* 香葱 0.5 根\n* 姜末 1 粒\n* 蚝油 15 ml","steps":["冬瓜去皮，切 边长不超过 2cm 小块","起锅烧油，放入冬瓜，缓缓翻滚煎炸 2 分钟 ，直至冬瓜表面泛金黄色","取出冬瓜，放入大碗备用","利用锅中的剩余油，依次放入姜末、生抽、蚝油，翻炒 15 S","重新倒入冬瓜，翻炒 30 S 后，加入开水，水要没过冬瓜表面，大火煮 10 分钟","加入老抽上色，继续煮，直至冬瓜软糯（筷子可以轻松插近冬瓜）","加入鸡精、料酒、香葱翻炒后 30 S， 取出冬瓜到大碗中","锅中剩余汤汁保留，倒入水淀粉，煮开后汤汁浇灌在冬瓜表面"],"tips":"","kcal":519.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E7%BA%A2%E7%83%A7%E5%86%AC%E7%93%9C/1.jpeg"},{"id":"htc-5fa782ab3b20344d","name":"红烧茄子","course":"veg","category":"素菜","path":"dishes/vegetable_dish/红烧茄子.md","ingredients":["大蒜","大葱","青辣椒","洋葱","西红柿","青茄子","盐","酱油","鸡蛋","面粉","淀粉"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人食用\n\n总量：\n\n- 青茄子的数量 = 份数 * 0.7 个\n- 青辣椒 = 份数 * 0.5 个\n- 洋葱 = 份数 * 0.3 个\n- 西红柿 = 1 个\n- 大葱 = 半颗\n- 大蒜 = 3 瓣\n- 鸡蛋 = 1 个\n- 面粉 = 青茄子数量 * 150 克\n- 淀粉 = 面粉 / 4 克\n- 酱油 = 茄子数量 * 7 克（向上取整）","steps":["青茄子、青辣椒、西红柿、洋葱、大葱洗净。","大葱切 5 毫米宽的葱花，大蒜扒皮并拍碎，西红柿切 6 立方厘米的块，青辣椒、洋葱切 5g 的块。","茄子切菱形块（先切 2 公分厚的片，然后再把片切成 2 公分的条，最后斜刀切块儿...）。","将面粉倒入盆中，依次加入少量水，搅拌均匀，呈粘稠糊状。","加入淀粉，加入 30 克水，搅拌均匀。","将鸡蛋打到盆中，加入（面粉 / 20）克的盐，搅拌均匀。","将茄块倒入面糊中，搅拌使茄块的每一面都能沾上面糊。","开大火，热锅，加入 500 毫升的油，当能看到锅里的油冒出一丝烟时，调至小火，将茄块用筷子夹入到油锅，待所有的茄块下锅之后，调至中火，直到茄块变金黄色时捞出，将油倒出。","加入（份数 * 5）g 的油，放入大蒜、葱花，翻炒 15 秒，放入青辣椒块翻炒 30 秒，放入西红柿翻炒 30 秒。","放入炸好的茄块，加水面高度为锅内食材的 0.8 倍。","放入酱油和（份数 * 3）g 的盐。","等待，直到汤汁呈粘稠状（水位大概为剩余食材高度的 0.2-0.3 倍），开盖，盛出菜，关火。"],"tips":"在操作的第 4-6 步骤中要注意：\n一定要顺序执行，否则会有灾难性错误......","kcal":547.0,"difficulty":"★★★★"},{"id":"htc-9990afe9babe2653","name":"脆皮豆腐","course":"veg","category":"素菜","path":"dishes/vegetable_dish/脆皮豆腐.md","ingredients":["老豆腐","鸡蛋","生抽","老抽","蚝油","白糖","玉米淀粉","平底锅"],"amountText":"每份：\n\n- 老豆腐 1 块 （市场买 1.25 格 * 人）\n- 鸡蛋 2 只 * 老豆腐块数\n- 玉米淀粉 50 g * 老豆腐块数\n- 生抽 20 g\n- 蚝油 10 g\n- 老抽 5 g\n- 白糖 10 g","steps":["鸡蛋搅拌形成蛋液放置备用","配置酱料 （20 g 生抽+10 g 蚝油+5 g 老抽+10 g 白糖+10 g 玉米淀粉+200 ml 清水）","老豆腐切片 （个人建议，仅供参考  人 * 5 片，厚度 1.2 cm）","玉米淀粉倒入盘中，将老豆腐片粘上淀粉后，粘上蛋液，放置一旁","热锅，锅内放入 18ml 食用油。等待 10 秒让油温升高","将粘上蛋液的老豆腐片均匀放入锅中，铺好锅底，小火煎至金黄翻面","待两面煎至金黄后，倒入酱料，让每块豆腐都沐浴在酱料中，大火 3 分钟至酱汁浓稠","关火"],"tips":"","kcal":840.0,"difficulty":"★★★"},{"id":"htc-47b0d27fb06bcb51","name":"芹菜拌茶树菇","course":"veg","category":"素菜","path":"dishes/vegetable_dish/芹菜拌茶树菇/芹菜拌茶树菇.md","ingredients":["闽星茶树菇","芹菜","香油","蚝油","味极鲜","食用盐"],"amountText":"每次制作前需要确定计划做几份。一份可够 1-2 人。\n\n每份：\n\n- 闽星茶树菇 1 瓶\n- 芹菜 250-300g（推荐 30cm 高的芹菜苗，没有芹菜苗可以用山芹或芹菜代替但是需要稍微焯水断生）\n- 香油 5ml\n- 蚝油 大约 7ml\n- 味极鲜 3ml\n- 食用盐 大约 2g","steps":["（如果是芹菜苗这一步略过）用热水壶烧一壶热水，备用","新鲜的芹菜苗或者芹菜摘去黄叶清洗，备用","（如果是芹菜苗这一步略过）将芹菜摘去叶子单独放一个盆中，将芹菜茎用刀划成 2-3 毫米宽的芹菜条备用，这一步的目的是让芹菜断生的更快更均匀，吃起来更脆更爽口","芹菜苗切成 4cm 的芹菜段，备用","（如果是芹菜苗这一步略过）起锅开火，将热水壶的开水倒入锅中待水起泡沸腾","（如果是芹菜苗这一步略过）将切好的芹菜条放入锅中焯水，大约 20 秒放入芹菜叶,5 秒后关火全部捞出过凉水，备用","将盆中焯好的芹菜或者芹菜苗撒上准备好的食盐，香油，蚝油和味极鲜搅拌均匀","将茶树菇倒入盆中搅拌均匀","装盘","开吃"],"tips":"- 焯水时的水位需要没过芹菜\n- 芹菜叶太老太硬的话可以不要","kcal":127.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E8%8A%B9%E8%8F%9C%E6%8B%8C%E8%8C%B6%E6%A0%91%E8%8F%87/%E8%8A%B9%E8%8F%9C%E6%8B%8C%E8%8C%B6%E6%A0%91%E8%8F%87.jpg"},{"id":"htc-150f56720d904551","name":"茄子炖土豆","course":"veg","category":"素菜","path":"dishes/vegetable_dish/茄子炖土豆.md","ingredients":["茄子","土豆","肉","辣椒（是青辣椒，而不是辣椒面或辣椒油）","酱油","盐","蒜"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2-3 个人食用\n\n总量：\n\n- 茄子的数量 = 份数 * 1 个 （每个茄子约 150g）\n- 土豆数量 = 份数 * 1 个（每个土豆约 150g）\n- 肉量 = 份数 * 180 克\n- 酱油量 = 份数 * 15 毫升\n- 盐量 = 份数 * 5 克\n- 辣椒量 = 50 克（调味，所以无论多少人都放这些。）\n- 蒜量 = 3 瓣（调味，所以无论多少人都放这些。注意是里面的小瓣 3 瓣，而**不是3整头**）\n\n使用上述条件，计算出计划使用的原材料比例。","steps":["将茄子、土豆、辣椒洗净，蒜扒皮并拍碎。","将茄子、土豆切成约 6 立方厘米的块，辣椒切成 5 克的小块，肉切成 3 厘米的丝。","开火，热锅，加入份数 * 13 毫升的油。","当能看到锅里的油冒出一丝烟时，放入辣椒。","煸出辣椒香气后，立刻放入肉，用铲子翻炒 30 秒。","放入土豆，翻炒 30 秒。","放入茄子，翻炒 30 秒。","放入酱油和盐，继续翻炒 5 分钟。","加入水，水面高度为锅内食材高度的 0.9 倍，并盖上锅盖。","等待，直到锅内水的高度剩余食材高度的 0.1 倍时，开盖，放入蒜，搅拌均匀，关火。"],"tips":"在操作的第 5-7 步骤中要注意：在此过程中注意锅底如果没有液体（油或水），则加 5 毫升的水再继续翻炒。","kcal":623.0,"difficulty":"★★★"},{"id":"htc-a294a849e9a5f7fe","name":"莴笋叶煎饼","course":"veg","category":"素菜","path":"dishes/vegetable_dish/莴笋叶煎饼/莴笋叶煎饼.md","ingredients":["莴笋叶","鸡蛋","食用油","生抽","淀粉","鸡精"],"amountText":"每份：\n\n* 莴笋叶 50 g\n* 鸡蛋 2 个\n* 食用油 30 ml\n* 生抽 5 ml\n* 淀粉 15 g\n* 鸡精 2 g","steps":["莴笋叶剁碎，加入鸡蛋、生粉、生抽、鸡精搅拌均匀备用","起锅烧油，倒入莴笋叶浆汁，均匀平铺在锅面上","第一面炸 120 S 后，翻面再炸 60 S 后出锅"],"tips":"* 选择莴笋叶是某省市买到的蔬菜包基本都包含莴笋，可以换成韭菜等\n* 莴笋叶直接焯水后凉拌有苦味，所以选择做成煎饼的配菜","kcal":477.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E8%8E%B4%E7%AC%8B%E5%8F%B6%E7%85%8E%E9%A5%BC/1.jpeg"},{"id":"htc-20f6144a04ec886a","name":"菠菜炒鸡蛋","course":"veg","category":"素菜","path":"dishes/vegetable_dish/菠菜炒鸡蛋/菠菜炒鸡蛋.md","ingredients":["菠菜","鸡蛋","食用油","食用盐"],"amountText":"按照 1 人的份量：\n\n- 菠菜 350g\n- 鸡蛋 2 个\n- 食用油 15ml\n- 食用盐 5g","steps":["菠菜去根，洗净，放在篮子里，焯水","将鸡蛋打入碗中，搅匀","热锅，加入 10ml 油","油热后，倒入鸡蛋液，中火翻炒 15 秒，先煎成蛋饼，然后再用锅铲切成小块","关火，将鸡蛋块 盛到盘子中，不要洗锅","重新开火，倒入 5ml 油，油热后，放入菠菜，大火 翻炒 15 秒后，倒入鸡蛋块，翻炒均匀","加入 5g 盐、100ml 饮用水，大火 翻炒 10 秒","关火，盛盘"],"tips":"","kcal":350.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E8%8F%A0%E8%8F%9C%E7%82%92%E9%B8%A1%E8%9B%8B/%E8%8F%A0%E8%8F%9C%E7%82%92%E9%B8%A1%E8%9B%8B.jpg"},{"id":"htc-54b72d4f7cf820fb","name":"葱煎豆腐","course":"veg","category":"素菜","path":"dishes/vegetable_dish/葱煎豆腐.md","ingredients":["白豆腐","葱","青辣椒","盐","鸡精","平底锅"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用。\n\n总量：\n\n- 白豆腐的数量 = 份数 * 0.8 向上取整。\n- 辣椒的数量 = 1.5 只/三人。\n- 葱的数量 = 2 根/三人。\n- 盐量 = 份数 * 3g。\n- 鸡精量 = 份数 * 1.5g。\n\n使用上述条件，计算出计划使用的原材料比例，依口味调整。","steps":["豆腐洗净。切约 5 mm 厚度，置于碟中。","葱洗净，除去根部，切成葱花，备用。","辣椒洗净，切开，去籽，切成 1cm * 1cm 状，备用、","热锅，加入份数 * 9ml 油。","油入锅后，使其均匀布于锅底，均匀放入豆腐，小火煎至金黄翻面。","待两面金黄，盛入碟中备用。","补油至覆盖锅底，倒入辣椒大火翻炒，并铲碾 3 分钟。","倒入豆腐，翻炒，加入盐与鸡精，中火翻炒 1 分钟后倒入 10 ML 水，大火收汁。","出锅前撒上之前计算好的葱花，起锅盛盘。"],"tips":"","kcal":364.0,"difficulty":"★★★"},{"id":"htc-35b2e221aa1e478b","name":"蒜蓉炒芹菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/蒜蓉炒芹菜/蒜蓉炒芹菜.md","ingredients":["芹菜（香芹最佳）","猪油（没有可用食用油替代，但猪油风味更佳）","蒜","盐"],"amountText":"每份：\n\n* 香芹 300 g（约 2 大把）\n* 蒜 4 瓣，切末\n* 猪油 15 ml\n* 盐 2 g","steps":["芹菜摘去大部分叶子，只保留少量嫩叶。如果梗部较粗，纵向剖开一刀使其粗细一致，然后切成不超过 5 cm 的段（约大拇指长度，太长容易卡嗓子）","蒜切成蒜末，备用","芹菜段入锅前尽可能沥干水分，甩得越干越好","炒锅烧热，放入 15 ml 猪油，油热后先撒入 2 g 盐","放入蒜末，小火炒 10 秒煸香","转大火，倒入芹菜段，快速翻炒 30 秒，立即出锅","出锅标准：芹菜看起来半生不熟、颜色翠绿、没有炒软塌，这时的口感最脆"],"tips":"* 芹菜选香芹（细梗品种）最佳，口感最脆嫩。普通芹菜也可以，但梗粗的需要纵向切细\n* 大火快炒是关键，芹菜下锅到出锅不超过 1 分钟。炒久了会变软变蔫，失去脆生的口感\n* 芹菜下锅前一定要尽量沥干水，水分太多会降低锅温，导致变成「煮」而不是「炒」\n* 用猪油炒比食用油更香，如果没有猪油，食用油也可替代","kcal":150.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E8%92%9C%E8%93%89%E7%82%92%E8%8A%B9%E8%8F%9C/%E8%92%9C%E8%93%89%E7%82%92%E8%8A%B9%E8%8F%9C.jpg"},{"id":"htc-a1b0c1fdfc06567c","name":"蒜蓉空心菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/蒜蓉空心菜/蒜蓉空心菜.md","ingredients":["空心菜","蒜末","盐","生抽","筷子","铲子"],"amountText":"每份：\n\n* 新鲜空心菜 250 g\n* 大蒜半个，切碎为蒜末\n* 食用油 45 ml\n* 盐 2 g\n* 白糖 3 g\n* 生抽 8 ml","steps":["空心菜洗净，去掉烂叶或者老梗，均匀切成 2 段或者 3 段（防止过长不好炒）","锅里先倒少量油，烧至微微冒烟，此时拿起锅将国内的热油向四周浸润，让油均匀覆盖锅底，然后再倒入剩余的油（热锅凉油法）。","放入蒜末，小火炒 10 到 15 秒煸香","尽快均匀地放入空心菜，开大火，左手拿铲子，右手拿筷子，配合将空心菜不停翻动，直至软化变绿。","接着不需使用筷子，而是使用铲子快速翻炒已软化的空心菜 15 - 20 秒，使之受热更均匀，撒入盐 2 g ，白糖 3 g，生抽 8 ml。","继续大火翻炒 10 秒，即可出锅。"],"tips":"* 空心菜尽量选择新鲜，鲜嫩的，否则炒出来口感可能会比较老\n* 实际放入空心菜的量可以根据锅的大小决定，建议不超过一个锅，否则太多的话开始的翻动阶段和后续的翻炒，容易掉出少量空心菜到灶台\n* 炒空心菜时，一定要开大火，这样空心菜才能快速变软的同时保持脆嫩的口感，大火也有利于炒出生抽的香味。","kcal":440.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E8%92%9C%E8%93%89%E7%A9%BA%E5%BF%83%E8%8F%9C/1.JPG"},{"id":"htc-92f286f58f84ff0a","name":"蒜蓉西兰花","course":"veg","category":"素菜","path":"dishes/vegetable_dish/蒜蓉西兰花.md","ingredients":["西兰花 1 个","大蒜 3-4 瓣","生抽","蚝油","白糖"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 西兰花 约 200 g （约 1/2 中等大小的西兰花）\n- 大蒜 3-4 瓣\n- 生抽 10 ml\n- 蚝油 5 ml\n- 白糖 2 g","steps":["将 西兰花 切成小朵，清洗干净。","将 大蒜 去皮，切成蒜末，备用。","锅中加入 1000 ml 饮用水，大火烧开。","放入 西兰花，保持大火 煮 2-3 分钟，至 西兰花 颜色变翠绿，口感变软。","将 煮好的 西兰花 捞出，沥干水分，摆入盘中，备用。","热锅，加入 10 ml 食用油。油温升高后，放入 大蒜末，小火煸炒出香味。","加入 10 ml 生抽，5 ml 蚝油，2 g 白糖，加入 30 ml 饮用水。","将锅中汤汁烧开。","将烧好的蒜蓉汁 均匀淋在盘中的 西兰花 上。"],"tips":"- 焯水时间不宜超过推荐时长，以免影响西兰花的口感和营养。\n- 如果想保留西兰花更脆的口感，可以缩短焯水时间。","kcal":187.0,"difficulty":"★★"},{"id":"htc-5086f352be3eacfd","name":"蒲烧茄子","course":"veg","category":"素菜","path":"dishes/vegetable_dish/蒲烧茄子.md","ingredients":["茄子","蒲烧汁","蜂蜜","白糖","生抽","老抽","料酒","水"],"amountText":"- 根据锅的类型决策不同量的油\n  - 不粘锅：油汇聚成滴后要散布在茄子的面积\n  - 铁锅：摊开后油可以刚好覆盖锅底\n- 1 个长的上小下大的茄子（注意不要使用浙茄和圆茄）\n- 1 份蒲烧汁\n  - 20 ml 蜂蜜\n  - 15 ml 白糖\n  - 40 ml 生抽\n  - 10 ml 老抽\n  - 20 ml 料酒\n  - 100 ml 水","steps":["茄子削皮、横着切成两段","蒸 5  分钟","纵向切开，不要切断，在两边切面各划 2~3 刀至可以摊平","煎至两面金黄","往茄子上浇蒲烧汁至没过 1/2 茄子高度","煎至背面上色，翻面\n同时收汁，若无法收汁可以加入水淀粉（生粉和水的比例在 1:4 到 1:10 根据收汁情况而定）","把剩下的蒲烧汁浇在茄子上","出锅，一份茄子烧蒲烧汁就烧好了"],"tips":"- 这个蒲焼き其实很中国，日式的蒲烧其实是烤的。\n- 灵魂其实在于蒲烧汁？也可以买现成的蒲烧汁。\n- 如果觉得腻可以在装盘后撒点切成 2~5 mm 的小葱，颜色搭配上也能不那么单调。\n- 炒茄子（鱼香茄子、酱爆茄子）墙裂推荐浙茄，细长所以切成滚刀块刚刚好，皮很嫩不像这里需要去皮，茄子的味道适中。","kcal":326.0,"difficulty":"★★★"},{"id":"htc-322c053e9c0d5664","name":"虎皮青椒","course":"veg","category":"素菜","path":"dishes/vegetable_dish/虎皮青椒/虎皮青椒.md","ingredients":["青椒","大蒜","白糖（灵魂）","醋","生抽","盐","砵或者有一定深度的碗"],"amountText":"每份：\n\n- 青椒 5 个，长度在 10-15cm 的最为合适\n- 大蒜 2-3 瓣\n- 油 20ml\n- 白糖 15g\n- 生抽 15ml\n- 香醋 15ml\n- 盐 4g","steps":["去掉青椒蒂，用自来水冲洗干净。","青椒切长片，平均一个青椒纵向切成 3-4 片即可。","大蒜去皮，切成碎末，体积在 2mm x 2mm x 2mm 即可。","调料 1：拿一个小碗倒入 20ml 油，将大蒜末放入其中。","调料 2：白糖、生抽、醋、盐全部倒入砵（碗）等容器，搅拌。","将 调料 1 倒入锅中，开火加热 5 成放入青椒，青椒片不要叠在一起，单独成片放置锅中。","用锅铲不停的按压青椒，合适的时候翻面。","翻炒约 2 分钟，待青椒表皮出现褶皱时，倒入 调料 2。","加大火候继续翻炒 30s 后即可出锅盛入盘中。"],"tips":"","kcal":341.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E8%99%8E%E7%9A%AE%E9%9D%92%E6%A4%92/%E8%99%8E%E7%9A%AE%E9%9D%92%E6%A4%92.jpg"},{"id":"htc-a4b59bbb98523c61","name":"蚝油三鲜菇","course":"veg","category":"素菜","path":"dishes/vegetable_dish/蚝油三鲜菇/蚝油三鲜菇.md","ingredients":["香菇","蟹味菇","白玉菇","小米辣","菜椒","食用油","盐","料酒","淀粉","生抽","鸡精","香葱","姜末","蚝油","西蓝花"],"amountText":"每份：\n\n* 鲜香菇 2 朵\n* 蟹味菇 30 g\n* 白玉菇 30 g\n* 小米辣 1 根\n* 菜椒 0.5 颗\n* 食用油 10 ml\n* 食用盐 5 g\n* 料酒 2 ml\n* 淀粉 10 g\n* 生抽 10 ml\n* 鸡精 3 g\n* 香葱 0.5 根\n* 姜末 1 粒\n* 蚝油 5 ml\n* 开水 350 ml\n* 西蓝花 100 g","steps":["蟹味菇、白玉菇 去掉根部泥土，掰散菌朵","香菇切片（每片厚度 0.5-1 cm，厚点相对薄点更有嚼劲）","生粉倒入小碗中，加入 50ml 水，搅拌生粉直至融化没有颗粒（即水淀粉）备用","水开，放入西蓝花，清水煮 3 分钟，放入碗中备用","洗锅烧开水，加入 5 g 食用盐，倒入蟹味菇、白玉菇、香菇，水煮 1 分钟","1 分钟后，捞出沥干水分","起锅烧油，待油开始冒小泡，放入姜末、小米辣、菜椒 煸炒 30 S","倒入三鲜菇，然后依次倒入生抽、蚝油、鸡精，翻炒均匀后，倒入水淀粉","中火烧干汁，加入料酒、葱花 出锅","摆上西蓝花"],"tips":"","kcal":222.0,"difficulty":"★★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E8%9A%9D%E6%B2%B9%E4%B8%89%E9%B2%9C%E8%8F%87/1.jpeg"},{"id":"htc-9aafc1145d54a0f4","name":"蚝油生菜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/蚝油生菜.md","ingredients":["生菜","蚝油","大蒜","生抽","盐","白糖","食用油"],"amountText":"这道菜分量和在川菜馆点的标准分量一样\n\n- 生菜 1 棵( 200 g ± 50 )\n- 蚝油 6-8 ml\n- 大蒜 4-5 瓣（做成蒜泥或切碎）\n- 生抽 6 ml\n- 盐 0.5 g\n- 白糖 1 g\n- 食用油 5-8 ml","steps":["生菜洗净并去掉烂菜叶。","热锅，先放 1 L 清水（凉），然后在锅内放入 2 ml - 3 ml 食用油和 0.5 g 盐，等待锅中的水煮沸。","水沸后，放入生菜，将每一片生菜叶都焯水 10 s。","捞出生菜，控干水份，摆盘 。","调汁：将生抽 10 ml 、蚝油 6-8 ml 、盐 0.5 g 、 白糖 1 g 放入碗中调匀，并加入 10-15 ml 清水（凉）搅拌均匀。","再开火，热锅，放入食用油 5-8 ml，油热放入蒜泥。","等待有蒜香飘出，倒入调好的汁，煮沸即可，立马关火。","将锅中的汤汁均匀地浇在生菜上。"],"tips":"这道菜富含维生素，做法简单，尝起来爽口又不上火。","kcal":125.0,"difficulty":"★★"},{"id":"htc-2130948c0fd24404","name":"西红柿炒鸡蛋","course":"veg","category":"素菜","path":"dishes/vegetable_dish/西红柿炒鸡蛋.md","ingredients":["西红柿","鸡蛋","食用油","盐","糖（可选）","葱花（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n* 西红柿 = 1 个（约 180g） * 份数\n* 鸡蛋 = 1.5 个 * 份数，向上取整\n* 食用油 = 4ml * 鸡蛋/个\n* 盐 = 1.5-2g * 份数\n* 糖 = 0-2g * 份数\n* 葱花 = 0-10g * 份数","steps":["西红柿洗净","可选：去掉西红柿的外表皮\n开水烫表皮，然后将西红柿放入冷水，剥去外皮","西红柿去蒂，切成边长不超过 4cm 的小块，即为 西红柿块","将鸡蛋打入碗中，加入 1g * 份数 的盐，搅匀，即为 鸡蛋液\n可以考虑向鸡蛋中加入 1ml 醋，这可以去除腥味，令鸡蛋更蓬松","热锅，加入食用油","油热后，倒入 鸡蛋液。翻炒至鸡蛋结为固体且颜色微微发黄，即为 半熟鸡蛋","关火。将 半熟鸡蛋 盛盘，重新开火\n注意：不要洗锅","加入 西红柿块，锅铲拍打并翻炒 20 秒，或至西红柿软烂","向锅中加入 半熟鸡蛋，翻炒均匀\n可以考虑加入 10ml 番茄酱和 50ml 清水，增加汤汁\n可以额外加入一些其它熟肉和材料","加入剩余的盐、糖（可选，如果倾向于甜味版本）、葱花（可选），翻炒均匀","关火，盛盘"],"tips":"这道菜根据不同的口味偏好，存在诸多版本，包括且不限于：\n\n* 快速做法：\n  - 直接在有半熟鸡蛋的锅中加入 西红柿块，与鸡蛋一起翻炒直至西红柿软烂\n  - 继续 第 10 步\n* 加入盐 改为 “加入两滴生抽”","kcal":252.0,"difficulty":"★★"},{"id":"htc-2a19546cdca86a1a","name":"西红柿豆腐汤羹","course":"veg","category":"素菜","path":"dishes/vegetable_dish/西红柿豆腐汤羹/西红柿豆腐汤羹.md","ingredients":["西红柿","鸡蛋","豆腐","食用油","盐","淀粉","鸡精","香葱","姜","开水"],"amountText":"每份：\n\n* 西红柿 1 个\n* 鸡蛋 1 个\n* 豆腐 100 g\n* 食用油 5 ml\n* 盐 2 g\n* 淀粉 5 g\n* 鸡精 2 g\n* 香葱 0.5 根\n* 姜 1 片\n* 开水 350 ml","steps":["西红柿切成小丁、鸡蛋打入碗中搅拌、豆腐切块备用","起锅烧油，放入姜片 5 S 后倒入入西红柿翻炒 30 S","锅中加入开水，汤水烧开，60 S 后到入鸡蛋液、豆腐块","汤水重新烧开后，加入水淀粉，沿一个方向搅拌 2 圈","加入鸡精、盐、香葱，30 S 后起锅"],"tips":"","kcal":242.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E8%A5%BF%E7%BA%A2%E6%9F%BF%E8%B1%86%E8%85%90%E6%B1%A4%E7%BE%B9/1.jpeg"},{"id":"htc-4d2ca8f35f3b92a5","name":"西葫芦炒鸡蛋","course":"veg","category":"素菜","path":"dishes/vegetable_dish/西葫芦炒鸡蛋/西葫芦炒鸡蛋.md","ingredients":["西葫芦","鸡蛋","西红柿（可选）","食用盐","食用油"],"amountText":"按照 2 人的份量：\n\n- 西葫芦 500g\n- 西红柿 100g\n- 鸡蛋 3 个\n- 食用油 10-20ml\n- 食用盐 6g","steps":["西红柿洗净，切成小块，备用","西葫芦洗净，切成边长约为 4cm 的菱形，备用","打三个鸡蛋到碗里，打散搅匀，备用","热锅，锅内放入 5ml - 10ml 食用油","倒入鸡蛋，保持翻炒至鸡蛋成固体，用锅铲分成小块后盛到碗里，备用","锅内放入 5ml - 10ml 食用油，倒入西红柿，炒至变软","倒入西葫芦一起翻炒均匀，放入 6g 食用盐，将火调小然后等待 4 - 5 分钟","倒入备用的鸡蛋，中火翻炒 15 秒","关火，盛盘"],"tips":"","kcal":224.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E8%A5%BF%E8%91%AB%E8%8A%A6%E7%82%92%E9%B8%A1%E8%9B%8B/%E8%A5%BF%E8%91%AB%E8%8A%A6%E7%82%92%E9%B8%A1%E8%9B%8B.jpeg"},{"id":"htc-d50d59c1ca77bcd1","name":"话梅煮毛豆","course":"veg","category":"素菜","path":"dishes/vegetable_dish/话梅煮毛豆/话梅煮毛豆.md","ingredients":["毛豆","话梅","食用盐"],"amountText":"每份：\n\n* 毛豆 300 g\n* 话梅 6 颗\n* 食用盐 2 g","steps":["清水加入食用盐，毛豆浸泡 15 分钟","加入开水，倒入毛豆、话梅，水煮 20-30 分钟","起锅开吃"],"tips":"","kcal":454.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E8%AF%9D%E6%A2%85%E7%85%AE%E6%AF%9B%E8%B1%86/1.jpeg"},{"id":"htc-9190d44233e72745","name":"酸辣土豆丝","course":"veg","category":"素菜","path":"dishes/vegetable_dish/酸辣土豆丝.md","ingredients":["土豆","大蒜","青椒","红椒","干辣椒","葱","生抽","陈醋","盐"],"amountText":"每份：\n\n- 土豆 240g（越细越长更好）\n- 大蒜 4 瓣\n- 青椒 0.5 个\n- 红椒 0.5 个\n- 干辣椒 3 个\n- 葱 1 根\n- 生抽 5ml\n- 陈醋 10ml\n- 盐 2g\n- 食用油 10-15ml","steps":["土豆去皮、切丝（或用刨丝器）。","切好的土豆丝用清水清洗，去除多余的淀粉，然后对土豆丝焯水 10 秒。沥干，备用。","葱切成葱花；大蒜拍碎切成蒜末（分为两等份备用）；干辣椒切小段；青红椒切丝。","热锅，小火热油，下入一半的葱花（葱白部分）、一半的蒜末和干辣椒爆香。","加入青红椒翻炒几下，加入土豆丝翻炒至变色。","加 5ml 生抽，10ml 陈醋，倒入剩下的一半蒜末和 2g 盐快速翻炒均匀。","出锅前撒上剩余的葱花，翻匀即可装盘。"],"tips":"- 清洗土豆丝淀粉一定要去干净，不然会全黏在一起\n- 加入蒜末、盐后应尽快出锅，保留蒜香以及避免破坏口感。","kcal":374.0,"difficulty":"★★"},{"id":"htc-2e8d27218fc69e2c","name":"金针菇日本豆腐煲","course":"veg","category":"素菜","path":"dishes/vegetable_dish/金针菇日本豆腐煲.md","ingredients":["金针菇","日本豆腐（玉子豆腐）","小米椒","生抽","蚝油","盐","糖","食用油"],"amountText":"每份：\n\n- 金针菇 1-2 把\n- 豆腐 2 袋\n- 小米椒 3-5 根，切碎\n- 蒜 2-3 瓣\n- 生抽 15ml\n- 蚝油 5ml\n- 老抽 3ml\n- 糖 3g\n- 食用油 10-15ml","steps":["豆腐切片，小火煎到两面金黄出锅备用。","切蒜成蒜末；将生抽，蚝油，老抽，糖，100ml 水调汁备用。","热锅放油，油热放小米椒、蒜末爆香，先放金针菇，炒软，把煎好的豆腐平铺在金针菇上，倒入#2 配好的料汁，焖 5 分钟，大火收汁。"],"tips":"- 金针菇一定要先炒软\n- 豆腐尽量不要翻炒，容易碎","kcal":606.0,"difficulty":"★★"},{"id":"htc-29dc63b5178d6725","name":"金钱蛋","course":"veg","category":"素菜","path":"dishes/vegetable_dish/金钱蛋.md","ingredients":["鸡蛋","线椒","小米辣","豆瓣酱","蒜","小葱","玉米淀粉（可选）","食用油","生抽","蚝油","糖"],"amountText":"每次制作前需要确定计划做几份。一份正好够 2 个人吃。\n\n每份：\n\n- 鸡蛋 5 个\n- 玉米淀粉 40 g\n- 食用油 20-35 ml\n- 线椒 15 g\n- 小米辣 6-15 g（约 2-5 个）\n- 豆瓣酱 15 ml\n- 蒜 10 g（约 2-3 瓣）\n- 小葱 3 g（约 1-2 根）\n- 生抽 15 ml\n- 蚝油 15 ml\n- 糖 5 g","steps":["鸡蛋冷水下锅，大火煮开转小火煮 8 分钟","用自来水冲凉，方便剥皮","蒜切沫（粒径不大于 1 mm），线椒和小米辣切小粒（约 2-3 mm）","每个熟鸡蛋沿短轴切成体积类似的 4 份","如果打算沾淀粉，每片鸡蛋粘上淀粉，抖掉多余的淀粉","锅内放入 25 ml 油（如果不沾淀粉，放 20 ml），放入熟鸡蛋片","煎至微焦黄后，补 10 ml 油（如果不沾淀粉，补 10 ml），翻面","第二面微黄后，加入线椒、小米辣、蒜末煎制约一分钟，翻面","接着加豆瓣酱煎制约几十秒，翻面","生抽、耗油、糖调成汁，轻轻颠锅后即可出锅"],"tips":"- 原汁原味的做法建议放 15 g，不能吃辣的减少到 6 g，还可以剔除辣椒籽\n- 推荐使用不粘锅，使用不粘锅时初次放油可以减少 5 ml\n- 应确保鸡蛋剥皮时已经完全凝固\n- 不宜过度翻炒，容易散\n- 参考资料：【步骤图】湘菜馆-金钱蛋的做法_湘菜馆-金钱蛋的做法步骤_家常菜_下厨房","kcal":427.0,"difficulty":"★★★"},{"id":"htc-7ddb62ef1001d348","name":"陕北熬豆角","course":"veg","category":"素菜","path":"dishes/vegetable_dish/陕北熬豆角.md","ingredients":["豆角","土豆","西红柿","螺丝椒（可选）","盐","生抽","五香粉","蚝油","葱","姜","蒜"],"amountText":"注意，受食材个体影响，本菜谱为 2 人份菜谱\n\n- 豆角 300g * 2 人\n- 土豆 1 个 * 2 人\n- 西红柿 1 个 * 2 人\n- 螺丝椒（可选）2 个 * 2 人\n- 盐 6g * 2 人\n- 生抽 6ml * 2 人\n- 五香粉 3g * 2 人\n- 蚝油 6ml * 2 人\n- 葱 3 圈\n- 姜 2g\n- 蒜 2 颗\n- 香菜碎（可选）根据口味加","steps":["葱切花，蒜切沫，姜切丝，备用。","豆角去筋，切*2-10cm*小段，备用。","土豆去皮，切*1cm³*小块，备用。","西红柿去皮，切*1cm³*小块，备用。","辣椒去仔，切*0.15cm 宽*条，备用。","起锅烧油(10ml - 15ml)，冒烟后放入葱姜蒜，翻炒至闻到葱姜蒜香味；","加入豆角，翻炒至变色（青绿色变为翠绿色）；","加入土豆块，翻炒 30s；","加入热水（水面刚刚漫过菜），盖上锅盖熬至土豆*变软*（可以用筷子确认）；","加入西红柿块，加入盐，生抽，蚝油，五香粉，辣椒，熬至西红柿成汁（注意搅拌，防止糊锅）；","加入香菜碎，出锅。"],"tips":"- 加入西红柿后开始继续熬制后，需要偶尔翻搅防止糊底","kcal":191.0,"difficulty":"★★"},{"id":"htc-598880791fadadb7","name":"雷椒皮蛋","course":"veg","category":"素菜","path":"dishes/vegetable_dish/雷椒皮蛋.md","ingredients":["皮蛋","长条青椒（有些叫线椒，后面介绍以“青椒”代替）","葱","蒜","小米辣(可选）","食用油","生抽","陈醋","白糖","香油","深一点的小铁盆"],"amountText":"每份：\n\n- 皮蛋 2 个\n- 青椒 4 根 （长 10-15cm，宽 2-4cm）\n- 葱 （大约 10cm 即可，葱绿最佳）\n- 蒜 3-4 瓣\n- 食用油 10-20ml\n- 生抽 15-20ml\n- 陈醋 15-20ml\n- 白糖 6-10g\n- 香油 5-7ml\n- 小米辣 3-4 颗","steps":["青椒清洗，去除根部，侧面切开，去除内部的子后在案板压平，备用（一定要去除青椒子，否则会在锅里炸开）","葱切成半厘米小段，备用","蒜去皮，切成碎末，备用","皮蛋去皮，备用","小米辣，切成 5-10mm 的小段，备用","热锅，锅内放入 10ml - 20ml 食用油","放入全部青椒，改小火保持锅子温度，煎至青椒变软（可以用筷子试一下，插入即透即可）","关火，将皮蛋和青椒放入小铁盆中","方法 1： 有擀面杖且砸东西不会吵到邻居：用擀面杖的一头在小盆中砸击皮蛋和青椒，至皮蛋与青椒混合（选项）","方法 2：将青椒用手撕开，撕成大约半厘米的条状，用叉子将皮蛋压碎（选项）","小米辣","倒入生抽，陈醋，白糖，香油，以及其他未使用的备用食材","均匀搅拌"],"tips":"","kcal":448.0,"difficulty":"★★"},{"id":"htc-cf76d9b00d1d4cfd","name":"韭菜炒蛋","course":"veg","category":"素菜","path":"dishes/vegetable_dish/韭菜炒蛋/韭菜炒蛋.md","ingredients":["韭菜","鸡蛋","食用油","盐"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n* 韭菜 = 100g * 份数\n* 鸡蛋 = 2 个 * 份数\n* 食用油 = 10ml * 份数\n* 盐 = 2g * 份数","steps":["韭菜洗净，沥干水分","韭菜切成约 3cm 长的小段，即为 韭菜段","将鸡蛋打入碗中，搅匀，即为 鸡蛋液","热锅，加入食用油","油热后，倒入 鸡蛋液，快速翻炒至鸡蛋凝固成块，盛出备用，即为 炒好的鸡蛋","锅中再加 5ml 食用油，放入 韭菜段，大火快速翻炒 30 秒","向锅中加入 炒好的鸡蛋，翻炒均匀","加入盐，翻炒均匀","关火，盛盘"],"tips":"* 韭菜炒蛋讲究大火快炒，韭菜炒久了容易失去香气和脆嫩口感\n* 如果喜欢韭菜更软烂，可以适当延长翻炒时间","kcal":180.0,"difficulty":"★★"},{"id":"htc-708eac43f7297750","name":"鸡蛋火腿炒黄瓜","course":"veg","category":"素菜","path":"dishes/vegetable_dish/鸡蛋火腿炒黄瓜.md","ingredients":["黄瓜","鸡蛋","火腿肠","盐","生抽","红尖椒（可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人吃。\n\n每份：\n\n- 黄瓜 1 根（约 200g）\n- 鸡蛋 2 个\n- 火腿肠 1 根（约 40g）\n- 红尖椒 1 个（可选）\n- 食用油 10ml\n- 生抽 3ml\n- 盐 2g","steps":["黄瓜洗净，切半圆形片，备用","火腿切半圆形片，备用","红尖椒（可选）切碎，备用","将鸡蛋打入碗中，搅匀，即为 鸡蛋液","热锅里倒 5ml 食用油","油热后转小火，倒入打散的鸡蛋液，用筷子划散，翻炒至鸡蛋结为固体且颜色微微发黄，即为 半熟鸡蛋，盛出备用","不用洗锅，往锅内倒入 5ml 食用油，倒入黄瓜片大火翻炒 1 分钟","把 半熟鸡蛋 倒入锅中，调入 2g 盐、3ml 生抽，立刻倒入火腿片和辣椒碎（可选）翻炒均匀","关火，盛盘"],"tips":"- 火腿是咸的，要在调味后才加入，这样不会让火腿也沾上盐","kcal":337.0,"difficulty":"★★"},{"id":"htc-ecae5220671c39af","name":"微波炉鸡蛋羹","course":"veg","category":"素菜","path":"dishes/vegetable_dish/鸡蛋羹/微波炉鸡蛋羹.md","ingredients":["每次制作可以最多制作三份。超过 3 人需要的情况下，需要分多次制作。","鸡蛋","水"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人食用\n\n总量：\n\n- 鸡蛋 2 个 * 份数\n- 水 200ml * 份数\n- 虾皮 10 个 * 份数（可选）\n- 葱 5g *份数（可选）\n- 盐 3g * 份数\n- 酱油（可选）\n- 芝麻油（香油） 1ml（可选）","steps":["将鸡蛋打入可使用微波炉加热的陶瓷碗中，使用筷子将其打散。","加入水和盐，搅拌均匀。","将虾皮放入碗中，搅拌均匀，保证所有虾皮不会堆积在一起。","葱切碎至边长 0.6±3mm 状，放入碗中搅拌均匀。","将此碗及内容物放入微波炉中，容器表面覆盖保鲜膜或以可微波瓷盘加盖（注意：不得密封，必须留有涨缩量）加热 2 分钟(500W)。","小心地取下保鲜膜或其他覆盖物，然后继续加热 2 分钟。","若微波炉不带旋转式加热盘，将碗缓慢的水平旋转 180 度，以确保内容物加热均匀。","放入芝麻油。","小心地从微波炉中拿出碗（真的很烫）。","如果选择放入酱油，则确保酱油在鸡蛋羹表面流动后能以最薄的形式沾满鸡蛋羹表面即可。","开心的享受鸡蛋羹"],"tips":"- 鸡蛋 1 个约为 50±5g。若使用其他品种蛋品可按比例增减水量。\n\n- 一定要确保将鸡蛋打散，否则可能会发生轻度鸡蛋爆炸。\n\n- 鸡蛋和水不能超过碗容量的 2/3，否则可能发生溢出。","kcal":160.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E9%B8%A1%E8%9B%8B%E7%BE%B9/%E5%BE%AE%E6%B3%A2%E7%82%89%E9%B8%A1%E8%9B%8B%E7%BE%B9.jpg"},{"id":"htc-9dff14f76013f6e0","name":"蒸箱鸡蛋羹","course":"veg","category":"素菜","path":"dishes/vegetable_dish/鸡蛋羹/蒸箱鸡蛋羹.md","ingredients":["鸡蛋","食用盐","食用油","生抽（可选）","蒸箱"],"amountText":"按照 1 人的份量：\n\n- 鸡蛋 1 个\n- 食用盐 1g\n- 食用油 5ml\n- 生抽 / 味极鲜 6ml（可选调味）","steps":["一个鸡蛋放入碗中打散","向碗中加入鸡蛋体积 1.0-1.5 倍 60 度纯净水，并且搅拌均匀\n正确范围内水越少弹，水越多越嫩\n注意：超出范围后，水越少会口感变得太弹，水越多会变得太稀","加入食用盐 1g\n盐起到了重要的增加底味和凝固作用","加入食用油 5ml","过滤蛋液，去掉蛋液中的浮沫（可选，不过滤蒸出来的蛋会有气泡导致不好看）","确认蒸箱的水源已经补充至足够（若不确定，可把水槽补满）","将已经完全搅拌均匀的鸡蛋液碗放入蒸箱","调节至100摄氏度蒸 10 分钟","打开蒸箱 （注意：蒸箱在开启时会有蒸气瞬间喷出，注意缓慢开启）","出锅（可加入生抽调味）","享用"],"tips":"","kcal":118.0,"difficulty":"★★★"},{"id":"htc-afbed08955789550","name":"鸡蛋羹","course":"veg","category":"素菜","path":"dishes/vegetable_dish/鸡蛋羹/鸡蛋羹.md","ingredients":["鸡蛋","食用盐","香油","生抽 / 味极鲜","白醋（可选）","藤椒油（可选）"],"amountText":"按照 1 人的份量：\n\n- 鸡蛋 2 个\n- 食用盐 3g\n- 香油（或芝麻油） 2-4ml\n- 生抽 / 味极鲜 8ml\n- 白醋（或料酒） 2ml（可选）","steps":["两个鸡蛋放入碗中打散","加入食用盐 3g\n盐起到了重要的增加底味和凝固作用","加入 2ml 白醋，去除鸡蛋的腥味（可选）\n加入米醋也行，但米醋的颜色会使鸡蛋微微发黑\n还可以加入料酒，同样具有去腥的作用，且没有醋的酸味","向碗中加入鸡蛋体积 1-1.5 倍的 70 度纯净水，并且搅拌均匀\n1 倍的水鸡蛋更弹，1.5 倍的水鸡蛋更嫩","过滤蛋液，去掉蛋液中的浮沫（可选，不过滤蒸出来的蛋会有气泡导致不好看）","向任意一口锅中加入 300-500ml 清水，水烧开后，放入盛有鸡蛋液的碗\n蒸碗要盖上一个盖子，倒扣一个有凹槽的铁碟子，或者使用保鲜膜来减少水汽进入，这是为了避免其变成蜂窝状","蒸煮步骤（二选一）","开中火蒸10 分钟, 10 分钟之后关火再闷上5 分钟。","开大火蒸5 分钟，要保持锅中水一直处于沸腾状态，否则要延长时间。每隔2 分钟开盖一次释放水蒸气，开盖过晚蛋羹容易变成蜂窝状；开盖太早/频繁蒸的时间需要久一些。","如何判断已经熟了？\n晃动碗，蛋羹不再处于液体状态，拥有类似果冻的 Q 弹状态即可出锅。","出锅","加入香油和生抽即可享用\n也可用藤椒油代替香油，增加麻爽口感"],"tips":"上面介绍的是基础水蒸蛋做法，可以在此基础上派生，添加诸如火腿肠、肉馅、虾皮等材料，丰富鸡蛋羹的口感。","kcal":168.0,"difficulty":"★★","photoUrl":"https://github.com/Anduin2017/HowToCook/blob/58c1b9af7900a9489c340bca39ef94a9a62314b1/dishes/vegetable_dish/%E9%B8%A1%E8%9B%8B%E7%BE%B9/%E9%B8%A1%E8%9B%8B%E7%BE%B9.jpg"},{"id":"htc-a1b5c702a8129858","name":"鸡蛋花","course":"veg","category":"素菜","path":"dishes/vegetable_dish/鸡蛋花/鸡蛋花.md","ingredients":["鸡蛋","白糖 （可选，制作甜口）","食盐 （可选，制作咸口）","搅拌器 （可选）"],"amountText":"每次制作前需要确定计划做几份。一份正好够 1 个人吃。\n\n每份：\n\n- 鸡蛋 1 个 （去壳后约 50 g）\n- 沸水 100 - 150 ml\n- 白糖 5 - 10 g （如制作甜口）\n- 食盐 1 - 2 g （如制作咸口）","steps":["将鸡蛋打入碗中。","使用筷子或搅拌器，顺着一个方向搅打蛋液，直至蛋清与蛋黄完全混合均匀，颜色一致。（此过程约需 1 - 2 分钟）","将糖或盐等调味料加入蛋液中，略微搅匀。","准备刚烧开的、100 ℃ 的沸水。","一边用筷子快速搅拌碗中的蛋液，一边将沸水以细流状冲入蛋液中。确保沸水与蛋液充分混合。","持续搅拌片刻，直至蛋液被完全烫熟，形成均匀的淡黄色蛋花。"],"tips":"- 为了防止生鸡蛋中可能含有的沙门氏菌，建议使用刚烧开的、100 ℃ 的滚水，瞬间将鸡蛋液完全烫熟。","kcal":107.0,"difficulty":"★"}]}
; }
  };
  const cache = {};
  function require(id) {
    if (cache[id]) return cache[id].exports;
    if (!factories[id]) throw new Error('module not found: ' + id);
    const module = { exports: {} };
    cache[id] = module;
    factories[id](module, module.exports, require);
    return module.exports;
  }
  const recipes = require('data/recipes');
  const articles = require('data/articles');
  const meta = require('data/meta');
  const utils = require('data/recipe-utils');
  const planner = require('planner');
  window.NUANYUE = {
    RECIPES: recipes.RECIPES,
    RECIPE_MAP: recipes.RECIPE_MAP,
    ARTICLES: articles.ARTICLES,
    ARTICLE_MAP: articles.ARTICLE_MAP,
    planner,
    data: meta,
    utils: Object.assign({}, utils, { imageForRecipe: recipes.imageForRecipe })
  };
})();
