"use client";

import EditorialResearch from "@/components/sections/editorial/EditorialResearch";
import CurrentResearch from "@/components/sections/CurrentResearch";
import { useMode } from "./useMode";
import { EditorialReveal } from "./EditorialLoader";

export function ResearchModeSwitcher() {
  const { mode } = useMode();
  if (mode === "editorial") return <EditorialReveal><EditorialResearch /></EditorialReveal>;
  return <CurrentResearch />;
}
