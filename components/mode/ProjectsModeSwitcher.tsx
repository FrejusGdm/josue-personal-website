"use client";

import ProjectsEditorial from "@/components/projects/ProjectsEditorial";
import ProjectsCurrent from "@/components/projects/ProjectsCurrent";
import { useMode } from "./useMode";
import { EditorialReveal } from "./EditorialLoader";

export function ProjectsModeSwitcher() {
  const { mode } = useMode();
  if (mode === "editorial") return <EditorialReveal><ProjectsEditorial /></EditorialReveal>;
  return <ProjectsCurrent />;
}
