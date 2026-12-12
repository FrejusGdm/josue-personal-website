"use client";

import type { EssayMeta } from "@/lib/mdx";
import EditorialHero from "@/components/heroes/EditorialHero";
import EditorialBio from "./EditorialBio";
import EditorialWork from "./EditorialWork";
import EditorialHonors from "./EditorialHonors";
import EditorialWriting from "./EditorialWriting";
import EditorialContact from "./EditorialContact";
import { useLanguage } from "@/components/language/LanguageProvider";

interface Props { essays: EssayMeta[]; }

export default function EditorialHome({ essays }: Props) {
  const { t } = useLanguage();
  return (
    <div className="bg-white text-[#1a1612]">
      <EditorialHero />
      <EditorialWork />
      <EditorialBio />
      <EditorialHonors />
      <EditorialWriting essays={essays} />
      <EditorialContact />
      <footer
        className="bg-[#1a1612] border-t border-[#f5efe6]/10 px-6 md:px-12 py-10 text-sm text-[#f5efe6]/45 text-center"
        style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
      >
        {t.common.builtWithLove}
      </footer>
    </div>
  );
}
