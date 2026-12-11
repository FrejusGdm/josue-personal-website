import type { Metadata } from "next";
import { getAllEssays } from "@/lib/essays";
import { HomeModeSwitcher } from "@/components/mode/HomeModeSwitcher";
import { pageMetadata } from "@/lib/site";
import { isLang } from "@/lib/i18n/locale";

type LangParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata("/", isLang(lang) ? lang : "en");
}

export default async function Home() {
  const essays = await getAllEssays();
  return (
    <main className="w-full pb-32">
      <HomeModeSwitcher essays={essays} />
    </main>
  );
}
