"use client";

import { motion } from "framer-motion";
import Link from "@/components/language/LocaleLink";
import { ArrowLeft } from "lucide-react";
import FilmStripLoop from "@/components/gallery/FilmStripLoop";
import { useLanguage } from "@/components/language/LanguageProvider";

export default function GalleryPage() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-white">
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.common.backToHome}
            </Link>
          </div>

          <div className="max-w-2xl">
            <h1 className="font-display text-4xl md:text-6xl mb-3">{t.galleryUi.title}</h1>
            <p className="font-sans text-base md:text-lg text-neutral-600 leading-relaxed mb-4">
              {t.galleryUi.subtitle}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 border border-amber-100 rounded-full text-xs font-medium text-amber-800">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              {t.galleryUi.placeholderNote}
            </div>
          </div>
        </motion.div>

        {/* Content Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="relative w-full"
        >
          <FilmStripLoop />
        </motion.div>
      </div>
    </div>
  );
}
