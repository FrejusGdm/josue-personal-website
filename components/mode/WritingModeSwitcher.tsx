"use client";

import EditorialWritingPage from "@/components/sections/editorial/EditorialWritingPage";
import CurrentWriting from "@/components/sections/CurrentWriting";
import { useMode } from "./useMode";
import { EditorialReveal } from "./EditorialLoader";
import type { EssayMeta } from "@/lib/mdx";

interface Props {
  essays: EssayMeta[];
}

export function WritingModeSwitcher({ essays }: Props) {
  const { mode } = useMode();
  if (mode === "editorial") return <EditorialReveal><EditorialWritingPage essays={essays} /></EditorialReveal>;
  return <CurrentWriting essays={essays} />;
}
