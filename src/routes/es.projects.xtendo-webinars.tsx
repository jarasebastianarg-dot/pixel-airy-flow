import { createFileRoute } from "@tanstack/react-router";
import { caseHead } from "@/lib/caseMeta";
import { XtendoWebinarsProject } from "@/pages/projects/xtendo-webinars";

export const Route = createFileRoute("/es/projects/xtendo-webinars")({
  component: XtendoWebinarsProject,
  head: () => caseHead("xtendo-webinars", "es"),
});
