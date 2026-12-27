import { createFileRoute } from "@tanstack/react-router";
import { aboutHead } from "@/lib/seo";
import { AboutPage } from "@/pages/about";

export const Route = createFileRoute("/es/about")({
  component: AboutPage,
  head: () => aboutHead("es"),
});
