import type { MetadataRoute } from "next";
import { absoluteUrl, languageAlternates, routes, siteUrl } from "@/lib/site";
import { LANGS, isTranslatedPath, localizePath } from "@/lib/i18n/locale";
import { getAllEssays as getLocalEssays } from "@/lib/mdx";

// HTML pages only. Markdown twins and text sidecars stay out: search
// engines expect pages in a sitemap, not alternate formats. Demo routes
// stay out too (they carry noindex in their head).
//
// Translated pages appear once per language (/, /fr, /zh), each entry
// listing all three as hreflang alternates. English-only pages appear once.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = routes
    .filter((route) => route.noindex !== true)
    .flatMap((route) => {
      const languages = languageAlternates(route.path);
      const alternates = languages
        ? {
            languages: Object.fromEntries(
              Object.entries(languages).map(([code, path]) => [code, absoluteUrl(path)])
            ),
          }
        : undefined;
      const langs = isTranslatedPath(route.path) ? LANGS : LANGS.slice(0, 1);
      return langs.map((lang) => ({
        url: `${siteUrl}${localizePath(route.path, lang)}`,
        lastModified: new Date(),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates,
      }));
    });

  // Local essays only: remote Substack essays redirect off-site, and
  // redirecting URLs do not belong in a sitemap. A feed failure must never
  // fail the build, so this degrades to no essay entries.
  let essayEntries: MetadataRoute.Sitemap = [];
  try {
    const essays = await getLocalEssays();
    essayEntries = essays.map((essay) => ({
      url: `${siteUrl}/writing/${essay.slug}`,
      lastModified: new Date(essay.date),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));
  } catch {
    essayEntries = [];
  }

  return [...staticEntries, ...essayEntries];
}
