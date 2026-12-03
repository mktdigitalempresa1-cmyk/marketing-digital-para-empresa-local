import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { BASE_URL } from "@/data/site";
import { CIDADES } from "@/data/cidades";
import { TEMAS_LOCAIS } from "@/data/blog-local";

/**
 * Sitemap próprio dos artigos locais do blog (/blog/local/{tema}/{cidade}),
 * separado do sitemap principal para acompanhar a indexação desse grupo
 * de páginas no Search Console.
 */
export const Route = createFileRoute("/sitemap-blog-local.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/blog/local", changefreq: "weekly", priority: "0.8" },
          ...CIDADES.flatMap((c) =>
            TEMAS_LOCAIS.map((t) => ({
              path: `/blog/local/${t.slug}/${c.slug}`,
              changefreq: "monthly",
              priority: "0.6",
            })),
          ),
        ];

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...entries.map((e) =>
            [
              `  <url>`,
              `    <loc>${BASE_URL}${e.path}</loc>`,
              `    <changefreq>${e.changefreq}</changefreq>`,
              `    <priority>${e.priority}</priority>`,
              `  </url>`,
            ].join("\n"),
          ),
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
