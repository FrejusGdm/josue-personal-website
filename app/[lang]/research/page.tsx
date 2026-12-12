import type { Metadata } from "next";
import { ResearchModeSwitcher } from "@/components/mode/ResearchModeSwitcher";
import { pageMetadata } from "@/lib/site";
import { isLang } from "@/lib/i18n/locale";

type LangParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata("/research", isLang(lang) ? lang : "en");
}

export default function ResearchPage() {
  return <ResearchModeSwitcher />;
}
