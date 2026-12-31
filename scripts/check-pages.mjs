import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = 'dist';
const base = 'https://www.cloudconcreteseattle.com';
const read = path => readFileSync(join(dist, path), 'utf8');
const xml = read('sitemap.xml');
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replaceAll('&amp;', '&'));
const urls = new Set(locs);
assert.equal(urls.size, locs.length, 'Duplicate URLs in sitemap');
assert(urls.has(base + '/case-studies/'), 'Project guides index missing');
assert(locs.some(u => u.startsWith(base + '/case-studies/') && u !== base + '/case-studies/'), 'No project guides built');
assert(/noindex/.test(read('404.html')), 'Missing error page');
for (const entry of readdirSync(dist, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || entry.name !== 'index.html') continue;
  const dir = relative(dist, entry.parentPath);
  const url = base + (dir ? '/' + dir : '') + '/';
  const html = read(join(dir, entry.name));
  if (html.includes('name="robots" content="noindex')) {
    assert(!urls.has(url), 'Noindex URL listed in sitemap ' + url);
    continue;
  }
  assert(urls.delete(url), 'Built page missing from sitemap ' + url);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1].replace(/&(?:amp|#38|#x26);/gi, '&');
  assert.equal(canonical, url, 'Unexpected canonical on ' + url);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, 'Require a single page heading on ' + url);
  if (dir.startsWith('case-studies/')) {
    assert(!html.includes('[X]') && html.includes('<h2'), 'Incomplete guide ' + url);
  }
}
assert.deepEqual([...urls], [], 'Sitemap contains routes that were not built');
console.log('Checked', locs.length, 'canonical URLs against the build.');
