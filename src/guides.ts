import type { MarkdownInstance } from 'astro';
import { library, type Paths } from './paths';

type Post = MarkdownInstance<{ slug: string; title: string; summary: string; alt: string }>;
const posts = import.meta.glob<Post>('./guides/*/*.md', { eager: true });

// The filename pairs translations; the public slugs can differ.
const topics = [
  { id: 'compare', screen: 'read', icon: 'M3 14v-2a9 9 0 0 1 18 0v2M3 13h4v7H5a2 2 0 0 1-2-2zM21 13h-4v7h2a2 2 0 0 0 2-2z' },
  { id: 'epub', screen: 'languages', icon: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14' },
  { id: 'engine', screen: 'voices', icon: 'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0' },
  { id: 'privacy', screen: 'favorites', icon: 'M12 2q4 3 8 3v6q0 7-8 11-8-4-8-11V5q4 0 8-3M8.5 12l2.5 2.5 5-5' },
  { id: 'wav', screen: 'read', icon: 'M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4' },
];

export const guides = topics.map(topic => {
  const en = posts[`./guides/en/${topic.id}.md`];
  const de = posts[`./guides/de/${topic.id}.md`];
  if (!en || !de) throw new Error(`Missing guide translation: ${topic.id}`);
  const paths: Paths = { en: `${library.en}${en.frontmatter.slug}/`, de: `${library.de}${de.frontmatter.slug}/` };
  return { ...topic, paths, en, de };
});
export const guidePaths = [library, ...guides.map(guide => guide.paths)];
