"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language/LanguageProvider";
import { CONTACT_EMAIL } from "@/lib/contact";
import { BODY, DISPLAY, UI } from "./EditorialSection";

export default function EditorialContact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="w-full bg-[#1a1612] text-[#f5efe6] px-6 md:px-12 py-20 md:py-28">
      <div className="max-w-[1056px] mx-auto grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] items-end">
        <div className="min-w-0">
          <h2 className="text-[56px] md:text-[88px] leading-[0.95] tracking-tight" style={DISPLAY}>
            {t.home.contactTitle}
          </h2>
          <p className="mt-6 max-w-[560px] text-lg leading-[1.65] text-[#f5efe6]/75" style={BODY}>
            {t.home.contactBody}
          </p>
        </div>
        <div className="flex flex-col items-start gap-3" style={UI}>
          <button
            type="button"
            onClick={copy}
            aria-live="polite"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[#f5efe6] text-[#1a1612] text-[15px] hover:bg-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5efe6]"
          >
            {copied ? t.home.copied : t.home.copyEmail}
          </button>
          <span className="text-sm text-[#f5efe6]/55 select-all">{CONTACT_EMAIL}</span>
        </div>
      </div>
    </section>
  );
}
