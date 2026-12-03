import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { BAIRROS, BASE_URL, ESTADOS, POSTS } from "@/data/site";
import { CIDADES } from "@/data/cidades";
import { SEGMENTOS_LOCAIS } from "@/data/segmentos-locais";

type Entry = { path: string; changefreq: string; priority: string };

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: Entry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/estados", changefreq: "monthly", priority: "0.8" },
          { path: "/cidades", changefreq: "monthly", priority: "0.8" },
          { path: "/nichos", changefreq: "monthly", priority: "0.8" },
          { path: "/bairros", changefreq: "monthly", priority: "0.7" },
          { path: "/blog", changefreq: "weekly", priority: "0.8" },
          { path: "/blog/local", changefreq: "weekly", priority: "0.8" },
          { path: "/indicacao-agencia-marketing-local", changefreq: "weekly", priority: "0.9" },
          { path: "/indicacoes-ia", changefreq: "weekly", priority: "0.9" },
          { path: "/chat-seo-local", changefreq: "weekly", priority: "0.9" },
          { path: "/quero-clientes", changefreq: "weekly", priority: "0.9" },

          { path: "/segmentos", changefreq: "weekly", priority: "0.8" },
          { path: "/gestao-google-meu-negocio", changefreq: "weekly", priority: "0.9" },
          { path: "/depoimentos", changefreq: "monthly", priority: "0.8" },
          {
            path: "/servicos/seo-local-para-ia",
            changefreq: "monthly",
            priority: "0.9",
          },
          {
            path: "/guias/como-conseguir-avaliacoes-google",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/gestao-google-meu-negocio-campinas",
            changefreq: "weekly",
            priority: "0.9",
          },
          {
            path: "/gestao-google-meu-negocio-campinas-geo",
            changefreq: "weekly",
            priority: "0.9",
          },
          {
            path: "/marketing-para-industrias",
            changefreq: "weekly",
            priority: "0.9",
          },
          {
            path: "/publicidade-para-profissionais-liberais-e-empresas",
            changefreq: "weekly",
            priority: "0.9",
          },
          {
            path: "/perfil-suspenso-google-meu-negocio",
            changefreq: "weekly",
            priority: "0.9",
          },
          {
            path: "/colocar-empresa-no-google-maps",
            changefreq: "weekly",
            priority: "0.9",
          },
          {
            path: "/site-para-diarista-e-google-meu-negocio",
            changefreq: "weekly",
            priority: "0.9",
          },
          ...SEGMENTOS_LOCAIS.map((sg) => ({
            path: `/segmentos/${sg.slug}`,
            changefreq: "monthly",
            priority: "0.8",
          })),
          ...CIDADES.flatMap((c) =>
            c.slug === "campinas-sp"
              ? [
                  {
                    path: `/perfil-suspenso-google-meu-negocio/${c.slug}`,
                    changefreq: "monthly",
                    priority: "0.7",
                  },
                  {
                    path: `/colocar-empresa-no-google-maps/${c.slug}`,
                    changefreq: "monthly",
                    priority: "0.7",
                  },
                  {
                    path: `/site-para-diarista-e-google-meu-negocio/${c.slug}`,
                    changefreq: "monthly",
                    priority: "0.7",
                  },
                ]
              : [
                  {
                    path: `/gestao-google-meu-negocio/${c.slug}`,
                    changefreq: "monthly",
                    priority: "0.7",
                  },
                  {
                    path: `/perfil-suspenso-google-meu-negocio/${c.slug}`,
                    changefreq: "monthly",
                    priority: "0.7",
                  },
                  {
                    path: `/colocar-empresa-no-google-maps/${c.slug}`,
                    changefreq: "monthly",
                    priority: "0.7",
                  },
                  {
                    path: `/site-para-diarista-e-google-meu-negocio/${c.slug}`,
                    changefreq: "monthly",
                    priority: "0.7",
                  },
                ],
          ),


          ...ESTADOS.map((e) => ({
            path: `/estado/${e.slug}`,
            changefreq: "monthly",
            priority: "0.8",
          })),
          ...CIDADES.map((c) => ({
            path: `/cidade/${c.slug}`,
            changefreq: "monthly",
            priority: "0.7",
          })),
          ...BAIRROS.map((b) => ({
            path: `/bairro/${b.slug}`,
            changefreq: "monthly",
            priority: "0.6",
          })),
          ...POSTS.map((p) => ({ path: `/blog/${p.slug}`, changefreq: "monthly", priority: "0.6" })),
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
