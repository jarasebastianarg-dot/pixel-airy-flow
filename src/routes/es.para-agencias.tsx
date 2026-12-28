import { createFileRoute } from "@tanstack/react-router";
import { AgenciesPage, agenciesHead } from "@/pages/agencies";

export const Route = createFileRoute("/es/para-agencias")({
  component: AgenciesPage,
  head: () => agenciesHead("es"),
});
