"use client";

import Image from "next/image";
import Link from "@/components/language/LocaleLink";
import { featuredHonors, featuredInvolvement } from "@/content/honors";
import { useLanguage } from "@/components/language/LanguageProvider";
import EditorialSection, { BODY, DISPLAY, UI } from "./EditorialSection";

// Compact honors for the home page: name, giver and date at a glance.
// The full descriptions stay on /honors.
export default function EditorialHonors() {
  const { lang, t } = useLanguage();
  const honors = featuredHonors();
  const involvement = featuredInvolvement();

  return (
    <EditorialSection
      id="honors"
      tone="paper"
      title={t.home.honorsTitle}
      aside={
        <Link href="/honors" className="text-sm text-[#5a3a1a] underline underline-offset-4 decoration-[#5a3a1a]/40 hover:decoration-[#5a3a1a]" style={UI}>
          {t.home.allHonors} →
        </Link>
      }
    >
      <ul className="grid sm:grid-cols-2 gap-x-10" style={BODY}>
        {honors.map((h) => {
          const body = (
            <>
              <span className="relative mt-1 w-9 h-9 shrink-0 rounded-md bg-white ring-1 ring-[#1a1612]/10 overflow-hidden">
                <Image src={`/logos/${h.logo}`} alt="" fill sizes="36px" className="object-contain p-1" />
              </span>
              <span className="min-w-0">
                <span className="block text-[17px] leading-snug group-hover:underline underline-offset-4 decoration-[#5a3a1a]/50">
                  {h.title}
                </span>
                <span className="block text-[14px] text-[#1a1612]/65 leading-snug mt-0.5">{h.organization}</span>
                <span className="block text-[13px] text-[#5a3a1a] mt-1" style={UI}>
                  {h.date[lang]}
                </span>
              </span>
            </>
          );
          return (
            <li key={h.title} className="border-t border-[#1a1612]/10">
              {h.link ? (
                <a href={h.link} target="_blank" rel="noopener noreferrer" className="group flex gap-4 py-5" title={h.previewText?.[lang]}>
                  {body}
                </a>
              ) : (
                <div className="flex gap-4 py-5">{body}</div>
              )}
            </li>
          );
        })}
      </ul>

      <h3 className="mt-14 mb-2 text-2xl" style={DISPLAY}>
        {t.home.involvementTitle}
      </h3>
      <ul style={BODY}>
        {involvement.map((i) => (
          <li
            key={i.organization}
            className="border-t border-[#1a1612]/10 py-4 grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 items-baseline"
          >
            <span className="min-w-0 text-[16px]">
              {i.role[lang]}, <span className="text-[#1a1612]/68">{i.organization}</span>
            </span>
            <span className="text-[13px] text-[#5a3a1a] whitespace-nowrap" style={UI}>
              {i.date[lang]}
            </span>
          </li>
        ))}
      </ul>
    </EditorialSection>
  );
}
