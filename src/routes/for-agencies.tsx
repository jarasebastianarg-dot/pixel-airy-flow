import { createFileRoute } from "@tanstack/react-router";
import { AgenciesPage, agenciesHead } from "@/pages/agencies";

export const Route = createFileRoute("/for-agencies")({
  component: AgenciesPage,
  head: () => agenciesHead("en"),
});
