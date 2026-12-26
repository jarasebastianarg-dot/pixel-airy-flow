import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // The code of a page starts loading when the mouse or the finger is on its link
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
  });

  return router;
};
