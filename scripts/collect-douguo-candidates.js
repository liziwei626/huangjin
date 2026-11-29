'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const { performance } = require('node:perf_hooks');
const { setTimeout: sleep } = require('node:timers/promises');
const { readDouguoPage, siteSources } = require('./crawler/adapters');
const { parseRobots, robotsAllows, USER_AGENT } = require('./crawler/request');

const exec = promisify(execFile);
const site = siteSources.douguo;
const origin = new URL(site.homepage).origin;
const outputRoot = path.join(__dirname, '..', '.private', 'douguo-candidates');
const categories = ['产妇', '哺乳期', '汤'];
const listingLimit = 2;
const detailsPerListing = 2;

async function curlPage(url, direct) {
  const { stdout } = await exec('curl', [
    '-q', '--silent', '--show-error', '--connect-timeout', '5', '--max-time', '15',
    '--proto', '=https', '--user-agent', USER_AGENT, '--max-filesize', '4194304',
    '--write-out', '\n%{http_code}', ...(direct ? ['--noproxy', '*'] : []), '--', url
  ], { encoding: 'buffer', maxBuffer: 4 * 1024 * 1024 + 16 }).catch((error) => {
    const status = Number(error.stdout?.subarray(-3));
    if (status) throw new Error(`HTTP ${status} 后传输失败（curl ${error.code}）`);
    throw new Error(`curl 传输失败（${error.code}）`, { cause: error });
  });
  return { status: Number(stdout.subarray(-3)), body: stdout.subarray(0, -4) };
}

function createTransport(fetchPage = curlPage) {
  let lastFinished = -Infinity;
  let direct = true;
  let rules;
  let delay = site.delayMs;

  async function send(url) {
    const wait = delay - (performance.now() - lastFinished);
    if (wait > 0) await sleep(Math.ceil(wait));
    try {
      return await fetchPage(url.href, direct);
    } finally {
      lastFinished = performance.now();
    }
  }

  return async function request(href) {
    const url = new URL(href);
    if (url.origin !== origin || url.username || url.password) throw new Error('链接超出豆果采集范围');
    if (!rules) {
      const robots = new URL('/robots.txt', origin);
      let response;
      try {
        response = await send(robots);
      } catch (error) {
        // Only a connection failure can trigger egress fallback, never an HTTP refusal.
        if (![5, 6, 7, 28].includes(error.cause?.code ?? error.code)) throw error;
        direct = false;
        response = await send(robots);
      }
      if (response.status === 404 || response.status === 410) rules = [];
      else if (response.status === 200) {
        if (response.body.length > 512 * 1024 || /^\s*</.test(response.body.toString('utf8'))) {
          throw new Error('robots.txt 响应格式不符或超出大小限制');
        }
        rules = parseRobots(response.body);
        // A conservative upper bound also honors delays longer than the current site minimum.
        for (const [, seconds] of response.body.toString('utf8').matchAll(/^\s*crawl-delay\s*:\s*(\d+(?:\.\d+)?)\s*(?:#.*)?$/gim)) {
          delay = Math.max(delay, Math.ceil(Number(seconds) * 1000));
        }
        if (delay > 60000) throw new Error('robots.txt 要求的间隔超出本批次范围');
      } else throw new Error(`robots.txt 返回 HTTP ${response.status}`);
    }
    if (!robotsAllows(url, rules)) throw new Error('robots.txt 禁止访问本页');
    const { status, body } = await send(url);
    if (status !== 200) throw new Error(`HTTP ${status}`);
    return body;
  };
}

async function collect(request = createTransport()) {
  const summary = { source: 'douguo', categories, listingLimit, detailsPerListing, pages: [], failures: [], candidates: 0 };
  const recipes = new Map();
  async function read(url, category, kind, page) {
    const entry = { category, kind, page, url };
    summary.pages.push(entry);
    try {
      const result = readDouguoPage(await request(url), url);
      entry.status = 'ok';
      return result;
    } catch (error) {
      entry.status = 'failed';
      summary.failures.push({ ...entry, reason: error.message });
      throw error;
    }
  }

  try {
    for (const category of categories) {
      const start = `${origin}/caipu/${encodeURIComponent(category)}`;
      let url = start;
      const visited = new Set();
      for (let page = 1; url && page <= listingLimit; page++) {
        visited.add(url);
        const listing = await read(url, category, 'listing', page);
        for (const href of listing.detailLinks.slice(0, detailsPerListing)) {
          if (!recipes.has(href)) {
            const detail = await read(href, category, 'detail', page);
            const { recipe } = detail.records[0];
            recipes.set(href, { ...recipe, source: 'douguo', reviewStatus: 'candidate', discoveryCategories: [] });
          }
          const candidate = recipes.get(href);
          if (!candidate.discoveryCategories.includes(category)) candidate.discoveryCategories.push(category);
        }
        url = listing.next.map((href) => {
          const next = new URL(href);
          next.hash = '';
          return next.href;
        }).find((href) => {
          const next = new URL(href);
          const pathname = new URL(start).pathname;
          return next.origin === origin && !next.username && !next.password && !visited.has(href) &&
            (next.pathname === pathname || next.pathname.startsWith(`${pathname}/`));
        });
      }
    }
  } catch (error) {
    // Preserve progress and stop every category after the first failed page.
    if (!summary.failures.length) throw error;
  }
  summary.candidates = recipes.size;
  return { summary, recipes: [...recipes.values()] };
}

async function saveBatch({ summary, recipes }) {
  await fs.mkdir(outputRoot, { recursive: true, mode: 0o700 });
  await fs.writeFile(path.join(outputRoot, '.gitignore'), '*\n', { flag: 'wx', mode: 0o600 }).catch((error) => {
    if (error.code !== 'EEXIST') throw error;
  });
  const out = await fs.mkdtemp(path.join(outputRoot, 'batch-'));
  const save = (filename, value) => fs.writeFile(path.join(out, filename), `${JSON.stringify(value, null, 2)}\n`, { flag: 'wx', mode: 0o600 });
  if (recipes.length) await save('candidates.json', { schemaVersion: 1, source: 'douguo', recipes });
  await save('report.json', summary);
  return out;
}

async function main() {
  const { summary, recipes } = await collect();
  const out = await saveBatch({ summary, recipes });
  console.log(`采集汇总已保存到 ${out}，候选 ${recipes.length} 条，失败 ${summary.failures.length} 次`);
  if (summary.failures.length) process.exitCode = 1;
}

if (require.main === module) main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});

module.exports = { collect, createTransport, saveBatch };
