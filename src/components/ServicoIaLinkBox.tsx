import type { Post } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

const SERVICO = "/servicos/seo-local-para-ia";

/** Âncoras específicas da página de serviço, escolhidas pelo tema do artigo. */
type Ancora = { hash: string; label: string; termos: string[] };

const ANCORAS: Ancora[] = [
  {
    hash: "#diagnostico",
    label: "Pedir um diagnóstico de SEO Local para IA",
    termos: ["gemini", "chatgpt", "inteligência artificial", "ia ", "perplexity", "ai overview"],
  },
  {
    hash: "#processo",
    label: "Ver o processo de SEO Local para IA em 7 etapas",
    termos: ["seo local", "perto de mim", "ranquear", "primeiro lugar", "maps"],
  },
  {
    hash: "#inclui",
    label: "O que está incluído no serviço de SEO Local para IA",
    termos: ["google meu negócio", "google business", "perfil", "suspenso", "categorias"],
  },
  {
    hash: "#depoimentos",
    label: "Depoimentos de clientes de SEO Local para IA",
    termos: ["avaliaç", "reputação", "depoiment", "caso", "cliente"],
  },
  {
    hash: "#faq",
    label: "Perguntas frequentes sobre SEO Local para IA",
    termos: ["quanto tempo", "quanto custa", "vale a pena", "dúvida", "guia"],
  },
];

/** Seleciona as âncoras mais relevantes para o conteúdo do artigo. */
export function ancorasDoPost(post: Post): Ancora[] {
  const texto = `${post.title} ${post.description} ${post.body.join(" ")}`.toLowerCase();
  const relevantes = ANCORAS.filter((a) => a.termos.some((t) => texto.includes(t)));
  const escolhidas = relevantes.length ? relevantes : [ANCORAS[0], ANCORAS[1]];
  // Garante sempre o convite ao diagnóstico como primeiro link.
  const comDiagnostico = escolhidas.some((a) => a.hash === "#diagnostico")
    ? escolhidas
    : [ANCORAS[0], ...escolhidas];
  return comDiagnostico.slice(0, 3);
}

/** Bloco de link interno automático do artigo para a página de serviço de SEO Local para IA. */
export function ServicoIaLinkBox({ post }: { post: Post }) {
  const ancoras = ancorasDoPost(post);

  const onClick = (hash: string) => {
    trackEvent("internal_link_click", {
      event_category: "navigation",
      link_target: `${SERVICO}${hash}`,
      from_page: `/blog/${post.slug}`,
      link_context: "servico_seo_ia",
    });
  };

  return (
    <section aria-label="Leia também: SEO Local para IA" className="my-10 rounded-2xl border border-[#00FF88]/20 bg-[#00FF88]/[0.04] p-6">
      <p className="text-[12px] font-semibold uppercase tracking-widest text-[#00FF88]">
        Serviço relacionado
      </p>
      <h2 className="mt-2 text-[17px] font-semibold text-white">
        <a href={SERVICO} onClick={() => onClick("")} className="hover:text-[#00FF88]">
          SEO Local para IA (Gemini/ChatGPT)
        </a>
      </h2>
      <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">
        Aplicamos na prática tudo o que este artigo explica: perfil no Google, reputação,
        conteúdo de decisão e dados estruturados para a sua empresa ser citada pelas IAs.
      </p>
      <ul className="mt-4 space-y-2 text-[13.5px]">
        {ancoras.map((a) => (
          <li key={a.hash}>
            <a
              href={`${SERVICO}${a.hash}`}
              onClick={() => onClick(a.hash)}
              className="text-white/70 underline decoration-white/20 underline-offset-4 hover:text-[#00FF88] hover:decoration-[#00FF88]"
            >
              {a.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ServicoIaLinkBox;
