import type { APIRoute } from 'astro';
import { home } from '../paths';
import { guidePaths } from '../guides';
import { languages } from '../languages';

export const GET: APIRoute = ({ site }) => {
  const urls = [home, ...guidePaths, ...languages.map(language => language.paths)].flatMap(pair =>
    Object.values(pair).map(path => `<url><loc>${new URL(path, site)}</loc></url>`)
  );
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
