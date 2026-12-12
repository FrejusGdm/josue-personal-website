"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "./LanguageProvider";
import { localizeHref } from "@/lib/i18n/locale";

/**
 * next/link that keeps the reader in their language: on a French page,
 * href="/research" points at /fr/research. External links, file links and
 * object hrefs pass through unchanged.
 */
export default function LocaleLink({ href, ...props }: ComponentProps<typeof NextLink>) {
  const { lang } = useLanguage();
  const localized = typeof href === "string" ? localizeHref(href, lang) : href;
  return <NextLink href={localized} {...props} />;
}
