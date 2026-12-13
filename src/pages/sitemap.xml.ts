import type { APIRoute } from "astro";
import { publishedProjects } from "../data/projects";

// Static top-level pages are discovered from the file system, so new pages are included automatically.
const pagePaths = Object.keys(import.meta.glob("./*.astro"))
  .map((file) => file.replace(/^\.\/|\.astro$/g, ""))
  .filter((name) => name !== "404")
  .map((name) => (name === "index" ? "/" : `/${name}/`));

const paths = [
  ...pagePaths,
  ...publishedProjects.map((project) => `/projects/${project.slug}/`),
].sort();

export const GET: APIRoute = ({ site }) => {
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`)
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
