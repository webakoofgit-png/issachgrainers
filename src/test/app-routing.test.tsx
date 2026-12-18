import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { products } from "@/lib/catalog";
import { projects } from "@/lib/projects";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each([
    ["/", "/"],
    ["/products", "/products/"],
    ["/about", "/about"],
    ["/projects", "/projects"],
    ["/manufacturing", "/manufacturing"],
    ["/downloads", "/downloads"],
    ["/contact", "/contact"],
    ["/news", "/news"],
    ["/team", "/team"],
    ["/sectors", "/sectors"],
    ...projects.map(({ slug }) => [`/projects/${slug}`, "/projects_/$project"]),
    ...products.map(({ slug }) => [`/products/${slug}`, "/products/$slug"]),
  ] as [string, string][])("routes %s to its own page", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).toBe(routeId);
  });
});
