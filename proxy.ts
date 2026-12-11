import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LANG,
  LANG_COOKIE,
  isLang,
  localizePath,
  stripLangPrefix,
} from "@/lib/i18n/locale";
import type { Lang } from "@/lib/i18n/translations";

// Language routing. Every page lives under app/[lang]; this proxy maps
// public URLs onto it:
//
//   /research              -> rewrite to /en/research (English keeps bare URLs)
//   /fr/research           -> served as is (French), remembered in a cookie
//   /en/research           -> redirect to /research
//   /research?lang=zh      -> redirect to /zh/research (old shareable links)
//   /research + cookie=fr  -> redirect to /fr/research (returning reader)
//
// Search engines send no cookie, so they always see English at bare URLs
// and find the other languages through hreflang links.

const COOKIE_OPTIONS = {
  path: "/",
  maxAge: 60 * 60 * 24 * 365,
  sameSite: "lax" as const,
};

function redirectTo(request: NextRequest, pathname: string, lang: Lang) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.searchParams.delete("lang");
  const response = NextResponse.redirect(url, 307);
  response.cookies.set(LANG_COOKIE, lang, COOKIE_OPTIONS);
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Files (/llms.txt, /sitemap.xml, /research.md, /resume/cv.pdf) are not
  // pages and keep their single URL.
  if (/\.[^/]+$/.test(pathname)) return NextResponse.next();

  const barePath = stripLangPrefix(pathname);
  const prefix = pathname === barePath ? null : pathname.split("/")[1];

  // Old shareable links: ?lang=fr wins over everything else.
  const queryLang = searchParams.get("lang");
  if (isLang(queryLang)) {
    return redirectTo(request, localizePath(barePath, queryLang), queryLang);
  }

  // /en/... is not a public URL; English lives at the bare path.
  if (prefix === DEFAULT_LANG) {
    return redirectTo(request, barePath, DEFAULT_LANG);
  }

  // /fr/... and /zh/...: serve the page and remember the language.
  if (isLang(prefix)) {
    const response = NextResponse.next();
    if (request.cookies.get(LANG_COOKIE)?.value !== prefix) {
      response.cookies.set(LANG_COOKIE, prefix, COOKIE_OPTIONS);
    }
    return response;
  }

  // Bare path: a reader who chose French or Chinese goes back to it.
  const preferred = request.cookies.get(LANG_COOKIE)?.value;
  if (isLang(preferred) && preferred !== DEFAULT_LANG) {
    const url = request.nextUrl.clone();
    url.pathname = localizePath(pathname, preferred);
    return NextResponse.redirect(url, 307);
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${DEFAULT_LANG}` : `/${DEFAULT_LANG}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skips Next.js internals and the route handlers that live outside
  // app/[lang] (md-twin, the Open Graph image).
  matcher: ["/((?!_next/|api/|md-twin|opengraph-image).*)"],
};
