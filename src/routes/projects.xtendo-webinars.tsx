import { createFileRoute, redirect } from "@tanstack/react-router";

/* The webinar case now lives inside the Xtendo Global case. Old links land there. */
export const Route = createFileRoute("/projects/xtendo-webinars")({
  beforeLoad: () => {
    throw redirect({ to: "/projects/xtendo-global", hash: "webinars", statusCode: 301 });
  },
});
