import { BASE_URL } from "@/data/site";

const GATEWAY = "https://connector-gateway.lovable.dev/google_search_console";

function headers() {
  const lovableApiKey = process.env["LOVABLE_API_KEY"];
  const connectionApiKey = process.env["GOOGLE_SEARCH_CONSOLE_API_KEY"];
  if (!lovableApiKey || !connectionApiKey) {
    throw new Error(
      "Google Search Console não está conectado a este projeto. Conecte o Search Console para ver os dados.",
    );
  }
  return {
    Authorization: `Bearer ${lovableApiKey}`,
    "X-Connection-Api-Key": connectionApiKey,
    "Content-Type": "application/json",
  };
}

type SiteEntry = { siteUrl: string; permissionLevel?: string };

function coversTarget(siteUrl: string, target: URL) {
  if (siteUrl.startsWith("sc-domain:")) {
    const domain = siteUrl.slice("sc-domain:".length).toLowerCase();
    const host = target.hostname.toLowerCase();
    return host === domain || host.endsWith(`.${domain}`);
  }
  try {
    return target.href.startsWith(new URL(siteUrl).href);
  } catch {
    return false;
  }
}

export type SiteResolution =
  | { status: "selected"; siteUrl: string }
  | { status: "selection_required"; candidates: string[] };

async function gscFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${GATEWAY}${path}`, { ...init, headers: headers() });
  if (!res.ok) {
    const body = await res.text();
    if (res.status === 403) {
      throw new Error(
        `A conta conectada não tem acesso a esta propriedade do Search Console [403]: ${body}`,
      );
    }
    throw new Error(`Search Console respondeu com erro [${res.status}]: ${body}`);
  }
  return res.json() as Promise<any>;
}

/** Lista as propriedades verificadas que cobrem o domínio do site. */
export async function resolveSiteUrl(selectedSiteUrl?: string): Promise<SiteResolution> {
  const data = await gscFetch("/webmasters/v3/sites");
  const target = new URL(`${BASE_URL}/`);
  const matches = (data.siteEntry ?? []).filter(
    (e: SiteEntry) => e.permissionLevel !== "siteUnverifiedUser" && coversTarget(e.siteUrl, target),
  );
  if (selectedSiteUrl) {
    const found = matches.find((e: SiteEntry) => e.siteUrl === selectedSiteUrl);
    if (!found) throw new Error("A propriedade selecionada não está verificada para este site.");
    return { status: "selected", siteUrl: found.siteUrl };
  }
  if (matches.length === 0) {
    throw new Error("Nenhuma propriedade verificada do Search Console cobre este domínio.");
  }
  if (matches.length === 1) return { status: "selected", siteUrl: matches[0].siteUrl };
  return { status: "selection_required", candidates: matches.map((e: SiteEntry) => e.siteUrl) };
}

const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Janela de N dias completos terminando há 2 dias (latência do Search Console). */
function janela(dias: number, deslocamento = 0) {
  const fim = new Date(Date.now() - (2 + deslocamento * dias) * 86400000);
  const inicio = new Date(fim.getTime() - (dias - 1) * 86400000);
  return { startDate: iso(inicio), endDate: iso(fim) };
}

type Totais = { clicks: number; impressions: number; ctr: number; position: number };

function somaTotais(rows: any[]): Totais {
  const t = rows?.[0];
  return {
    clicks: t?.clicks ?? 0,
    impressions: t?.impressions ?? 0,
    ctr: t?.ctr ?? 0,
    position: t?.position ?? 0,
  };
}

async function query(siteUrl: string, body: Record<string, unknown>) {
  return gscFetch(`/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export type RelatorioMensal = {
  siteUrl: string;
  periodo: { startDate: string; endDate: string };
  periodoAnterior: { startDate: string; endDate: string };
  totais: Totais;
  totaisAnterior: Totais;
  consultas: { termo: string; clicks: number; impressions: number; ctr: number; position: number }[];
  paginas: { url: string; clicks: number; impressions: number; ctr: number; position: number }[];
  dispositivos: { nome: string; clicks: number; impressions: number }[];
  sitemap: {
    path: string;
    lastSubmitted?: string;
    lastDownloaded?: string;
    urlsEnviadas?: number;
    erros: number;
    avisos: number;
    pendente?: boolean;
  } | null;
  ga: { measurementId: string };
};

/** Relatório de 30 dias (com comparativo do período anterior) direto do Search Console. */
export async function relatorioMensal(dias: number, selectedSiteUrl?: string) {
  const resolution = await resolveSiteUrl(selectedSiteUrl);
  if (resolution.status === "selection_required") return resolution;
  const siteUrl = resolution.siteUrl;

  const atual = janela(dias);
  const anterior = janela(dias, 1);

  const [tot, totAnt, consultas, paginas, dispositivos, sitemap] = await Promise.all([
    query(siteUrl, { ...atual, dimensions: [] }),
    query(siteUrl, { ...anterior, dimensions: [] }),
    query(siteUrl, { ...atual, dimensions: ["query"], rowLimit: 25 }),
    query(siteUrl, { ...atual, dimensions: ["page"], rowLimit: 25 }),
    query(siteUrl, { ...atual, dimensions: ["device"], rowLimit: 10 }),
    statusSitemap(siteUrl).catch(() => null),
  ]);

  const relatorio: RelatorioMensal = {
    siteUrl,
    periodo: atual,
    periodoAnterior: anterior,
    totais: somaTotais(tot.rows ?? []),
    totaisAnterior: somaTotais(totAnt.rows ?? []),
    consultas: (consultas.rows ?? []).map((r: any) => ({
      termo: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    })),
    paginas: (paginas.rows ?? []).map((r: any) => ({
      url: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    })),
    dispositivos: (dispositivos.rows ?? []).map((r: any) => ({
      nome: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
    })),
    sitemap,
    ga: { measurementId: "G-T0189QT68N" },
  };
  return { status: "ok" as const, relatorio };
}

async function statusSitemap(siteUrl: string) {
  const sitemapUrl = `${BASE_URL}/sitemap.xml`;
  const data = await gscFetch(
    `/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/sitemaps/${encodeURIComponent(sitemapUrl)}`,
  );
  const contents = data.contents?.[0];
  return {
    path: data.path ?? sitemapUrl,
    lastSubmitted: data.lastSubmitted,
    lastDownloaded: data.lastDownloaded,
    urlsEnviadas: contents ? Number(contents.submitted) : undefined,
    erros: Number(data.errors ?? 0),
    avisos: Number(data.warnings ?? 0),
    pendente: data.isPending,
  };
}

/* ------------------------- Auditoria técnica de SEO ------------------------- */

export type Checagem = {
  nome: string;
  status: "ok" | "alerta" | "erro";
  detalhe: string;
};

const PAGINAS_AUDITADAS = [
  "/",
  "/estados",
  "/cidades",
  "/nichos",
  "/blog",
  "/depoimentos",
  "/servicos/seo-local-para-ia",
];

async function texto(url: string) {
  const res = await fetch(url, { headers: { "User-Agent": "PainelSEO/1.0" } });
  return {
    ok: res.ok,
    status: res.status,
    contentType: res.headers.get("content-type") ?? "",
    body: await res.text(),
  };
}

export async function auditoriaSeo(): Promise<{ checagens: Checagem[]; geradoEm: string }> {
  const checagens: Checagem[] = [];

  // robots.txt
  try {
    const r = await texto(`${BASE_URL}/robots.txt`);
    if (!r.ok) {
      checagens.push({ nome: "robots.txt", status: "erro", detalhe: `HTTP ${r.status}` });
    } else if (/^\s*Disallow:\s*\/\s*$/im.test(r.body) && !/Allow:\s*\//i.test(r.body)) {
      checagens.push({
        nome: "robots.txt",
        status: "erro",
        detalhe: "Bloqueando todo o site (Disallow: /).",
      });
    } else {
      const temSitemap = r.body.includes(`${BASE_URL}/sitemap.xml`);
      checagens.push({
        nome: "robots.txt",
        status: temSitemap ? "ok" : "alerta",
        detalhe: temSitemap
          ? "Liberado e apontando para o sitemap do domínio atual."
          : "Liberado, mas sem a diretiva Sitemap do domínio atual.",
      });
    }
  } catch (e) {
    checagens.push({ nome: "robots.txt", status: "erro", detalhe: String(e) });
  }

  // sitemap.xml
  try {
    const s = await texto(`${BASE_URL}/sitemap.xml`);
    const xml = s.contentType.includes("xml") && s.body.trimStart().startsWith("<?xml");
    const urls = (s.body.match(/<loc>/g) ?? []).length;
    const foraDoDominio = (s.body.match(/<loc>(?!https:\/\/[^<]*<)/g) ?? []).length > 0;
    const dominioErrado = s.body.includes("<loc>") && !s.body.includes(`<loc>${BASE_URL}`);
    checagens.push({
      nome: "sitemap.xml",
      status: !s.ok ? "erro" : xml && urls > 0 && !dominioErrado ? "ok" : "alerta",
      detalhe: !s.ok
        ? `HTTP ${s.status} — o Google registra erro 404/HTML.`
        : `${urls} URLs, content-type "${s.contentType}"${xml ? "" : " (não é XML válido)"}${
            dominioErrado ? " — URLs de outro domínio" : ""
          }${foraDoDominio ? "" : ""}`,
    });
  } catch (e) {
    checagens.push({ nome: "sitemap.xml", status: "erro", detalhe: String(e) });
  }

  // llms.txt
  try {
    const l = await texto(`${BASE_URL}/llms.txt`);
    checagens.push({
      nome: "llms.txt",
      status: l.ok ? "ok" : "alerta",
      detalhe: l.ok ? "Disponível para os agentes de IA." : `HTTP ${l.status}`,
    });
  } catch (e) {
    checagens.push({ nome: "llms.txt", status: "alerta", detalhe: String(e) });
  }

  // Canônicas, títulos, H1 e dados estruturados por página
  for (const path of PAGINAS_AUDITADAS) {
    const url = `${BASE_URL}${path}`;
    try {
      const p = await texto(url);
      if (!p.ok) {
        checagens.push({ nome: `Página ${path}`, status: "erro", detalhe: `HTTP ${p.status}` });
        continue;
      }
      const canonical = p.body.match(
        /<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i,
      )?.[1];
      const title = p.body.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() ?? "";
      const description =
        p.body.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i)?.[1] ?? "";
      const h1 = (p.body.match(/<h1[\s>]/gi) ?? []).length;
      const jsonLd = (p.body.match(/application\/ld\+json/g) ?? []).length;
      const noindex = /<meta[^>]+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(p.body);

      const problemas: string[] = [];
      if (!canonical) problemas.push("sem canonical");
      else if (canonical !== url && canonical !== `${url}/`)
        problemas.push(`canonical aponta para ${canonical}`);
      if (!title) problemas.push("sem título");
      else if (title.length > 60) problemas.push(`título com ${title.length} caracteres`);
      if (!description) problemas.push("sem meta description");
      else if (description.length > 160)
        problemas.push(`description com ${description.length} caracteres`);
      if (h1 !== 1) problemas.push(`${h1} tags H1`);
      if (jsonLd === 0) problemas.push("sem dados estruturados");
      if (noindex) problemas.push("marcada como noindex");

      checagens.push({
        nome: `Página ${path}`,
        status: problemas.length === 0 ? "ok" : problemas.length > 1 ? "erro" : "alerta",
        detalhe:
          problemas.length === 0
            ? `Canonical correta, ${title.length} caracteres no título, 1 H1 e ${jsonLd} blocos JSON-LD.`
            : problemas.join("; "),
      });
    } catch (e) {
      checagens.push({ nome: `Página ${path}`, status: "erro", detalhe: String(e) });
    }
  }

  return { checagens, geradoEm: new Date().toISOString() };
}
