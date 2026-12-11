import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { isLang } from "@/lib/i18n/locale";

// The gallery page is a client component, and client components cannot
// export metadata in Next.js — so its head lives in this layout instead.
type LangParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata("/gallery", isLang(lang) ? lang : "en");
}

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
