import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const read = file => readFileSync(file, 'utf8');
const base = new URL(process.env.SITE_URL || 'https://pocketaloud.com/');
if (!base.pathname.endsWith('/')) base.pathname += '/';

for (const [locale, page] of [['en', ''], ['de', 'de/']]) {
  test(`${locale}: the built page works under the deployed base path`, () => {
    assert.ok(existsSync(`dist/${page}index.html`), `Missing built ${locale} page`);
    const html = read(`dist/${page}index.html`);
    assert.ok(html.includes(`lang="${locale}"`));
    assert.ok(html.includes(`rel="canonical" href="${new URL(page, base)}"`));
    assert.match(html, /hreflang="de"/);
    assert.match(html, /hreflang="en"/);
    assert.match(html, /https:\/\/play.google.com\/store\/apps\/details\?id=com\.werkstattl\.englisay2/);
    const source = 'https://github.com/Werkstattl/pocketaloud';
    assert.ok(html.includes(`href="${source}"`), 'Missing direct app repository link');
    assert.ok(html.includes(`href="${source}/blob/main/docs/USAGE.md"`), 'Missing direct user guide link');
    const note = html.match(/<p class="note">([^<]+)<\/p>/)?.[1];
    assert.ok(note && !note.includes('NativeVoice'), 'Remove the outdated Play notice');
    assert.match(note, locale === 'de' ? /Kostenlos/ : /free/);
    assert.match(html, locale === 'de' ? /In welchen Sprachen/ : /Which languages/);
    assert.ok(html.includes('https://werkstattl.com/legal/nativevoice-privacy/'));
    assert.ok(html.includes('https://werkstattl.com/legal/nativevoice-terms-of-use/'));
    assert.match(html, /Premium/);
    assert.match(html, /3×/);
    assert.doesNotMatch(html, /\(beta\)/i);
    assert.match(html, /<audio\b[^>]*preload="none"/);
    assert.doesNotMatch(html, /<iframe\b|\sautoplay\b|<form\b/i);
    for (const [, ref] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
      if (ref.startsWith('#')) {
        assert.ok(html.includes(`id="${ref.slice(1)}"`), `Missing fragment ${ref}`);
        continue;
      }
      if (ref.startsWith('https://') && !ref.startsWith(base.origin + '/')) continue;
      const path = new URL(ref, new URL(page, base)).pathname;
      assert.ok(path.startsWith(base.pathname), `Outside base: ${path}`);
      assert.ok(existsSync(resolve('dist', path.slice(base.pathname.length))), `Missing ${path}`);
    }
    assert.doesNotMatch(html, /<(?:script|img|audio|source)\b[^>]*\ssrc="https?:/i);
    assert.ok(read('dist/sitemap.xml').includes(`<loc>${new URL(page, base)}</loc>`));
  });

  test(`${locale}: the trailer is an outbound link, not an embedded player`, () => {
    const html = read(`dist/${page}index.html`);
    const video = 'https://www.youtube.com/watch?v=qldeh4Vk5ys';
    const trailer = html.match(/<a class="trailer"[^>]*>[\s\S]*?<\/a>/)?.[0];
    assert.ok(trailer?.includes(`href="${video}"`), 'Missing PocketAloud trailer');
    assert.ok(trailer.includes('target="_blank"') && trailer.includes('rel="noopener noreferrer"'));
    assert.match(trailer, /aria-label="[^"]*YouTube[^"]+"/);
    assert.ok(trailer.includes(`src="${base.pathname}trailer-${locale}.jpg"`));
    assert.match(trailer, /0:26/);
    const privacy = html.match(/<details id="privacy">([\s\S]*?)<\/details>/)?.[1];
    assert.ok(privacy?.includes('YouTube'));
    assert.doesNotMatch(html, /<(?:iframe|video|embed|object)\b|(?:ytimg|youtube-nocookie|googlevideo)\.com|1wiMVeP6Jms/i);
    assert.doesNotMatch(html, /<link\b[^>]*rel="(?:preconnect|dns-prefetch|prefetch|prerender)"/i);
  });

  test(`${locale}: search and sharing metadata use the localized public URLs`, () => {
    const html = read(`dist/${page}index.html`);
    const canonical = new URL(page, base).href;
    const image = new URL(`trailer-${locale}.jpg`, base).href;
    const json = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
    assert.ok(json, 'Missing site and page metadata');
    const { '@graph': [site, localized] } = JSON.parse(json);
    assert.equal(site['@type'], 'WebSite');
    assert.equal(site.name, 'PocketAloud');
    assert.equal(site.url, base.href);
    assert.equal(localized['@type'], 'WebPage');
    assert.equal(localized.isPartOf['@id'], site['@id']);
    assert.equal(localized.url, canonical);
    assert.equal(localized.inLanguage, locale);
    assert.equal(localized.image, image);
    assert.equal(localized.significantLink, `https://play.google.com/store/apps/details?id=com.werkstattl.englisay2&hl=${locale}`);
    assert.ok(localized.relatedLink.includes('https://www.youtube.com/watch?v=qldeh4Vk5ys'));
    assert.ok(html.includes(`<title>${localized.name}</title>`));
    assert.ok(html.includes(`name="description" content="${localized.description}"`));
    assert.ok(html.includes(`property="og:url" content="${canonical}"`));
    assert.ok(html.includes(`property="og:locale" content="${locale === 'de' ? 'de_DE' : 'en_US'}"`));
    assert.ok(html.includes(`property="og:image" content="${image}"`));
    assert.ok(html.includes(`name="twitter:image" content="${image}"`));
    for (const [lang, path] of [['de', 'de/'], ['en', ''], ['x-default', '']]) {
      assert.ok(html.includes(`hreflang="${lang}" href="${new URL(path, base)}"`));
    }
  });
}

test('all 30 voices have a local MP3, duration, waveform and transcript', () => {
  assert.ok(existsSync('src/voices.json'), 'Missing voice catalogue');
  const languages = JSON.parse(read('src/voices.json'));
  assert.equal(Object.keys(languages).length, 8);
  const files = [];
  for (const { voices, text } of Object.values(languages)) {
    assert.ok(text && voices.length);
    for (const { name, duration, peaks } of voices) {
      const file = `${name.toLowerCase()}.mp3`;
      assert.ok(duration > 2 && duration < 15);
      assert.match(peaks, /^[0-9a-zA-E]{84}$/);
      assert.ok(readFileSync(`dist/voices/${file}`).length > 10000);
      files.push(file);
    }
  }
  assert.equal(files.length, 30);
  assert.equal(new Set(files).size, 30);
  const entries = readdirSync('dist/voices', { withFileTypes: true });
  const pageDirs = entries.filter(entry => entry.isDirectory());
  assert.equal(pageDirs.length, Object.keys(languages).length);
  for (const dir of pageDirs) assert.deepEqual(readdirSync(`dist/voices/${dir.name}`), ['index.html']);
  assert.deepEqual(files.sort(), entries.filter(entry => !entry.isDirectory()).map(entry => entry.name).sort());
});
