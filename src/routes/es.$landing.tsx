import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { LandingPage, findLanding, landingHead } from "@/pages/landing";

/** Short keyword landing pages (see src/lib/landings.ts) */
export const Route = createFileRoute("/es/$landing")({
  loader: ({ params }) => {
    if (findLanding(params.landing, "es")) return;
    // The name of the page in the other language: go to this language's own address
    const other = findLanding(params.landing, "en");
    if (other) throw redirect({ href: other.es.path, statusCode: 301 });
    throw notFound();
  },
  head: ({ params }) => landingHead(params.landing, "es"),
  component: LandingPage,
});
