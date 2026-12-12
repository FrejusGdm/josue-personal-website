import type { Metadata } from "next";
import { ProjectsModeSwitcher } from "@/components/mode/ProjectsModeSwitcher";
import { pageMetadata } from "@/lib/site";
import { isLang } from "@/lib/i18n/locale";

type LangParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata("/projects", isLang(lang) ? lang : "en");
}

export default function ProjectsPage() {
  return (
    <div className="pb-32">
      <ProjectsModeSwitcher />
    </div>
  );
}
