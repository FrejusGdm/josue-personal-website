import type { Localized } from "@/lib/i18n/translations";

// The three pieces of work the home page leads with: one shipped product,
// one research result, one company. Everything else stays in the project list.

export interface FeaturedLink {
  label: Localized;
  href: string;
  external?: boolean;
}

export interface FeaturedWork {
  title: string;
  /** Project titles in content/projects.ts this card stands for. */
  covers: string[];
  meta: Localized;
  summary: Localized;
  image?: string;
  /** Typographic cover used when there is no screenshot. */
  cover?: { words: string; tone: "paper" | "ink" };
  links: FeaturedLink[];
}

export const featuredWork: FeaturedWork[] = [
  {
    title: "Orphi",
    covers: ["Orphi"],
    meta: { en: "2026, iOS app", fr: "2026, app iOS", zh: "2026, iOS 应用" },
    summary: {
      en: "A voice-first AI language tutor that talks with you like a friend. Rebuilt from scratch with what Echo's 100+ users taught me.",
      fr: "Un tuteur de langues IA, centré sur la voix, qui vous parle comme un ami. Reconstruit de zéro avec ce que les 100+ utilisateurs d'Echo m'ont appris.",
      zh: "一位语音优先、像朋友一样与你对话的 AI 语言导师。用从 Echo 100 多位用户身上学到的一切从零重建。",
    },
    image: "/orphi/orphi-project-prez.png",
    links: [
      { label: { en: "App Store", fr: "App Store", zh: "App Store" }, href: "https://apps.apple.com/us/app/orphi/id6757300978", external: true },
      { label: { en: "Case study", fr: "Étude de cas", zh: "案例" }, href: "/projects/orphi" },
    ],
  },
  {
    title: "Adja–French corpus",
    covers: ["Stamps Scholar Research", "Davis Peace Project"],
    meta: { en: "2024–2026, Research, LREC 2026", fr: "2024–2026, Recherche, LREC 2026", zh: "2024–2026, 研究，LREC 2026" },
    summary: {
      en: "The first translation dataset for Adja, the language my parents speak. Built through workshops in Benin and published at LREC 2026.",
      fr: "Le premier jeu de données de traduction pour l'adja, la langue de mes parents. Construit lors d'ateliers au Bénin et publié à LREC 2026.",
      zh: "阿贾语（我父母所说的语言）的第一个翻译数据集。通过在贝宁举办的工作坊构建，发表于 LREC 2026。",
    },
    cover: { words: "Adja ⇄ Français", tone: "paper" },
    links: [
      { label: { en: "Research", fr: "Recherche", zh: "研究" }, href: "/projects/stamps" },
      { label: { en: "Field work", fr: "Terrain", zh: "田野工作" }, href: "/projects/davis-peace-project" },
    ],
  },
  {
    title: "Akilli",
    covers: ["Akilli"],
    meta: { en: "2026, Company", fr: "2026, Entreprise", zh: "2026, 公司" },
    summary: {
      en: "An AI-native university: voice-first, offline tutoring on cheap hardware for students in Sub-Saharan Africa.",
      fr: "Une université native IA : un tutorat vocal et hors-ligne, sur du matériel abordable, pour les étudiants d'Afrique subsaharienne.",
      zh: "一所 AI 原生大学：在廉价硬件上为撒哈拉以南非洲学生提供语音优先、可离线的辅导。",
    },
    cover: { words: "akilli", tone: "ink" },
    links: [{ label: { en: "akilli.ai", fr: "akilli.ai", zh: "akilli.ai" }, href: "https://akilli.ai", external: true }],
  },
];

export interface Recognition {
  name: Localized;
  logo: string;
  href: string;
}

// Shown as one quiet row under the hero; the details live in Honors.
export const recognitions: Recognition[] = [
  {
    name: { en: "Rhodes Scholar-Elect", fr: "Rhodes Scholar-Elect", zh: "罗德学者当选人" },
    logo: "rhodes.png",
    href: "https://www.rhodeshouse.ox.ac.uk/scholar-network/rhodes-scholar-bios/rhodes-scholars-class-of-2027/josue-godeme/",
  },
  {
    name: { en: "Schwarzman Scholar", fr: "Schwarzman Scholar", zh: "苏世民学者" },
    logo: "schwarzman.png",
    href: "https://www.schwarzmanscholars.org/scholars/?y=2026",
  },
  {
    name: { en: "Stamps Scholar", fr: "Stamps Scholar", zh: "Stamps Scholar" },
    logo: "stamps.png",
    href: "https://www.stampsscholars.org/",
  },
  {
    name: { en: "King Scholar", fr: "King Scholar", zh: "King Scholar" },
    logo: "king.png",
    href: "https://students.dartmouth.edu/fgo/programs/king-scholars",
  },
];

export const pressLink =
  "https://home.dartmouth.edu/news/2026/12/three-dartmouth-named-rhodes-scholars";
