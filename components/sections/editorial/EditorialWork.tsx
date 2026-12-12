"use client";

import Image from "next/image";
import Link from "@/components/language/LocaleLink";
import { projects } from "@/content/projects";
import { featuredWork, type FeaturedWork } from "@/content/featured";
import { ProjectLink } from "@/components/projects/ProjectLink";
import { useLanguage } from "@/components/language/LanguageProvider";
import type { Lang } from "@/lib/i18n/translations";
import EditorialSection, { BODY, DISPLAY, UI } from "./EditorialSection";

const featuredTitles = new Set(featuredWork.flatMap((f) => f.covers));
const startYear = (year: string) => parseInt(year.slice(0, 4), 10) || 0;

function Cover({ work }: { work: FeaturedWork }) {
  if (work.image) {
    return (
      <Image
        src={work.image}
        alt={work.title}
        fill
        sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
        className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]"
      />
    );
  }
  const ink = work.cover?.tone === "ink";
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center p-6 ${
        ink ? "bg-[#1a1612] text-[#f5efe6]" : "bg-[#efe7db] text-[#1a1612]"
      }`}
    >
      <span
        className="text-[40px] md:text-[44px] leading-none tracking-tight text-center transition-transform duration-700 group-hover:scale-[1.04]"
        style={DISPLAY}
      >
        {work.cover?.words}
      </span>
    </div>
  );
}

function FeaturedCard({ work, lang }: { work: FeaturedWork; lang: Lang }) {
  const primary = work.links[0];
  return (
    <article className="group flex flex-col">
      <ProjectLink href={primary.href} external={primary.external} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#f3eee7] ring-1 ring-[#1a1612]/10">
          <Cover work={work} />
        </div>
      </ProjectLink>
      <p className="mt-4 text-[13px] text-[#5a3a1a]" style={UI}>
        {work.meta[lang]}
      </p>
      <h3 className="mt-1 text-[28px] leading-tight" style={DISPLAY}>
        {work.title}
      </h3>
      <p className="mt-2 text-base leading-[1.6] text-[#1a1612]/80" style={BODY}>
        {work.summary[lang]}
      </p>
      <div className="mt-4 flex flex-wrap gap-2" style={UI}>
        {work.links.map((l) => (
          <ProjectLink
            key={l.href}
            href={l.href}
            external={l.external}
            className="inline-flex items-center h-8 px-3 rounded-full border border-[#1a1612]/15 text-[13px] text-[#1a1612]/80 hover:border-[#1a1612]/45 hover:text-[#1a1612] transition-colors"
          >
            {l.label[lang]}
            {l.external ? " ↗" : " →"}
          </ProjectLink>
        ))}
      </div>
    </article>
  );
}

export default function EditorialWork() {
  const { lang, t } = useLanguage();
  const rest = projects
    .filter((p) => !featuredTitles.has(p.title))
    .sort((a, b) => startYear(b.year) - startYear(a.year));

  return (
    <EditorialSection
      id="work"
      title={t.sections.selectedWork}
      aside={
        <Link href="/projects" className="text-sm text-[#5a3a1a] underline underline-offset-4 decoration-[#5a3a1a]/40 hover:decoration-[#5a3a1a]" style={UI}>
          {t.home.allProjects} →
        </Link>
      }
    >
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {featuredWork.map((w) => (
          <FeaturedCard key={w.title} work={w} lang={lang} />
        ))}
      </div>

      <h3 className="mt-16 mb-2 text-2xl" style={DISPLAY}>
        {t.home.moreProjects}
      </h3>
      <ul className="grid md:grid-cols-2 md:gap-x-10" style={BODY}>
        {rest.map((p) => (
          <li key={p.title} className="border-t border-[#1a1612]/10">
            <ProjectLink
              href={p.href}
              external={p.external}
              className="group grid grid-cols-[minmax(0,1fr)_auto] gap-4 items-baseline py-4"
            >
              <span className="min-w-0">
                <span className="italic text-[17px] group-hover:underline underline-offset-4 decoration-[#5a3a1a]/50">
                  {p.title}
                </span>
                <span className="block text-[15px] text-[#1a1612]/65 leading-snug mt-0.5">{p.tagline[lang]}</span>
              </span>
              <span className="text-[13px] text-[#5a3a1a] whitespace-nowrap" style={UI}>
                {p.year.slice(0, 4)}
              </span>
            </ProjectLink>
          </li>
        ))}
      </ul>
    </EditorialSection>
  );
}
