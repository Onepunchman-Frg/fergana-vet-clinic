import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    // Адреса /uz/ и /en/ — как в canonical и sitemap.xml.
    trailingSlash: "always",
    defaultPreloadStaleTime: 0,
  });

  return router;
};
