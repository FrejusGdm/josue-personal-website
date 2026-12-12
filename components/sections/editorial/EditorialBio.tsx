"use client";

import SmartLink from "@/components/ui/SmartLink";
import { useLanguage } from "@/components/language/LanguageProvider";
import { isRichLink, type RichSegment } from "@/lib/i18n/translations";
import EditorialSection, { BODY, DISPLAY } from "./EditorialSection";

function renderSegment(segment: RichSegment, index: number) {
  if (!isRichLink(segment)) return <span key={index}>{segment}</span>;
  return (
    <SmartLink
      key={`${segment.link}-${index}`}
      href={segment.href}
      external={segment.external}
      previewText={segment.previewText}
      logo={segment.logo}
    >
      {segment.link}
    </SmartLink>
  );
}

export default function EditorialBio() {
  const { lang, t } = useLanguage();

  // Drop cap on the first letter for Latin scripts; Chinese sets no
  // first-letter flourish, so the paragraph renders whole.
  const [first, ...rest] = t.bio.origin;
  const showDropcap = lang !== "zh" && typeof first === "string" && first.length > 0;
  const dropcap = showDropcap ? (first as string).charAt(0) : null;
  const firstRest = showDropcap ? (first as string).slice(1) : first;

  return (
    <EditorialSection id="about" title={t.sections.onJosue}>
      <div className="max-w-[680px] text-lg leading-[1.75] space-y-6 text-[#1a1612]/90" style={BODY}>
        <p>
          {showDropcap && (
            <span className="float-left block font-instrument italic text-[4.5em] leading-[0.85] text-[#1a1612] mr-[0.12em] pt-[0.05em] pr-[0.18em] pl-[0.04em]">
              {dropcap}
            </span>
          )}
          {firstRest !== undefined && renderSegment(firstRest, 0)}
          {rest.map((segment, i) => renderSegment(segment, i + 1))}
        </p>
        <p>{t.bio.work}</p>
        <p>
          {t.bio.nowLead}{" "}
          <SmartLink href="/projects/orphi" previewText={t.bio.nowOrphiPreview}>
            {t.bio.nowOrphi}
          </SmartLink>
          {t.bio.nowRest}
        </p>
        <p>{t.bio.closing}</p>
      </div>
      <p className="mt-10 text-3xl" style={DISPLAY}>
        {t.bio.signature}
      </p>
    </EditorialSection>
  );
}
