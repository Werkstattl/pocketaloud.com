export type Language = 'en' | 'de';
export type Paths = Record<Language, string>;
const base = import.meta.env.BASE_URL;
export const home: Paths = { en: base, de: `${base}de/` };
export const library: Paths = { en: `${base}guides/`, de: `${base}de/ratgeber/` };
export const playStore = (lang: Language) =>
  `https://play.google.com/store/apps/details?id=com.werkstattl.englisay2&hl=${lang}`;
export const source = 'https://github.com/Werkstattl/pocketaloud';
export const trailer = 'https://www.youtube.com/watch?v=qldeh4Vk5ys';
