"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import BioInterests from "@/components/sections/BioInterests";
import { useLanguage } from "@/components/language/LanguageProvider";
import { recognitions, pressLink } from "@/content/featured";
import { CONTACT_EMAIL } from "@/lib/contact";
import { BODY, DISPLAY, UI } from "@/components/sections/editorial/EditorialSection";

const ICONS: Record<string, React.ReactNode> = {
  GitHub: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 flex-shrink-0" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 flex-shrink-0" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  X: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 flex-shrink-0" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  "Google Scholar": (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 flex-shrink-0" aria-hidden>
      <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.162 4.44L24 9.5z" />
    </svg>
  ),
};

const LINKS = [
  { href: "https://github.com/FrejusGdm", label: "GitHub" },
  { href: "https://www.linkedin.com/in/josue-godeme-58abb2196/", label: "LinkedIn" },
  { href: "https://x.com/josue_gdm", label: "X" },
  { href: "https://scholar.google.com/citations?user=Se77iHUAAAAJ&hl=en&oi=ao", label: "Google Scholar" },
];

export default function EditorialHero() {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative w-full bg-white text-[#1a1612] px-6 md:px-12 pt-16 md:pt-36 pb-14 md:pb-20">
      <div className="max-w-[1056px] mx-auto grid gap-12 lg:gap-16 lg:grid-cols-[minmax(0,1fr)_360px] items-end">
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="lg:hidden relative w-12 h-12 rounded-full overflow-hidden bg-[#f3eee7] ring-1 ring-[#1a1612]/10 shrink-0">
              <Image
                src="/josue-headshot/VERT_IMG_5740.png"
                alt=""
                fill
                sizes="48px"
                className="object-cover object-[50%_35%] scale-[1.6] origin-[50%_45%]"
                priority
              />
            </span>
            <p className="text-sm text-[#5a3a1a]" style={UI}>
              {t.hero.dateline}
            </p>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-[56px] md:text-[112px] leading-[0.95] md:leading-[0.92] tracking-tight mb-8 md:mb-10"
            style={DISPLAY}
          >
            {t.hero.name}.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
            className="text-lg md:text-xl leading-[1.65] text-[#1a1612]/85 max-w-[640px]"
            style={BODY}
          >
            {t.hero.tagline} {t.hero.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
            className="mt-8 max-w-[640px] border-l-2 border-[#5a3a1a]/60 pl-5"
          >
            <p className="text-sm text-[#5a3a1a] mb-1" style={UI}>
              {t.home.nowLabel}{lang === "zh" ? "，" : ", "}{t.home.nowDate}
            </p>
            <p className="text-base md:text-[17px] leading-[1.6] text-[#1a1612]/85" style={BODY}>
              {t.home.now}
            </p>
          </motion.div>

          <BioInterests variant="editorial" embedded />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3"
            style={UI}
          >
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#1a1612] text-white text-sm hover:bg-[#3a2f26] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a3a1a]"
              aria-live="polite"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4" aria-hidden>
                {copied ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5l8.5 7 8.5-7" /></>}
              </svg>
              {copied ? t.home.copied : t.home.copyEmail}
            </button>
            {LINKS.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center gap-1.5 text-sm text-[#1a1612]/65 hover:text-[#1a1612] transition-colors py-2"
              >
                {ICONS[label]}
                {label !== "X" && label}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 1, ease: "easeOut" }}
          className="hidden lg:block relative w-full"
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-[#f3eee7]">
            <Image
              src="/josue-headshot/VERT_IMG_5740.png"
              alt="Josué Godeme"
              fill
              sizes="(min-width: 1024px) 360px, 300px"
              className="object-cover object-[50%_30%]"
              priority
            />
          </div>
        </motion.figure>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="max-w-[1056px] mx-auto mt-14 md:mt-16 pt-6 border-t border-[#1a1612]/10 flex flex-wrap items-center gap-x-8 gap-y-4"
        style={UI}
      >
        {recognitions.map((r) => (
          <a
            key={r.logo}
            href={r.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 text-sm text-[#1a1612]/75 hover:text-[#1a1612] transition-colors"
          >
            <Image src={`/logos/${r.logo}`} alt="" width={22} height={22} className="rounded-[3px] object-contain" />
            {r.name[lang]}
          </a>
        ))}
        <a
          href={pressLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-[#5a3a1a] underline underline-offset-4 decoration-[#5a3a1a]/40 hover:decoration-[#5a3a1a] lg:ml-auto"
        >
          {t.home.press} →
        </a>
      </motion.div>
    </section>
  );
}
