import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();
  let resetHomeOnReload =
    typeof window !== "undefined" &&
    window.location.pathname === "/" &&
    (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)
      ?.type === "reload";

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: ({ location }) => {
      if (!resetHomeOnReload) return true;
      resetHomeOnReload = false;
      if (location.pathname !== "/") return true;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return false;
    },
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
