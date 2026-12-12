import type { Metadata } from "next";
import HonorsPageContent from "@/components/sections/HonorsPageContent";
import { pageMetadata } from "@/lib/site";
import { isLang } from "@/lib/i18n/locale";

type LangParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata("/honors", isLang(lang) ? lang : "en");
}

export default function HonorsPage() {
  return <HonorsPageContent />;
}
