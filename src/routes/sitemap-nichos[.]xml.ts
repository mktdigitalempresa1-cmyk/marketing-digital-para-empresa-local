import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { BASE_URL, NICHOS } from "@/data/site";

/**
 * Sitemap próprio das páginas de nicho e especialidade (/nicho/{slug}),
 * separado do sitemap principal para acompanhar a indexação desse grupo
 * de páginas no Search Console.
 */
export const Route = createFileRoute("/sitemap-nichos.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/nichos", changefreq: "weekly", priority: "0.8" },
          ...NICHOS.map((n) => ({
            path: `/nicho/${n.slug}`,
            changefreq: "monthly",
            priority: "0.7",
          })),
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
