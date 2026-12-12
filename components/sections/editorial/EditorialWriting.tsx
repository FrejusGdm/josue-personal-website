"use client";

import type { EssayMeta } from "@/lib/mdx";
import Link from "@/components/language/LocaleLink";
import { essayHref } from "@/lib/essay-link";
import { useLanguage } from "@/components/language/LanguageProvider";
import EditorialSection, { BODY, UI } from "./EditorialSection";

interface Props { essays: EssayMeta[]; }

const LOCALES = { en: "en-US", fr: "fr-FR", zh: "zh-CN" } as const;

export default function EditorialWriting({ essays }: Props) {
  const { lang, t } = useLanguage();
  if (essays.length === 0) return null;
  const fmt = new Intl.DateTimeFormat(LOCALES[lang], { month: "short", year: "numeric" });
  return (
    <EditorialSection
      id="writing"
      title={t.home.writingTitle}
      aside={
        <div className="space-y-2" style={UI}>
          <Link href="/writing" className="block text-sm text-[#5a3a1a] underline underline-offset-4 decoration-[#5a3a1a]/40 hover:decoration-[#5a3a1a]">
            {t.common.allEssays.replace(/^→\s*/, "")} →
          </Link>
          {lang !== "en" && <p className="text-[13px] text-[#1a1612]/50">{t.common.writtenInEnglish}</p>}
        </div>
      }
    >
      <ul style={BODY}>
        {essays.slice(0, 5).map((e) => {
          const { href, external } = essayHref(e);
          const inner = (
            <span className="group grid grid-cols-[minmax(0,1fr)_auto] gap-6 items-baseline py-5">
              <span className="text-xl md:text-[22px] leading-snug group-hover:underline decoration-[#5a3a1a]/50 underline-offset-4">
                {e.title}
              </span>
              <span className="text-[13px] text-[#5a3a1a] whitespace-nowrap" style={UI}>
                {fmt.format(new Date(e.date))}
              </span>
            </span>
          );
          return (
            <li key={e.slug} className="border-t border-[#1a1612]/10">
              {external ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="block">
                  {inner}
                </a>
              ) : (
                <Link href={href} className="block">
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </EditorialSection>
  );
}
