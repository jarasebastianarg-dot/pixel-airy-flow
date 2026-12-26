import { createFileRoute } from "@tanstack/react-router";
import { aboutHead } from "@/lib/seo";
import { AboutPage } from "@/pages/about";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => aboutHead("en"),
});
