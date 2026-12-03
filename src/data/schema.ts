import { BASE_URL, BRAND, CONTACT_EMAIL, WA_PHONE } from "./site";

export const TELEFONE = "+55 11 98648-0870";
export const LOCAL_BUSINESS_ID = `${BASE_URL}/#localbusiness`;
export const WEBSITE_ID = `${BASE_URL}/#website`;

/** Endereço da sede (Google Business Profile). */
export const ENDERECO_COMPLETO =
  "Rua Jornalista Ernesto Napoli, 1120 - Bloco 1, Apto 13 - Jardim Paulicéia, Campinas - SP, 13060-072";

/** Link curto compartilhável do perfil no Google Maps. */
export const MAPS_SHORT_URL = "https://maps.app.goo.gl/66pDh3MAgaVmAX9n8";

/** URL de local no Google Maps (usada no botão "Abrir no Google Maps"). */
export const MAPS_PLACE_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BRAND}, ${ENDERECO_COMPLETO}`,
)}`;

/** URL de iframe incorporável (não requer chave de API; sem redirecionamento). */
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  `${BRAND}, ${ENDERECO_COMPLETO}`,
)}&z=16&hl=pt-BR&output=embed`;

/** Perfis oficiais da empresa (usado em sameAs em todo o site). */
export const SAME_AS = [
  MAPS_SHORT_URL,
  MAPS_PLACE_URL,
  `https://wa.me/${WA_PHONE}`,
];

const ENDERECO = {
  "@type": "PostalAddress",
  streetAddress: "Rua Jornalista Ernesto Napoli, 1120 - Bloco 1, Apto 13 - Jardim Paulicéia",
  addressLocality: "Campinas",
  addressRegion: "SP",
  postalCode: "13060-072",
  addressCountry: "BR",
} as const;


const SERVICOS = [
  "Gestão de Perfil no Google Meu Negócio",
  "SEO Local",
  "Google Ads Local",
  "Criação de sites de alta conversão",
];

/**
 * Marcação LocalBusiness/ProfessionalService principal da empresa.
 * Usada com @id único para que todas as páginas referenciem a mesma entidade.
 */
export function localBusinessSchema() {
  return {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": LOCAL_BUSINESS_ID,
    name: BRAND,
    alternateName: "MKT Digital Empresa Local",
    url: `${BASE_URL}/`,
    description:
      "Especialistas em posicionamento local: gestão de Google Meu Negócio, SEO Local e Google Ads para empresas locais em todo o Brasil.",
    telephone: TELEFONE,
    address: ENDERECO,
    hasMap: MAPS_SHORT_URL,
    areaServed: { "@type": "Country", name: "Brasil" },

    availableLanguage: ["pt-BR"],
    knowsAbout: SERVICOS,
    sameAs: SAME_AS,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: TELEFONE,
        url: `https://wa.me/${WA_PHONE}`,
        availableLanguage: ["pt-BR"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços de marketing local",
      itemListElement: SERVICOS.map((nome) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: nome },
      })),
    },
  };
}

type Area =
  | { tipo: "City"; nome: string }
  | { tipo: "State"; nome: string }
  | { tipo: "Place"; nome: string }
  | { tipo: "Country"; nome: string };

/**
 * LocalBusiness de página local (estado, cidade, bairro) ou de nicho:
 * mesma entidade, com nome/URL/área de atendimento da página.
 */
export function localBusinessPageSchema(opts: {
  nome: string;
  description: string;
  url: string;
  area?: Area;
}) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${opts.url}#localbusiness`,
    parentOrganization: { "@id": LOCAL_BUSINESS_ID },
    name: opts.nome,
    description: opts.description,
    url: opts.url,
    telephone: TELEFONE,
    address: ENDERECO,
    availableLanguage: ["pt-BR"],
    knowsAbout: SERVICOS,
    sameAs: SAME_AS,
    ...(opts.area
      ? { areaServed: { "@type": opts.area.tipo, name: opts.area.nome } }
      : { areaServed: { "@type": "Country", name: "Brasil" } }),
  };
}

/** BreadcrumbList das páginas locais (Home + trilha da página). */
export function breadcrumbListSchema(items: { label: string; to?: string }[]) {
  const trilha = [{ label: "Home", to: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trilha.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.to ? { item: `${BASE_URL}${item.to}` } : {}),
    })),
  };
}

/** CollectionPage/ItemList das páginas de índice (estados, cidades, nichos, bairros, blog). */
export function collectionPageSchema(opts: {
  nome: string;
  description: string;
  url: string;
  quantidade?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${opts.url}#collection`,
    name: opts.nome,
    description: opts.description,
    url: opts.url,
    inLanguage: "pt-BR",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": LOCAL_BUSINESS_ID },
    publisher: { "@id": LOCAL_BUSINESS_ID },
    ...(opts.quantidade
      ? { mainEntity: { "@type": "ItemList", numberOfItems: opts.quantidade } }
      : {}),
  };
}

/** Identidade da marca (Organization + WebSite) para uso sitewide. */
export function brandGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        name: BRAND,
        alternateName: "MKT Digital Empresa Local",
        url: `${BASE_URL}/`,
        slogan: "Especialistas em posicionamento local",
        description:
          "Agência brasileira especializada em empresas locais: gestão de Google Meu Negócio, SEO local, recuperação de perfil suspenso, Google Ads local e SEO para buscas com IA. Sede em Campinas - SP e atendimento online em todo o Brasil.",
        areaServed: { "@type": "Country", name: "Brasil" },
        address: ENDERECO,
        telephone: TELEFONE,
        email: CONTACT_EMAIL,
        hasMap: MAPS_SHORT_URL,
        knowsAbout: [
          ...SERVICOS,
          "Recuperação de perfil suspenso no Google Meu Negócio",
          "SEO para respostas de IA (Gemini, ChatGPT, Perplexity, AI Overviews)",
          "Marketing digital para indústrias e empresas de grande porte",
        ],
        knowsLanguage: ["pt-BR"],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: TELEFONE,
            url: `https://wa.me/${WA_PHONE}`,
            areaServed: "BR",
            availableLanguage: ["pt-BR"],
          },
        ],
        sameAs: SAME_AS,
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: BRAND,
        url: `${BASE_URL}/`,
        inLanguage: "pt-BR",
        publisher: { "@id": `${BASE_URL}/#organization` },
      },
    ],
  };
}
