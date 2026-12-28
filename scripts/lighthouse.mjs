/**
 * Lighthouse check for every page in the sitemap, on mobile and desktop.
 * Fails when any category scores below 90.
 *
 * Performance varies between runs with the load on the computer, so each page is
 * measured RUNS times (default 3) and the median run counts, as Lighthouse advises.
 * The lowest score is printed too.
 *
 *   npm run build && npm start          (terminal 1)
 *   npm run audit:web                   (terminal 2: all pages)
 *   npm run audit:web -- / /pms         (only these pages)
 *   BASE_URL=https://www.cwhotelia.com RUNS=5 npm run audit:web
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { launch } from 'chrome-launcher';
import lighthouse, { desktopConfig } from 'lighthouse';

const BASE_URL = (process.env.BASE_URL ?? 'http://localhost:3000').replace(
  /\/+$/,
  ''
);
const MIN_SCORE = 90;
const RUNS = Math.max(1, Number(process.env.RUNS) || 3);
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];

async function sitemapPaths() {
  const response = await fetch(`${BASE_URL}/sitemap.xml`);
  if (!response.ok) throw new Error(`Sitemap returned ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    ([, url]) => new URL(url).pathname
  );
}

async function audit(path, device, port) {
  const result = await lighthouse(
    `${BASE_URL}${path}`,
    { port, output: 'html', onlyCategories: CATEGORIES },
    device === 'desktop' ? desktopConfig : undefined
  );
  if (!result) throw new Error(`No result for ${path}`);
  const { runtimeError } = result.lhr;
  if (runtimeError) throw new Error(`${path}: ${runtimeError.message}`);
  return result;
}

const performanceOf = (result) =>
  Math.round(result.lhr.categories.performance.score * 100);

const args = process.argv.slice(2);
const paths = args.length > 0 ? args : await sitemapPaths();
const chrome = await launch({ chromeFlags: ['--headless=new'] });
await mkdir('reports', { recursive: true });

const rows = [];
try {
  await audit(paths[0], 'mobile', chrome.port); // warm-up, not counted
  for (const path of paths) {
    for (const device of ['mobile', 'desktop']) {
      const results = [];
      for (let run = 0; run < RUNS; run++) {
        results.push(await audit(path, device, chrome.port));
      }
      results.sort((a, b) => performanceOf(a) - performanceOf(b));
      const result = results[Math.floor(RUNS / 2)];
      const { categories, audits } = result.lhr;
      const scores = Object.fromEntries(
        CATEGORIES.map((id) => [id, Math.round(categories[id].score * 100)])
      );
      const row = {
        path,
        device,
        ...scores,
        lowest: performanceOf(results[0]),
        LCP: audits['largest-contentful-paint'].displayValue,
        CLS: audits['cumulative-layout-shift'].displayValue,
        TBT: audits['total-blocking-time'].displayValue,
      };
      rows.push(row);
      const name = path === '/' ? 'home' : path.slice(1).replaceAll('/', '_');
      await writeFile(`reports/${name}-${device}.html`, result.report);
      await writeFile(
        `reports/${name}-${device}.json`,
        JSON.stringify(result.lhr)
      );
      console.log(JSON.stringify(row));
    }
  }
} finally {
  await chrome.kill();
}

console.table(rows);
const failed = rows.filter((row) =>
  CATEGORIES.some((id) => row[id] < MIN_SCORE)
);
if (failed.length > 0) {
  console.error(`${failed.length} result(s) below ${MIN_SCORE}.`);
  process.exitCode = 1;
} else {
  console.log(`All ${rows.length} results are ${MIN_SCORE} or higher.`);
}
