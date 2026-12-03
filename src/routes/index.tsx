import { createFileRoute } from "@tanstack/react-router";
import { BAIRROS, TOTAL_CIDADES, ESTADOS, NICHOS, POSTS, OG_IMAGE, waMsgLink } from "@/data/site";
import { localBusinessSchema } from "@/data/schema";
import { HOME_FAQS } from "@/data/faq-home";
import { trackInternalLinkClick, trackWhatsAppClick } from "@/lib/analytics";
import { MapaSection } from "@/components/MapaSection";


import * as zr from "react";
import { jsx as p, jsxs as S } from "react/jsx-runtime";
const FaqLazy = zr.lazy(() => import("../components/FaqSection"));
const CasosLazy = zr.lazy(() =>
  import("../components/CasosSection").then((m) => ({ default: m.CasosSection })),
);
import {
  Shield as En,
  MessageCircle as Ve,
  ArrowRight as Bt,
  X as Pr,
  Menu as Cr,
  MapPinned as kr,
  Megaphone as Er,
  Search as wn,
  MonitorSmartphone as _r,
  Star as De,
  Zap as Nr,
  Phone as Sn,
  CircleCheck as St,
  Crown as gn,
  Settings2 as kn,
  Sparkles as wt,
  ChartColumn as gt,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Empresa Local no 1º Lugar do Google Maps em 30 Dias" },
      {
        name: "description",
        content:
          "Colocamos sua empresa em 1º no Google Maps e na busca local: Google Meu Negócio, SEO Local e Google Ads. Análise gratuita no WhatsApp hoje.",
      },
      {
        name: "keywords",
        content:
          "mkt, mkt digital, mkt digital para empresa local, mkt empresa, empresa mkt, agencia mkt, agência de mkt digital, agencia de marketing em campinas, mkt digital para empresa em campinas, agencia de marketing ecommerce, marketing digital, minha empresa no google, SEO Local, Google Meu Negócio, Google Business Profile, Google Ads Local, gestão de perfil, empresa local, posicionamento Google, Campinas SP",
      },

      {
        property: "og:title",
        content: "MKT Digital Para Empresa Local - Especialistas em Posicionamento Local",
      },
      {
        property: "og:description",
        content:
          "Posicionamos sua empresa em primeiro no Google Maps e busca local. 30-60 dias resultados, foco em ligações e WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: OG_IMAGE },
      {
        name: "twitter:title",
        content: "MKT Digital Para Empresa Local - Especialistas em Posicionamento Local",
      },
      {
        name: "twitter:description",
        content:
          "SEO Local, Google Meu Negócio e Google Ads para empresas locais. Resultados em 30-60 dias.",
      },
      { property: "og:url", content: "https://marketing-digitalparaempresalocal.vercel.app/" },
    ],
    links: [
      { rel: "canonical", href: "https://marketing-digitalparaempresalocal.vercel.app/" },
    ],

    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            localBusinessSchema(),
            {
              "@type": "Organization",
              "@id": "https://marketing-digitalparaempresalocal.vercel.app/#organization",
              name: "MKT Digital Para Empresa Local",
              url: "https://marketing-digitalparaempresalocal.vercel.app/",
              areaServed: "BR",
              description:
                "Especialistas em posicionamento local: SEO Local, Google Meu Negócio e Google Ads para empresas locais em todo o Brasil.",
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "customer service",
                  telephone: "+55 11 98648-0870",
                  availableLanguage: ["pt-BR"],
                },
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://marketing-digitalparaempresalocal.vercel.app/#website",
              name: "MKT Digital Para Empresa Local",
              url: "https://marketing-digitalparaempresalocal.vercel.app/",
              inLanguage: "pt-BR",
              description:
                "Site especializado em SEO Local, gestão de Google Meu Negócio e Google Ads para empresas locais.",
              publisher: { "@id": "https://marketing-digitalparaempresalocal.vercel.app/#organization" },
            },
            {
              "@type": "Service",
              name: "Gestão de Perfil no Google Meu Negócio e SEO Local",
              serviceType: "SEO Local e gestão de Google Business Profile",
              provider: { "@id": "https://marketing-digitalparaempresalocal.vercel.app/#organization" },
              areaServed: { "@type": "Country", name: "Brasil" },
              description:
                "Diagnóstico do perfil no Google Meu Negócio, otimização de categorias, fotos, postagens e avaliações, SEO local e campanhas de Google Ads focadas em ligações e WhatsApp.",
            },
          ],
        }),
      },
    ],
  }),
  component: ki,
});

function waHome(secao: string) {
  const query = new URLSearchParams({
    text: "Olá! Quero ativar meus clientes agora na minha região",
    utm_source: "site",
    utm_medium: "whatsapp",
    utm_campaign: "local_seo",
    utm_content: "home",
    utm_term: "/",
    utm_id: secao,
  });
  return `https://wa.me/5511986480870?${query.toString()}`;
}
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-label="WhatsApp"
      role="img"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.191 5.076 4.483.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.955L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function NationalLinks() {
  const groups = [
    { title: "Atendimento por estado", href: "/estados", items: ESTADOS.map((e) => ({ label: e.nome, href: `/estado/${e.slug}` })) },
    { title: "Nichos e profissões", href: "/nichos", items: NICHOS.map((n) => ({ label: n.nome, href: `/nicho/${n.slug}` })) },
    { title: "Bairros atendidos", href: "/bairros", items: BAIRROS.map((b) => ({ label: `${b.nome} - ${b.uf}`, href: `/bairro/${b.slug}` })) },
    { title: "Blog de SEO Local", href: "/blog", items: POSTS.slice(0, 12).map((p2) => ({ label: p2.title, href: `/blog/${p2.slug}` })) },
  ];
  return (
    <section
      className="mx-auto max-w-6xl px-5 py-16"
      id="cobertura-nacional"
      aria-labelledby="cobertura-nacional-title"
    >
      <h2 id="cobertura-nacional-title" className="text-2xl md:text-3xl font-semibold">
        Cobertura nacional
      </h2>
      <p className="mt-3 max-w-2xl text-[14px] text-white/65">
        Atendemos empresas locais nas {TOTAL_CIDADES} cidades do Brasil, em todos os 27 estados, com
        atendimento 100% online e WhatsApp personalizado por cidade e segmento.
      </p>
      <div className="mt-8 space-y-8">
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="text-[15px] font-semibold">
              <a href={g.href} className="hover:text-[#00FF88]">{g.title}</a>
            </h3>
            {g.title === "Blog de SEO Local" && (
              <div className="mt-3 rounded-2xl border border-[#00FF88]/30 bg-gradient-to-r from-[#00FF88]/10 to-transparent p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-white">Perfil de empresa suspenso no Google?</h4>
                    <p className="mt-1 text-[12.5px] text-white/60">Recuperamos perfis suspensos no Google Meu Negócio. Análise gratuita do seu caso no WhatsApp.</p>
                  </div>
                  <a
                    href={waMsgLink(
                      "Olá! Meu perfil de empresa foi suspenso no Google. Quero a análise gratuita para recuperar o perfil. Nome da empresa e cidade:",
                      { secao: "recuperacao_perfil_suspenso", tipo: "home", pagina: "/", campanha: "recuperacao_perfil" },
                    )}
                    target="_blank"
                    rel="noopener"
                    onClick={() => trackWhatsAppClick({ location: "recuperacao_perfil_suspenso", tipo: "home", campanha: "recuperacao_perfil" })}
                    className="shrink-0 rounded-full bg-[#00FF88] px-4 py-2 text-center text-[12.5px] font-semibold text-black transition hover:bg-[#00FF88]/90"
                  >
                    Recuperar perfil agora
                  </a>
                </div>
              </div>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {g.items.map((i) => (
                <a
                  key={i.href}
                  href={i.href}
                  className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[12.5px] text-white/65 transition hover:border-[#00FF88]/50 hover:text-white"
                >
                  {i.label}
                </a>
              ))}
            </div>
          </div>
        ))}
        <div className="flex flex-wrap gap-2 text-[13px]">
          <a href="/cidades" className="text-[#00FF88] hover:underline">Ver todas as {TOTAL_CIDADES} cidades</a>
        </div>
      </div>
    </section>
  );
}

function ki() {
  let [e, t] = zr.useState(!1),
    [n, r] = zr.useState<number | null>(0);
  let l = [
    {
      icon: kr,
      title: "Gestão de Perfil Google Meu Negócio",
      desc: "Otimizamos seu perfil com categorias corretas, palavras-chave locais, fotos profissionais, postagens semanais estratégicas e gestão de avaliações para posicionar sua empresa no topo do mapa.",
      tag: "Mais procurado",
    },
    {
      icon: Er,
      title: "Gestão de Google Ads Local",
      desc: "Gestão completa de campanhas Search, Performance Max e Local para gerar ligações, mensagens no WhatsApp e vendas com o menor custo por lead.",
      tag: "ROI Imediato",
    },
    {
      icon: wn,
      title: "SEO Local",
      desc: "Estratégia completa de SEO orgânico local para dominar sua cidade no Google. Otimização on-page, off-page e técnica focada em buscas 'perto de mim' e por bairro.",
      tag: "Domínio orgânico",
    },
    {
      icon: _r,
      title: "Sites de Alta Conversão",
      desc: "Criação de sites e landing pages focadas em converter visitante em cliente, com otimização para Google e WhatsApp. Design premium que vende.",
      tag: "Converte +300%",
    },
  ];
  return S("div", {
    className:
      "min-h-screen bg-[#0A0A0A] text-white selection:bg-[#00FF88]/30 selection:text-white",
    style: { fontFamily: "Inter, sans-serif" },
    children: [
      p("style", {
        children: `
        .serif { font-family: 'Playfair Display', serif; }
        .glow-green { box-shadow: 0 0 20px rgba(0,255,136,0.4), 0 0 40px rgba(0,255,136,0.15); }
        .glow-gold { box-shadow: 0 0 20px rgba(212,175,55,0.25); }
        .grid-bg {
          background-image: 
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        .circuit-line {
          stroke-dasharray: 6 8;
          animation: dash 20s linear infinite;
        }
        @keyframes dash {
          to { stroke-dashoffset: -1000; }
        }
        @keyframes float {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes pulse-soft {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.06); }
        }
        .animate-pulse-soft {
          animation: pulse-soft 2.2s ease-in-out infinite;
        }
      `,
      }),
      S("header", {
        className:
          "sticky top-0 z-40 backdrop-blur-xl bg-[#0A0A0A]/80 border-b border-white/[0.06]",
        children: [
          S("div", {
            className:
              "max-w-[1280px] mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between",
            children: [
              S("a", {
                href: "#",
                className: "flex items-center gap-3 group",
                children: [
                  S("div", {
                    className: "relative",
                    children: [
                      S("div", {
                        className:
                          "w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#FFD700] to-[#D4AF37] flex items-center justify-center glow-gold",
                        children: [
                          p(En, { className: "w-6 h-6 text-black fill-black/10" }),
                          p("span", {
                            className:
                              "absolute text-[11px] font-black text-black tracking-tighter",
                            style: { fontFamily: "Playfair Display" },
                            children: "G",
                          }),
                        ],
                      }),
                      p("div", {
                        className:
                          "absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#00D4FF] rounded-full blur-[0.5px] animate-pulse",
                      }),
                    ],
                  }),
                  S("div", {
                    className: "leading-none",
                    children: [
                      S("div", {
                        className: "font-bold tracking-tight text-[15px] flex items-baseline gap-1",
                        children: [
                          p("span", { children: "MKT Digital" }),
                          p("span", {
                            className:
                              "text-[10px] font-semibold tracking-[0.18em] text-[#D4AF37] ml-1",
                            children: "PARA EMPRESA LOCAL",
                          }),
                        ],
                      }),
                      p("div", {
                        className: "text-[10px] tracking-widest text-white/65 uppercase mt-[2px]",
                        children: "Gestão de Perfil • SP",
                      }),
                    ],
                  }),
                ],
              }),
              S("nav", {
                className: "hidden lg:flex items-center gap-8 text-[13.5px] text-white/70",
                children: [
                  p("a", {
                    href: "#servicos",
                    className: "hover:text-white transition",
                    children: "Serviços",
                  }),
                  p("a", {
                    href: "#como-funciona",
                    className: "hover:text-white transition",
                    children: "Como funciona",
                  }),
                  p("a", {
                    href: "#depoimentos",
                    className: "hover:text-white transition",
                    children: "Depoimentos",
                  }),
                  p("a", {
                    href: "#faq",
                    className: "hover:text-white transition",
                    children: "FAQ",
                  }),
                  p("a", {
                    href: "/servicos/seo-local-para-ia",
                    className: "hover:text-white transition",
                    children: "SEO para IA",
                  }),
                  p("a", {
                    href: "/blog",
                    className: "hover:text-white transition",
                    children: "Blog",
                  }),

                ],
              }),
              p("div", {
                className: "hidden lg:flex items-center gap-3",
                children: S("a", {
                  href: waHome("hero"),
                  onClick: () => trackWhatsAppClick({ location: "hero", tipo: "home" }),
                  target: "_blank",
                  className:
                    "h-10 px-6 rounded-full bg-[#00FF88] text-black font-bold text-[13px] tracking-wide flex items-center gap-2 glow-green hover:brightness-110 transition",
                  children: [p(WhatsAppIcon, { className: "w-4 h-4" }), " WHATSAPP"],
                }),
              }),
              p("button", {
                onClick: () => t(!e),
                "aria-label": "Alternar menu de navegação",
                "aria-expanded": e,
                className:
                  "lg:hidden w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center",
                children: e ? p(Pr, { className: "w-5 h-5" }) : p(Cr, { className: "w-5 h-5" }),
              }),
            ],
          }),
          e &&
            S("div", {
              className:
                "lg:hidden border-t border-white/[0.06] bg-[#111] px-5 py-6 flex flex-col gap-5",
              children: [
                p("a", {
                  onClick: () => t(!1),
                  href: "#servicos",
                  className: "text-white/80",
                  children: "Serviços",
                }),
                p("a", {
                  onClick: () => t(!1),
                  href: "#como-funciona",
                  className: "text-white/80",
                  children: "Como funciona",
                }),
                p("a", {
                  onClick: () => t(!1),
                  href: "#depoimentos",
                  className: "text-white/80",
                  children: "Depoimentos",
                }),
                p("a", {
                  onClick: () => t(!1),
                  href: "#faq",
                  className: "text-white/80",
                  children: "FAQ",
                }),
                p("a", {
                  onClick: () => t(!1),
                  href: "/servicos/seo-local-para-ia",
                  className: "text-white/80",
                  children: "SEO para IA",
                }),
                p("a", {
                  onClick: () => t(!1),
                  href: "/blog",
                  className: "text-white/80",
                  children: "Blog",
                }),

                S("a", {
                  href: waHome("hero_secundario"),
                  onClick: () => trackWhatsAppClick({ location: "hero_secundario", tipo: "home" }),
                  className:
                    "mt-2 h-12 rounded-full bg-[#00FF88] text-black font-bold flex items-center justify-center gap-2",
                  children: [p(WhatsAppIcon, { className: "w-4 h-4" }), "FALAR NO WHATSAPP"],
                }),
              ],
            }),
        ],
      }),
      S("main", {
        children: [

      S("section", {
        className: "relative overflow-hidden",
        children: [
          p("div", { className: "absolute inset-0 grid-bg opacity-60" }),
          S("svg", {
            className: "absolute inset-0 w-full h-full pointer-events-none opacity-[0.18]",
            viewBox: "0 0 1200 600",
            children: [
              p("path", {
                className: "circuit-line",
                d: "M0 120 H200 V80 H400 V160 H1200",
                stroke: "#00D4FF",
                strokeWidth: "1",
                fill: "none",
              }),
              p("path", {
                className: "circuit-line",
                d: "M0 360 H300 V300 H600 V420 H900 V360 H1200",
                stroke: "#00D4FF",
                strokeWidth: "1",
                fill: "none",
              }),
              p("circle", { cx: "200", cy: "120", r: "3", fill: "#00D4FF" }),
              p("circle", { cx: "400", cy: "80", r: "3", fill: "#00D4FF" }),
              p("circle", { cx: "300", cy: "360", r: "3", fill: "#D4AF37" }),
            ],
          }),
          p("div", {
            className:
              "absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4AF37]/[0.07] blur-[120px] rounded-full",
          }),
          p("div", {
            className:
              "absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00D4FF]/[0.06] blur-[120px] rounded-full",
          }),
          S("div", {
            className:
              "relative max-w-[1280px] mx-auto px-5 md:px-8 pt-16 md:pt-28 pb-16 md:pb-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center",
            children: [
              S("div", {
                children: [
                  S("div", {
                    className:
                      "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-[11px] tracking-widest uppercase text-white/60 mb-6",
                    children: [
                      p("span", {
                        className: "w-2 h-2 rounded-full bg-[#00FF88] shadow-[0_0_8px_#00FF88]",
                      }),
                      " Gestão de Perfil • Especialistas em Posicionamento Local",
                    ],
                  }),
                  S("h1", {
                    className:
                      "serif text-[38px] md:text-[64px] leading-[0.95] tracking-tight font-semibold",
                    children: [
                      "MKT Digital Para Empresas Locais —",
                      p("br", {}),
                      p("span", {
                        className: "text-[#D4AF37] italic font-normal",
                        children: "Otimização de Google Maps e SEO Local para Empresas",
                      }),
                    ],
                  }),
                  S("p", {
                    className:
                      "mt-6 text-[16px] md:text-[18px] leading-relaxed text-white/70 max-w-[560px]",
                    children: [
                      "Posicionamos empresários e comerciantes em primeiro no Google com ",
                      p("span", {
                        className: "text-white font-medium",
                        children: "SEO, Google Meu Negócio e Google Ads.",
                      }),
                      " Excelência, ética e resultado. Sede Campinas - SP, atendimento em todo Brasil.",
                    ],
                  }),
                  S("div", {
                    className: "mt-8 flex flex-wrap gap-3",
                    children: [
                      S("a", {
                        href: waHome("servicos"),
                        onClick: () => trackWhatsAppClick({ location: "servicos", tipo: "home" }),
                        target: "_blank",
                        className:
                          "h-[52px] px-8 rounded-full bg-[#00FF88] text-black font-extrabold tracking-wide text-[14px] flex items-center gap-2 glow-green hover:brightness-110 transition",
                        children: ["FALAR NO WHATSAPP ", p(Bt, { className: "w-4 h-4" })],
                      }),
                      p("a", {
                        href: "#servicos",
                        className:
                          "h-[52px] px-8 rounded-full border border-[#D4AF37]/40 text-[#D4AF37] font-semibold text-[14px] flex items-center gap-2 hover:bg-[#D4AF37]/10 transition",
                        children: "VER SERVIÇOS",
                      }),
                    ],
                  }),
                  S("div", {
                    className: "mt-10 flex items-center gap-4 text-[12px] text-white/65",
                    children: [
                      p("div", {
                        className: "flex -space-x-2",
                        children: [1, 2, 3].map((o) =>
                          p(
                            "div",
                            {
                              className:
                                "w-8 h-8 rounded-full bg-[#1A1A1A] border-2 border-[#0A0A0A] flex items-center justify-center text-[10px] font-bold",
                              children: String.fromCharCode(64 + o),
                            },
                            o,
                          ),
                        ),
                      }),
                      S("span", {
                        children: [
                          "+300 empresas posicionadas • 4.9 ",
                          p(De, { className: "inline w-3 h-3 fill-[#FFD700] text-[#FFD700]" }),
                          " no Google",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              S("div", {
                className: "relative lg:ml-6",
                children: [
                  p("div", {
                    className:
                      "relative rounded-[24px] bg-[#111] border border-white/[0.08] p-2 shadow-[0_20px_80px_rgba(0,0,0,0.6)]",
                    children: S("div", {
                      className:
                        "rounded-[18px] bg-[#0F0F0F] border border-white/[0.06] overflow-hidden",
                      children: [
                        S("div", {
                          className:
                            "h-10 flex items-center gap-2 px-4 border-b border-white/[0.06] bg-[#0A0A0A]",
                          children: [
                            p("div", { className: "w-3 h-3 rounded-full bg-red-500/80" }),
                            p("div", { className: "w-3 h-3 rounded-full bg-yellow-500/80" }),
                            p("div", { className: "w-3 h-3 rounded-full bg-green-500/80" }),
                            p("div", {
                              className: "ml-4 text-[11px] text-white/65",
                              children: "Google • como aparecer em primeiro no Google Maps",
                            }),
                          ],
                        }),
                        S("div", {
                          className: "p-5",
                          children: [
                            S("div", {
                              className: "flex gap-3",
                              children: [
                                p("div", {
                                  className:
                                    "w-14 h-14 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#D4AF37] flex items-center justify-center",
                                  children: p(gn, { className: "w-7 h-7 text-black" }),
                                }),
                                S("div", {
                                  className: "flex-1",
                                  children: [
                                    S("div", {
                                      className: "flex items-center gap-2",
                                      children: [
                                        p("span", {
                                          className: "font-semibold text-[15px]",
                                          children: "Sua Empresa",
                                        }),
                                        p("span", {
                                          className:
                                            "px-2 py-0.5 rounded-full bg-[#00FF88]/20 text-[#00FF88] text-[10px] font-bold",
                                          children: "1º LUGAR",
                                        }),
                                      ],
                                    }),
                                    S("div", {
                                      className: "flex items-center gap-1 mt-1 text-[#FFD700]",
                                      children: [
                                        p(De, { className: "w-3.5 h-3.5 fill-[#FFD700]" }),
                                        p(De, { className: "w-3.5 h-3.5 fill-[#FFD700]" }),
                                        p(De, { className: "w-3.5 h-3.5 fill-[#FFD700]" }),
                                        p(De, { className: "w-3.5 h-3.5 fill-[#FFD700]" }),
                                        p(De, { className: "w-3.5 h-3.5 fill-[#FFD700]" }),
                                        p("span", {
                                          className: "text-white/60 text-[11px] ml-1",
                                          children: "(127 avaliações)",
                                        }),
                                      ],
                                    }),
                                    S("div", {
                                      className: "mt-2 flex gap-2",
                                      children: [
                                        p("span", {
                                          className:
                                            "px-2.5 py-1 rounded-full bg-white/[0.06] text-[11px] text-white/60",
                                          children: "Aberto agora",
                                        }),
                                        p("span", {
                                          className:
                                            "px-2.5 py-1 rounded-full bg-[#00FF88]/15 text-[11px] text-[#00FF88]",
                                          children: "Ligar",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            p("div", {
                              className: "mt-5 grid grid-cols-3 gap-2",
                              children: [
                                { k: "Ligações", v: "+184%", icon: Sn },
                                { k: "WhatsApp", v: "+267%", icon: Ve },
                                { k: "Visitas", v: "+412%", icon: gt },
                              ].map((o) =>
                                S(
                                  "div",
                                  {
                                    className:
                                      "rounded-xl bg-[#0A0A0A] border border-white/[0.06] p-3",
                                    children: [
                                      p(o.icon, { className: "w-4 h-4 text-[#00D4FF] mb-2" }),
                                      p("div", {
                                        className: "text-[18px] font-bold text-white",
                                        children: o.v,
                                      }),
                                      p("div", {
                                        className:
                                          "text-[10px] text-white/65 uppercase tracking-widest",
                                        children: o.k,
                                      }),
                                    ],
                                  },
                                  o.k,
                                ),
                              ),
                            }),
                            p("div", {
                              className:
                                "mt-4 h-[84px] rounded-xl bg-[#0A0A0A] border border-white/[0.06] p-3 flex items-end gap-1",
                              children: [40, 65, 35, 80, 55, 90, 70, 85].map((o, i) =>
                                p(
                                  "div",
                                  {
                                    className:
                                      "flex-1 rounded-full bg-gradient-to-t from-[#00FF88]/20 to-[#00FF88]",
                                    style: { height: `${o}%` },
                                  },
                                  i,
                                ),
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  S("div", {
                    className:
                      "absolute -right-2 md:-right-6 top-10 px-3 py-2 rounded-full bg-[#111] border border-white/10 text-[11px] flex items-center gap-2 shadow-xl",
                    style: { animation: "float 4s ease-in-out infinite" },
                    children: [
                      p("span", { className: "w-2 h-2 rounded-full bg-[#00FF88] animate-pulse" }),
                      " Lead novo via Maps",
                    ],
                  }),
                  S("div", {
                    className:
                      "absolute -left-3 md:-left-8 bottom-16 px-3 py-2 rounded-full bg-[#111] border border-white/10 text-[11px] flex items-center gap-2 shadow-xl",
                    style: { animation: "float 5s ease-in-out infinite" },
                    children: [
                      p(wt, { className: "w-3.5 h-3.5 text-[#D4AF37]" }),
                      " Cliente quer orçamento",
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      p("section", {
        className: "border-y border-white/[0.06] bg-[#111]/60 backdrop-blur",
        children: S("div", {
          className:
            "max-w-[1280px] mx-auto px-5 md:px-8 py-4 flex flex-wrap md:flex-nowrap items-center justify-between gap-4 text-[12px] md:text-[13px]",
          children: [
            S("div", {
              className: "flex items-center gap-2 text-white/70",
              children: [
                p(Nr, { className: "w-4 h-4 text-[#00FF88]" }),
                " Atendimento ",
                p("span", { className: "text-white font-semibold", children: "Todo Brasil" }),
                " • 100% online",
              ],
            }),
            p("div", { className: "hidden md:block w-px h-4 bg-white/10" }),
            S("div", {
              className: "flex items-center gap-2 text-white/70",
              children: [
                p(kn, { className: "w-4 h-4 text-[#00D4FF]" }),
                " Resultados em ",
                p("span", { className: "text-white font-semibold", children: "30-60 dias" }),
                " no Google Meu Negócio",
              ],
            }),
            p("div", { className: "hidden md:block w-px h-4 bg-white/10" }),
            S("div", {
              className: "flex items-center gap-2 text-white/70",
              children: [
                p(Sn, { className: "w-4 h-4 text-[#D4AF37]" }),
                " Foco em ",
                p("span", {
                  className: "text-white font-semibold",
                  children: "ligações e WhatsApp",
                }),
                ", não só cliques",
              ],
            }),
          ],
        }),
      }),
      S("section", {
        id: "servicos",
        className: "max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28",
        children: [
          S("div", {
            className: "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10",
            children: [
              S("div", {
                children: [
                  p("div", {
                    className: "text-[11px] tracking-[0.2em] uppercase text-[#D4AF37] mb-3",
                    children: "Serviços Premium",
                  }),
                  S("h2", {
                    className: "serif text-[32px] md:text-[48px] leading-[0.95]",
                    children: [
                      "Domine sua cidade no ",
                      p("span", { className: "text-white/65", children: "Google." }),
                    ],
                  }),
                ],
              }),
              p("p", {
                className: "max-w-[420px] text-[14px] leading-relaxed text-white/60",
                children:
                  "Método proprietário de posicionamento local. Estratégia + execução completa para gerar demanda real todos os dias.",
              }),
            ],
          }),
          p("div", {
            className: "grid md:grid-cols-2 gap-4 md:gap-5",
            children: l.map((o, i) =>
              S(
                "div",
                {
                  className:
                    "group relative rounded-[20px] bg-[#111] border border-white/[0.06] p-7 md:p-8 hover:border-[#D4AF37]/30 transition-all duration-300 hover:-translate-y-1",
                  children: [
                    p("div", {
                      className:
                        "absolute top-6 right-6 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10px] tracking-wide text-white/60",
                      children: o.tag,
                    }),
                    p("div", {
                      className:
                        "w-12 h-12 rounded-[12px] bg-[#0A0A0A] border border-white/[0.08] flex items-center justify-center mb-5 group-hover:border-[#D4AF37]/30 transition",
                      children: p(o.icon, { className: "w-6 h-6 text-[#D4AF37]" }),
                    }),
                    p("h3", {
                      className: "serif text-[20px] md:text-[22px] leading-tight mb-3 pr-12",
                      children: o.title,
                    }),
                    p("p", {
                      className: "text-[13.5px] leading-relaxed text-white/60",
                      children: o.desc,
                    }),
                    S("a", {
                      href: waHome("resultados"),
                      onClick: () => trackWhatsAppClick({ location: "resultados", tipo: "home" }),
                      target: "_blank",
                      className:
                        "mt-6 inline-flex items-center gap-2 text-[12px] font-semibold tracking-wide text-[#00FF88] hover:gap-3 transition-all",
                      children: ["QUERO ESSE SERVIÇO ", p(Bt, { className: "w-3.5 h-3.5" })],
                    }),
                  ],
                },
                i,
              ),
            ),
          }),
        ],
      }),
      p("section", {
        id: "como-funciona",
        className: "relative border-y border-white/[0.06] bg-[#0F0F0F]",
        children: S("div", {
          className: "max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28",
          children: [
            S("div", {
              className: "text-center max-w-[700px] mx-auto mb-14",
              children: [
                p("div", {
                  className: "text-[11px] tracking-[0.2em] uppercase text-[#00D4FF] mb-3",
                  children: "Como Funciona",
                }),
                S("h2", {
                  className: "serif text-[32px] md:text-[44px] leading-[0.95]",
                  children: [
                    "De invisível a ",
                    p("span", { className: "text-[#D4AF37] italic", children: "inevitável" }),
                    " no Maps",
                  ],
                }),
                p("p", {
                  className: "mt-4 text-[14px] text-white/60",
                  children: "3 etapas validadas em +300 empresas locais em todo Brasil.",
                }),
              ],
            }),
            p("div", {
              className: "grid md:grid-cols-3 gap-5",
              children: [
                {
                  step: "01",
                  title: "Diagnóstico",
                  desc: "Análise completa do seu perfil, concorrentes e oportunidades de palavras-chave. Raio-X técnico em 24h.",
                  icon: wn,
                },
                {
                  step: "02",
                  title: "Otimização",
                  desc: "Implementação completa: categorias, fotos, posts, avaliações, site e campanhas de Ads locais.",
                  icon: kn,
                },
                {
                  step: "03",
                  title: "Domínio Local",
                  desc: "Sua empresa no topo do mapa, gerando ligações, WhatsApp e orçamentos todos os dias.",
                  icon: gn,
                },
              ].map((o) =>
                S(
                  "div",
                  {
                    className:
                      "rounded-[20px] bg-[#111] border border-white/[0.06] p-7 relative overflow-hidden",
                    children: [
                      p("div", {
                        className:
                          "absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/[0.04] blur-[30px] rounded-full",
                      }),
                      S("div", {
                        className: "flex items-center justify-between mb-6",
                        children: [
                          p("div", {
                            className:
                              "w-11 h-11 rounded-full bg-[#0A0A0A] border border-white/10 flex items-center justify-center",
                            children: p(o.icon, { className: "w-5 h-5 text-white/80" }),
                          }),
                          p("span", {
                            className: "serif text-[32px] text-white/10 font-bold",
                            children: o.step,
                          }),
                        ],
                      }),
                      p("h3", { className: "serif text-[20px] mb-2", children: o.title }),
                      p("p", {
                        className: "text-[13.5px] leading-relaxed text-white/60",
                        children: o.desc,
                      }),
                    ],
                  },
                  o.step,
                ),
              ),
            }),
          ],
        }),
      }),
      S("section", {
        className:
          "max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-start",
        children: [
          S("div", {
            children: [
              p("div", {
                className: "text-[11px] tracking-[0.2em] uppercase text-[#00FF88] mb-3",
                children: "Diferenciais",
              }),
              S("h2", {
                className: "serif text-[30px] md:text-[40px] leading-[0.95] mb-8",
                children: [
                  "Seja a primeira opção quando seu cliente pesquisar ",
                  p("span", { className: "text-[#D4AF37] italic", children: "perto de mim" }),
                ],
              }),
              p("div", {
                className: "space-y-4",
                children: [
                  "Seja a Primeira Opção na Busca Local - Metodologia exclusiva de Gestão de Perfil validada em centenas de cidades",
                  "Transforme Cliques em Conversas - Foco absoluto em ligações, WhatsApp e orçamentos, não só impressões",
                  "Domínio Total da Sua Região - Consultoria estratégica + execução completa com menor custo por lead",
                  "Resultados em 30-60 dias no Google Meu Negócio e no Google Business Profile",
                  "Especialistas em Posicionamento Local - Atendimento humanizado, escuta ativa e ética total",
                ].map((o, i) =>
                  S(
                    "div",
                    {
                      className: "flex gap-3",
                      children: [
                        p(St, { className: "w-5 h-5 text-[#00FF88] mt-0.5 shrink-0" }),
                        p("p", {
                          className: "text-[14px] leading-relaxed text-white/75",
                          children: o,
                        }),
                      ],
                    },
                    i,
                  ),
                ),
              }),
              S("a", {
                href: waHome("planos"),
                onClick: () => trackWhatsAppClick({ location: "planos", tipo: "home" }),
                target: "_blank",
                className:
                  "mt-8 inline-flex h-[48px] px-7 rounded-full bg-[#00FF88] text-black font-bold text-[13px] items-center gap-2 glow-green",
                children: [p(WhatsAppIcon, { className: "w-4 h-4" }), " QUERO DOMINAR MINHA CIDADE"],
              }),
            ],
          }),
          S("div", {
            id: "depoimentos",
            className: "space-y-4",
            children: [
              p("div", {
                className: "text-[11px] tracking-[0.2em] uppercase text-white/65 mb-2",
                children: "Depoimentos Reais • Google Business Profile",
              }),
              [
                {
                  name: "Dra. Camila R. • Clínica Odontológica - Campinas",
                  text: "Saímos da página 3 para o 1º lugar no Maps em 42 dias. Hoje 70% dos pacientes vêm do Google. WhatsApp não para.",
                  stars: 5,
                },
                {
                  name: "Marcos L. • Advocacia Trabalhista - Curitiba",
                  text: "Custo por lead caiu de R$89 para R$18. Já fechei 3 contratos só essa semana vindo do Meu Negócio.",
                  stars: 5,
                },
                {
                  name: "Juliana S. • Pet Shop - São Paulo",
                  text: "Equipe super profissional. Postagens, fotos, respostas... tudo impecável. Faturamento dobrou em 3 meses.",
                  stars: 5,
                },
              ].map((o, i) =>
                S(
                  "div",
                  {
                    className: "rounded-[16px] bg-[#111] border border-white/[0.06] p-5",
                    children: [
                      p("div", {
                        className: "flex gap-1 mb-3",
                        children: Array.from({ length: o.stars }).map((a, f) =>
                          p(De, { className: "w-4 h-4 fill-[#FFD700] text-[#FFD700]" }, f),
                        ),
                      }),
                      S("p", {
                        className: "text-[14px] leading-relaxed text-white/80",
                        children: ["“", o.text, "”"],
                      }),
                      p("div", { className: "mt-3 text-[12px] text-white/65", children: o.name }),
                    ],
                  },
                  i,
                ),
              ),
              S("div", {
                className:
                  "rounded-[16px] bg-gradient-to-br from-[#D4AF37]/15 to-transparent border border-[#D4AF37]/20 p-5 flex items-center gap-3",
                children: [
                  p("div", {
                    className:
                      "w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-black font-bold",
                    children: "4.9",
                  }),
                  S("div", {
                    children: [
                      p("div", {
                        className: "text-[13px] font-semibold",
                        children: "Média de avaliações dos clientes atendidos",
                      }),
                      p("div", {
                        className: "text-[11px] text-white/65",
                        children: "Baseado em otimizações de Perfil Google Meu Negócio",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      p("section", {
        className: "border-y border-white/[0.06] bg-[#111]",
        children: S("div", {
          className:
            "max-w-[1280px] mx-auto px-5 md:px-8 py-10 flex flex-wrap gap-2 items-center justify-center",
          children: [
            p("span", {
              className: "text-[11px] tracking-widest uppercase text-white/65 mr-2",
              children: "Público Ideal:",
            }),
            [
              "Empresários",
              "Comerciantes",
              "Clínicas",
              "Médicos",
              "Advocacia",
              "Dentistas",
              "Veterinários",
              "Salões",
              "Restaurantes",
              "Profissionais liberais",
            ].map((o) =>
              p(
                "span",
                {
                  className:
                    "px-3 py-1.5 rounded-full bg-[#0A0A0A] border border-white/[0.06] text-[12px] text-white/60",
                  children: o,
                },
                o,
              ),
            ),
          ],
        }),
      }),
      p(zr.Suspense, {
        fallback: p("div", { style: { minHeight: "480px" }, "aria-hidden": "true" }),
        children: p(CasosLazy, { tipo: "home", pagina: "/" }),
      }),
      p(zr.Suspense, {
        fallback: p("div", { style: { minHeight: "520px" }, "aria-hidden": "true" }),
        children: p(FaqLazy, {}),
      }),
      S("section", {
        className: "relative overflow-hidden",
        children: [
          p("div", {
            className:
              "absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 via-[#0A0A0A] to-[#00FF88]/10",
          }),
          p("div", { className: "absolute inset-0 grid-bg opacity-30" }),
          S("div", {
            className: "relative max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-28 text-center",
            children: [
              S("div", {
                className:
                  "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00FF88]/15 border border-[#00FF88]/20 text-[11px] tracking-widest uppercase text-[#00FF88] mb-6",
                children: [
                  p("span", { className: "w-2 h-2 rounded-full bg-[#00FF88] animate-pulse" }),
                  " Vagas limitadas por cidade",
                ],
              }),
              S("h2", {
                className: "serif text-[32px] md:text-[56px] leading-[0.9] max-w-[800px] mx-auto",
                children: [
                  "Imagina seu WhatsApp cheio de clientes da ",
                  p("span", { className: "text-[#D4AF37] italic", children: "sua cidade?" }),
                ],
              }),
              p("p", {
                className: "mt-5 text-[15px] md:text-[17px] text-white/60 max-w-[560px] mx-auto",
                children:
                  "Análise gratuita do seu perfil no Google em 24h. Sem compromisso. Descubra por que você não aparece em primeiro e como corrigir agora.",
              }),
              p("div", {
                className: "mt-8 flex flex-col sm:flex-row gap-3 justify-center",
                children: S("a", {
                  href: waHome("faq_home"),
                  onClick: () => trackWhatsAppClick({ location: "faq_home", tipo: "home" }),
                  target: "_blank",
                  className:
                    "h-[60px] px-10 rounded-full bg-[#00FF88] text-black font-extrabold text-[15px] tracking-wide inline-flex items-center justify-center gap-3 glow-green hover:brightness-110 transition",
                  children: [p(WhatsAppIcon, { className: "w-5 h-5" }), " QUERO ATIVAR MEUS CLIENTES AGORA"],
                }),
              }),
              p("div", {
                className: "mt-6 text-[12px] text-white/65",
                children:
                  "Sede Campinas - SP • Atendimento 100% online • Todo Brasil • Resposta em até 2h úteis",
              }),
            ],
          }),
        ],
      }),
            p(NationalLinks, {}),
          ],
        }),
      p(MapaSection, { pagina: "/" }),

      S("footer", {
        className: "border-t border-white/[0.06] bg-[#080808]",
        children: [
          S("div", {
            className:
              "max-w-[1280px] mx-auto px-5 md:px-8 py-12 grid md:grid-cols-[1.5fr_1fr_1fr] gap-10",
            children: [
              S("div", {
                children: [
                  S("div", {
                    className: "flex items-center gap-3",
                    children: [
                      p("div", {
                        className:
                          "w-9 h-9 rounded-[10px] bg-gradient-to-br from-[#FFD700] to-[#D4AF37] flex items-center justify-center",
                        children: p(En, { className: "w-5 h-5 text-black" }),
                      }),
                      S("div", {
                        className: "leading-none",
                        children: [
                          p("div", {
                            className: "font-bold text-[14px]",
                            children: "MKT Digital Para Empresa Local",
                          }),
                          p("div", {
                            className: "text-[10px] text-white/65 tracking-widest uppercase",
                            children: "Gestão de Perfil • SP",
                          }),
                        ],
                      }),
                    ],
                  }),
                  p("p", {
                    className: "mt-4 text-[13px] leading-relaxed text-white/65 max-w-[380px]",
                    children:
                      "Referência em posicionamento no Google para empresas locais. SEO Local, Google Meu Negócio, Google Ads e sites de alta conversão com ética, excelência e resultado.",
                  }),
                ],
              }),
              S("div", {
                children: [
                  p("div", {
                    className: "text-[11px] tracking-widest uppercase text-white/65 mb-4",
                    children: "Contato",
                  }),
                  S("div", {
                    className: "space-y-2 text-[13px] text-white/60",
                    children: [
                      p("div", { children: "Campinas - SP, atendimento todo Brasil" }),
                      S("a", {
                        href: waHome("cobertura"),
                        onClick: () => trackWhatsAppClick({ location: "cobertura", tipo: "home" }),
                        target: "_blank",
                        className: "flex items-center gap-2 text-[#00FF88] hover:underline",
                        children: [p(WhatsAppIcon, { className: "w-4 h-4" }), " WhatsApp: +55 11 98648-0870"],
                      }),
                      p("a", {
                        href: "https://marketing-digitalparaempresalocal.vercel.app/",
                        target: "_blank",
                        className: "text-white/60 hover:text-white",
                        children: "marketing-digitalparaempresalocal.vercel.app",
                      }),
                    ],
                  }),
                ],
              }),
              S("div", {
                children: [
                  p("div", {
                    className: "text-[11px] tracking-widest uppercase text-white/65 mb-4",
                    children: "Links",
                  }),
                  S("div", {
                    className: "space-y-2 text-[13px]",
                    children: [
                      p("a", {
                        href: "/blog",
                        className: "block text-white/60 hover:text-white",
                        children: "Blog",
                      }),
                      p("a", {
                        href: "#mapa",
                        onClick: () =>
                          trackInternalLinkClick({
                            label: "Ver no mapa",
                            destino: "#mapa",
                            secao: "footer",
                            tipo: "home",
                            pagina: "/",
                          }),
                        className: "block text-white/60 hover:text-white",
                        children: "Ver no mapa",
                      }),
                      p("a", {
                        href: "/sitemap.xml",
                        className: "block text-white/60 hover:text-white",
                        children: "Sitemap",
                      }),
                      p("a", {
                        href: "/robots.txt",
                        className: "block text-white/60 hover:text-white",
                        children: "Robots.txt",
                      }),
                      p("a", {
                        href: "/llms.txt",
                        className: "block text-white/60 hover:text-white",
                        children: "Llms.txt",
                      }),
                      p("a", {
                        href: "#servicos",
                        className: "block text-white/60 hover:text-white",
                        children: "Serviços",
                      }),
                      p("a", {
                        href: "/auth",
                        rel: "nofollow",
                        className: "block text-white/60 hover:text-white",
                        children: "Login do administrador",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          S("div", {
            className: "border-t border-white/[0.06] py-6 text-center text-[11px] text-white/65",
            children: [
              "© ",
              new Date().getFullYear(),
              " MKT Digital Para Empresa Local. Todos os direitos reservados. • Excelência, ética e resultado.",
            ],
          }),
        ],
      }),
      p("aside", {
        "aria-label": "Contato rápido pelo WhatsApp",
        children: p("a", {
          href: waHome("botao_flutuante"),
          onClick: () => trackWhatsAppClick({ location: "botao_flutuante", tipo: "home" }),
          target: "_blank",
          rel: "noopener noreferrer",
          "aria-label": "Falar no WhatsApp",
          className:
            "fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#00FF88] text-black flex items-center justify-center glow-green hover:scale-110 transition shadow-[0_0_30px_rgba(0,255,136,0.5)] animate-pulse-soft",
          children: p(WhatsAppIcon, { className: "w-7 h-7" }),
        }),
      }),
    ],
  });
}
