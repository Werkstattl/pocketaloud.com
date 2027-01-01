import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const base = new URL(process.env.SITE_URL || 'https://pocketaloud.com/');
if (!base.pathname.endsWith('/')) base.pathname += '/';
const read = path => readFileSync(`dist/${path.slice(base.pathname.length)}index.html`, 'utf8');
const links = html => [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map(m => m[1]);

for (const lang of ['en', 'de']) {
  const home = base.pathname + (lang === 'de' ? 'de/' : '');
  const library = home + (lang === 'de' ? 'ratgeber/' : 'guides/');
  test(`${lang}: relevant answers lead directly to local guides`, () => {
    const faq = read(home).split('id="faq"')[1].split('</section>')[0];
    const targets = links(faq).filter(href => href.startsWith(library));
    assert.ok(new Set(targets).size >= 5, 'Missing links inside the FAQ');
    for (const href of targets) assert.match(read(href), /<article\b/);
  });

  test(`${lang}: both comparisons link to original product documentation`, () => {
    for (const [slug, domain] of [['pocketaloud-vs-atvoice', 'hyperionics.com'], ['pocketaloud-vs-naturalreader', 'help.naturalreaders.com']]) {
      const path = `${library}${slug}/`;
      assert.ok(links(read(library)).includes(path), `Missing ${path}`);
      assert.ok(links(read(home).split('id="faq"')[1]).includes(path));
      const article = read(path).split('<article')[1].split('</article>')[0];
      assert.ok(links(article).some(href => href.startsWith(`https://${domain}/`)));
      assert.match(article, /PocketAloud/);
    }
  });

  test(`${lang}: eight voice pages, each with a matching transcript, all speakers and a translation`, () => {
    const voices = JSON.parse(readFileSync('src/voices.json', 'utf8'));
    const prefix = home + (lang === 'de' ? 'stimmen/' : 'voices/');
    const pages = new Set(links(read(home)).filter(path => path.startsWith(prefix)));
    assert.equal(pages.size, 8);
    const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
    const seen = new Set();
    const examples = new Set();
    for (const path of pages) {
      const page = read(path);
      const url = new URL(path, base).href;
      assert.ok(sitemap.includes(`<loc>${url}</loc>`));
      assert.ok(page.includes(`rel="canonical" href="${url}"`));
      const alternate = page.match(/class="locale" href="([^"]+)"/)[1];
      assert.ok(read(alternate).includes(`class="locale" href="${path}"`));
      const tag = page.match(/<blockquote lang="([^"]+)"/)[1];
      const code = new Intl.Locale(tag).language;
      if (code === 'pt') assert.equal(tag, 'pt-BR');
      if (code === 'en') assert.equal(tag, 'en-US');
      assert.equal(read(alternate).match(/<blockquote lang="([^"]+)"/)[1], tag);
      assert.ok(page.includes(voices[code].text));
      assert.ok(links(page).includes('#faq'), 'Use the FAQ on this language page');
      seen.add(code);
      examples.add(page.match(/<p class="example" lang="[^"]+">([^<]+)<\/p>/)[1]);
      assert.ok(page.includes(`hreflang="${lang}" href="${url}"`));
      assert.equal((page.match(/<h1[ >]/g) || []).length, 1);
      assert.ok(links(page).some(a => a.startsWith(library)));
      assert.ok(links(page).some(a => a.startsWith('https://play.google.com/store/apps/details?id=com.werkstattl.englisay2')));
      assert.ok((page.match(/<details>/g) || []).length >= 2);
      assert.doesNotMatch(page, /<iframe|\sautoplay\b|<(?:script|img|audio|source)\b[^>]*\ssrc="https?:/i);
      const files = [...page.matchAll(/<audio controls preload="none" src="([^"]+)"/g)].map(m => m[1]);
      assert.deepEqual(files, voices[code].voices.map(v => `${base.pathname}voices/${v.name.toLowerCase()}.mp3`));
    }
    assert.deepEqual([...seen].sort(), Object.keys(voices).sort());
    assert.equal(examples.size, seen.size);
  });
}
