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
    assert.match(html, /NativeVoice/);
    assert.match(html, /Premium/);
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
  assert.deepEqual(files.sort(), readdirSync('dist/voices').sort());
});
