"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export const INK = "#1a1612";
export const BROWN = "#5a3a1a";
export const DISPLAY = { fontFamily: "var(--font-instrument-serif), Georgia, serif" };
export const BODY = { fontFamily: "var(--font-source-serif), Georgia, serif" };
export const UI = { fontFamily: "var(--font-inter), sans-serif" };

interface Props {
  id?: string;
  title: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  tone?: "white" | "paper";
}

// Magazine grid: the section title hangs in a narrow left column on wide
// screens and sits above the content on phones.
export default function EditorialSection({ id, title, aside, children, tone = "white" }: Props) {
  return (
    <section
      id={id}
      className={`w-full text-[#1a1612] px-6 md:px-12 py-20 md:py-28 border-t border-[#1a1612]/10 ${
        tone === "paper" ? "bg-[#faf7f2]" : "bg-white"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="max-w-[1056px] mx-auto grid gap-y-8 gap-x-16 lg:grid-cols-[200px_minmax(0,1fr)]"
      >
        <div className="lg:sticky lg:top-28 self-start">
          <h2 className="text-4xl md:text-[44px] leading-[1.02] tracking-tight" style={DISPLAY}>
            {title}
          </h2>
          {aside && <div className="mt-4">{aside}</div>}
        </div>
        <div className="min-w-0">{children}</div>
      </motion.div>
    </section>
  );
}
