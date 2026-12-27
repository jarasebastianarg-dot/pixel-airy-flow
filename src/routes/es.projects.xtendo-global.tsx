import { createFileRoute } from "@tanstack/react-router";
import { caseHead } from "@/lib/caseMeta";
import { XtendoGlobalProject } from "@/pages/projects/xtendo-global";

export const Route = createFileRoute("/es/projects/xtendo-global")({
  component: XtendoGlobalProject,
  head: () => caseHead("xtendo-global", "es"),
});
