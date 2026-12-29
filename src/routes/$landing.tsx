import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { LandingPage, findLanding, landingHead } from "@/pages/landing";

/** Short keyword landing pages (see src/lib/landings.ts) */
export const Route = createFileRoute("/$landing")({
  loader: ({ params }) => {
    if (findLanding(params.landing, "en")) return;
    // The name of the page in the other language: go to this language's own address
    const other = findLanding(params.landing, "es");
    if (other) throw redirect({ href: other.en.path, statusCode: 301 });
    throw notFound();
  },
  head: ({ params }) => landingHead(params.landing, "en"),
  component: LandingPage,
});
