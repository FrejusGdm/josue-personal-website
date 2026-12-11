import type { Metadata } from "next";
import { getAllEssays } from "@/lib/essays";
import { WritingModeSwitcher } from "@/components/mode/WritingModeSwitcher";
import { pageMetadata } from "@/lib/site";
import { isLang } from "@/lib/i18n/locale";

type LangParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata("/writing", isLang(lang) ? lang : "en");
}

export default async function WritingPage() {
  const essays = await getAllEssays();
  return <WritingModeSwitcher essays={essays} />;
}
