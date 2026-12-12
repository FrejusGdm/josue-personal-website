import type { Lang } from "./translations";

// URL scheme for the three site languages. English lives at the bare path
// (/research); French and Chinese carry a prefix (/fr/research,
// /zh/research). Internally every page renders under app/[lang], and
// proxy.ts rewrites bare paths to /en/... so English keeps its old URLs.
//
// This module has no React or Node imports so that the proxy, server
// components and client components can all share it.

export const LANGS: Lang[] = ["en", "fr", "zh"];
export const DEFAULT_LANG: Lang = "en";

/** Cookie that remembers the visitor's last chosen language. */
export const LANG_COOKIE = "lang";

/** Value for <html lang> and hreflang. The Chinese text is Simplified. */
export const HTML_LANG: Record<Lang, string> = {
  en: "en",
  fr: "fr",
  zh: "zh-Hans",
};

/** Open Graph locale codes. */
export const OG_LOCALE: Record<Lang, string> = {
  en: "en_US",
  fr: "fr_FR",
  zh: "zh_CN",
};

// Pages whose body text is translated. Other pages (project write-ups,
// essays) exist under every prefix so the navigation stays in the reader's
// language, but their body is English, so search engines are pointed at the
// English URL instead of being offered three copies.
export const TRANSLATED_PATHS = [
  "/",
  "/research",
  "/projects",
  "/writing",
  "/gallery",
  "/honors",
];

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LANGS as string[]).includes(value);
}

export function isTranslatedPath(path: string): boolean {
  return TRANSLATED_PATHS.includes(path);
}

/** Removes a leading /en, /fr or /zh segment: /fr/research -> /research. */
export function stripLangPrefix(pathname: string): string {
  const match = pathname.match(/^\/(en|fr|zh)(?=\/|$)/);
  if (!match) return pathname || "/";
  const rest = pathname.slice(match[0].length);
  return rest === "" ? "/" : rest;
}

/** Adds the prefix for a language to a bare path: (/research, fr) -> /fr/research. */
export function localizePath(path: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/**
 * Localizes an href used in a link. Only internal page links change:
 * external URLs, protocol-relative URLs, hash links and files with an
 * extension (/resume/cv.pdf, /llms.txt, /research.md) are left alone.
 */
export function localizeHref(href: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return href;
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const cut = href.search(/[?#]/);
  const path = cut === -1 ? href : href.slice(0, cut);
  const suffix = cut === -1 ? "" : href.slice(cut);
  if (/\.[a-z0-9]+$/i.test(path)) return href;
  if (/^\/(en|fr|zh)(\/|$)/.test(path)) return href;
  return localizePath(path, lang) + suffix;
}
