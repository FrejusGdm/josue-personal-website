"use client";

import { createContext, useContext, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { translations, Lang } from "@/lib/i18n/translations";
import {
  LANG_COOKIE,
  isLang,
  localizePath,
  stripLangPrefix,
} from "@/lib/i18n/locale";
import { skipNextEditorialLoader } from "@/components/mode/EditorialLoader";

type ContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (typeof translations)[Lang];
};

const LangContext = createContext<ContextValue | null>(null);

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

function writeLangCookie(l: Lang) {
  document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`;
}

function hasLangCookie(): boolean {
  return document.cookie
    .split(";")
    .some((part) => part.trim().startsWith(`${LANG_COOKIE}=`));
}

// The language comes from the URL and is decided on the server: the [lang]
// route segment, which proxy.ts fills in (bare paths are English, /fr and
// /zh carry a prefix). The HTML therefore arrives in the right language,
// and nothing switches after the page loads.
export function LanguageProvider({
  lang,
  children,
}: {
  lang: Lang;
  children: ReactNode;
}) {
  const router = useRouter();

  // One-time move for visitors who chose a language before the cookie
  // existed: the old site kept the choice in localStorage only.
  useEffect(() => {
    if (hasLangCookie()) return;
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("lang");
    } catch {
      return;
    }
    if (!isLang(stored)) return;
    writeLangCookie(stored);
    const { pathname, search, hash } = window.location;
    const onBarePath = stripLangPrefix(pathname) === pathname;
    if (stored !== lang && onBarePath) {
      router.replace(localizePath(pathname, stored) + search + hash);
    }
  }, [lang, router]);

  const setLang = (l: Lang) => {
    if (l === lang) return;
    writeLangCookie(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      // storage unavailable
    }
    const { pathname, search, hash } = window.location;
    // Same page, other language: keep the scroll position and skip the
    // typed-name loader, as the old in-place switch did.
    skipNextEditorialLoader();
    router.push(localizePath(stripLangPrefix(pathname), l) + search + hash, { scroll: false });
  };

  const t = translations[lang];
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
