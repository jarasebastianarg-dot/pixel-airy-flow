import { createFileRoute } from "@tanstack/react-router";
import { caseHead } from "@/lib/caseMeta";
import { BuildProject } from "@/pages/projects/build";

export const Route = createFileRoute("/projects/build")({
  component: BuildProject,
  head: () => caseHead("build", "en"),
});
