import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { rewriteLegacyPath } from "./lib/legacy-paths";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    rewrite: { input: rewriteLegacyPath },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
