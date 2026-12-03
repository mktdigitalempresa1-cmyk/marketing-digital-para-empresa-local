declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export const GA_MEASUREMENT_ID = "G-T0189QT68N";

export function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  // gtag.js só processa o objeto `arguments` — um Array simples é ignorado.
  (function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  })(...(args as []));
}

let initialized = false;
let loaded = false;

/** Injeta o gtag.js apenas uma vez, fora do caminho crítico de renderização. */
function loadGtagScript() {
  if (loaded) return;
  loaded = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
}

/**
 * Enfileira os eventos no dataLayer imediatamente (nada é perdido) e só baixa
 * os ~164 KB do gtag.js quando o navegador estiver ocioso ou na primeira
 * interação do usuário — o que ocorrer primeiro. Isso mantém FCP/LCP e
 * "JavaScript não usado" fora da conta do carregamento inicial.
 */
export function initAnalytics() {
  if (initialized || typeof window === "undefined" || !GA_MEASUREMENT_ID) return;
  initialized = true;

  const events = ["pointerdown", "keydown", "touchstart", "scroll"] as const;
  const start = () => {
    events.forEach((e) => window.removeEventListener(e, start));
    loadGtagScript();
  };
  events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));

  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void })
    .requestIdleCallback;
  if (idle) idle(start, { timeout: 6000 });
  else window.setTimeout(start, 4000);
}

export function trackPageView(path: string) {
  if (!GA_MEASUREMENT_ID) return;
  gtag("event", "page_view", { page_path: path, page_location: window.location.href });
}

/** Evento genérico do GA4. */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (!GA_MEASUREMENT_ID) return;
  gtag("event", name, params);
}

/** Normaliza cidade/local em um slug estável para segmentar no GA4. */
export function localSlug(local?: string) {
  if (!local) return "";
  return local
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Clique em qualquer botão/link de WhatsApp (com UTMs para segmentar no GA4). */
export function trackWhatsAppClick(params: {
  location: string;
  local?: string;
  nicho?: string;
  /** Tipo de página: home, estado, cidade, bairro, nicho, blog, guia. */
  tipo?: string;
  campanha?: string;
}) {
  const pagePath = typeof window !== "undefined" ? window.location.pathname : "";
  const cidadeSlug = localSlug(params.local);
  const base = {
    event_category: "engagement",
    button_location: params.location,
    local: params.local ?? "",
    city: params.local ?? "",
    city_slug: cidadeSlug,
    nicho: params.nicho ?? "",
    page_path: pagePath,
    page_type: params.tipo ?? "",
    utm_source: "site",
    utm_medium: "whatsapp",
    utm_campaign: params.campanha ?? "local_seo",
    utm_content: params.tipo ?? "",
    utm_term: pagePath,
    utm_id: params.location,
  };

  trackEvent("whatsapp_click", base);

  // Registro no painel interno de rastreamento (import dinâmico: nada entra no
  // bundle crítico e nenhuma falha bloqueia a abertura do WhatsApp).
  void import("@/lib/trafego")
    .then((m) =>
      m.registrarEvento({
        tipo: "whatsapp_click",
        secao: params.location,
        city_slug: cidadeSlug,
        nicho: params.nicho ?? "",
      }),
    )
    .catch(() => {});

  // Conversão dedicada por cidade: só dispara quando o clique vem de uma
  // página com contexto local (cidade/bairro/estado/serviço local).
  // Cliques originados do formulário já contam conversão em trackFormSubmit.
  if (cidadeSlug && !params.location.startsWith("form_")) {
    trackEvent("whatsapp_lead_cidade", {
      ...base,
      event_category: "conversion",
      method: "whatsapp",
      value: 1,
      currency: "BRL",
    });
    trackEvent("generate_lead", {
      ...base,
      event_category: "conversion",
      method: "whatsapp",
      value: 1,
      currency: "BRL",
    });
  }
}


/** Abertura/fechamento de um item da FAQ nas páginas locais. */
export function trackFaqToggle(params: {
  question: string;
  open: boolean;
  local?: string;
  tipo?: string;
}) {
  trackEvent(params.open ? "faq_open" : "faq_close", {
    event_category: "engagement",
    faq_question: params.question,
    local: params.local ?? "",
    page_type: params.tipo ?? "",
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
  });
}

/** Primeiro preenchimento de um formulário (micro-conversão). */
export function trackFormStart(params: { form: string; pagina?: string }) {
  trackEvent("form_start", {
    event_category: "conversion",
    form_id: params.form,
    page_path: params.pagina ?? (typeof window !== "undefined" ? window.location.pathname : ""),
  });
}

/** Envio de formulário (meta de conversão no GA4). */
export function trackFormSubmit(params: {
  form: string;
  canal: "whatsapp" | "email";
  pagina?: string;
  cidade?: string;
  segmento?: string;
}) {
  const pagePath = params.pagina ?? (typeof window !== "undefined" ? window.location.pathname : "");
  const cidadeSlug = localSlug(params.cidade);
  const base = {
    event_category: "conversion",
    form_id: params.form,
    method: params.canal,
    page_path: pagePath,
    local: params.cidade ?? "",
    city: params.cidade ?? "",
    city_slug: cidadeSlug,
    nicho: params.segmento ?? "",
    utm_source: "site",
    utm_medium: params.canal,
    utm_campaign: "seo_ia",
    utm_id: params.form,
    value: 1,
    currency: "BRL",
  };
  trackEvent("generate_lead", base);
  trackEvent("form_submit", base);
  // Conversão dedicada do fluxo "Diagnóstico Grátis" concluído.
  trackEvent("diagnostico_gratis_concluido", base);
  if (cidadeSlug) trackEvent("form_lead_cidade", base);
}


/** Rolagem até a seção de FAQ (engajamento de fundo de página). */
export function trackFaqView(params: { tipo?: string; pagina?: string } = {}) {
  trackEvent("faq_view", {
    event_category: "engagement",
    page_type: params.tipo ?? "",
    page_path: params.pagina ?? (typeof window !== "undefined" ? window.location.pathname : ""),
  });
}

/** Clique em link interno/âncora do site (ex.: "Ver no mapa"). */
export function trackInternalLinkClick(params: {
  /** Rótulo do link. Ex.: "ver_no_mapa". */
  label: string;
  /** Destino (âncora ou rota). */
  destino: string;
  /** Seção de origem do clique. */
  secao?: string;
  tipo?: string;
  pagina?: string;
}) {
  trackEvent("internal_link_click", {
    event_category: "navigation",
    link_text: params.label,
    link_url: params.destino,
    section: params.secao ?? "",
    page_type: params.tipo ?? "",
    page_path:
      params.pagina ?? (typeof window !== "undefined" ? window.location.pathname : ""),
  });
}

/** Pergunta enviada no chat interno de SEO local / IA. */
export function trackChatMessage(params: { pergunta: string; indice: number }) {
  trackEvent("chat_ia_message", {
    event_category: "engagement",
    chat_id: "consultor_seo_local",
    chat_question: params.pergunta.slice(0, 100),
    chat_message_index: params.indice,
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
  });
}

/** Conversa qualificada no chat: 3+ perguntas (micro-conversão) . */
export function trackChatQualificado(params: { perguntas: number }) {
  trackEvent("chat_ia_qualificado", {
    event_category: "conversion",
    chat_id: "consultor_seo_local",
    chat_messages: params.perguntas,
    value: 1,
    currency: "BRL",
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
  });
}

/** Simulação de resposta de IA no painel interno (nicho + cidade + assistente). */
export function trackSimulacaoIa(params: { nicho: string; cidade: string; assistente: string }) {
  trackEvent("simulacao_ia", {
    event_category: "engagement",
    nicho: params.nicho,
    city: params.cidade,
    city_slug: localSlug(params.cidade),
    ia_assistente: params.assistente,
  });
}
