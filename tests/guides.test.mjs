import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(`dist/${path}index.html`, 'utf8');
const base = new URL(process.env.SITE_URL || 'https://pocketaloud.com/');
if (!base.pathname.endsWith('/')) base.pathname += '/';
const indexes = { en: 'guides/', de: 'de/ratgeber/' };

for (const [lang, index] of Object.entries(indexes)) {
  test(`${lang}: the homepage navigation leads to the guide library`, () => {
    const home = read(lang === 'en' ? '' : 'de/');
    const nav = home.match(/<nav[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(nav?.includes(`href="${base.pathname}${index}"`), `Missing link to ${index}`);
    assert.match(read(index), /<h1[ >]/);
  });

  test(`${lang}: guides are discoverable, paired and playable`, () => {
    const links = [...read(index).matchAll(/<a class="guide-card" href="([^"]+)"/g)].map(m => m[1]);
    const paths = new Set(links);
    assert.ok(paths.size >= 5, `Expected at least five guides in ${index}`);
    assert.equal(paths.size, links.length);
    const other = lang === 'en' ? 'de' : 'en';
    const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
    for (const path of [base.pathname + index, ...paths]) {
      assert.ok(path.startsWith(base.pathname + index));
      const page = read(path.slice(base.pathname.length));
      const url = new URL(path, base).href;
      assert.ok(sitemap.includes(`<loc>${url}</loc>`));
      assert.ok(page.includes(`rel="canonical" href="${url}"`));
      assert.ok(page.includes(`hreflang="${lang}" href="${url}"`));
      const alternate = page.match(/class="locale" href="([^"]+)"/)[1];
      assert.ok(alternate.startsWith(base.pathname + indexes[other]));
      assert.ok(page.includes(`hreflang="${other}" href="${new URL(alternate, base)}"`));
      const translation = read(alternate.slice(base.pathname.length));
      assert.ok(translation.includes(`class="locale" href="${path}"`));
      const json = page.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1];
      const meta = JSON.parse(json)['@graph'][1];
      assert.equal(meta.inLanguage, lang);
      assert.equal(meta.url, url);
      assert.equal((page.match(/<h1[ >]/g) || []).length, 1);
      assert.doesNotMatch(page, /<(?:script|img|audio|source)\b[^>]*\ssrc="https?:|<iframe|\sautoplay\b/i);
      if (!paths.has(path)) {
        assert.equal(meta['@type'], 'CollectionPage');
        continue;
      }
      assert.equal(meta['@type'], 'Article');
      assert.match(page.match(/<nav[^>]*>([\s\S]*?)<\/nav>/)?.[1], /href="#listen"/);
      assert.match(page, /<article\b/);
      assert.match(page, /<audio controls preload="none"/);
      assert.match(page, /play\.google\.com\/store\/apps\/details\?id=com\.werkstattl\.englisay2/);
      const shot = page.match(/<figure[^>]*>\s*<img src="([^"]+)"[^>]+alt="[^"]+"/);
      assert.ok(shot?.[1].startsWith(`${base.pathname}screens/${lang}-`));
      assert.ok(readFileSync(`dist/${shot[1].slice(base.pathname.length)}`).length > 1000);
    }
  });
}
