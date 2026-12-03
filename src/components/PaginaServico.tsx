import { useRouterState } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import CapturaLeadForm from "@/components/CapturaLeadForm";
import { MAPS_SHORT_URL, breadcrumbListSchema } from "@/data/schema";
import { BRAND, waMsgLink } from "@/data/site";
import { trackFaqToggle, trackWhatsAppClick } from "@/lib/analytics";

export type Bloco = {
  titulo: string;
  texto?: string;
  itens?: string[];
  numerado?: boolean;
};

export type CasoNicho = { titulo: string; texto: string };

export type PaginaServicoProps = {
  eyebrow: string;
  h1: string;
  intro: string;
  /** Frase curta de impacto exibida no topo do hero. */
  destaque: string;
  /** Verde = padrão da marca; vermelho = urgência (perfil suspenso). */
  tom?: "verde" | "vermelho";
  local: string;
  nicho?: string;
  tipo: string;
  breadcrumbs: { label: string; to?: string }[];
  blocos: Bloco[];
  casos?: CasoNicho[];
  faq: { q: string; a: string }[];
  ctaLabel: string;
  ctaMensagem: string;
  formTitulo: string;
};

export function PaginaServico({
  eyebrow,
  h1,
  intro,
  destaque,
  tom = "verde",
  local,
  nicho,
  tipo,
  breadcrumbs,
  blocos,
  casos,
  faq,
  ctaLabel,
  ctaMensagem,
  formTitulo,
}: PaginaServicoProps) {
  const pagina = useRouterState({ select: (state) => state.location.pathname });
  const cor = tom === "vermelho" ? "#FF4D4D" : "#00FF88";
  const textoBotao = tom === "vermelho" ? "text-white" : "text-black";
  const waHero = waMsgLink(ctaMensagem, {
    secao: "hero_servico",
    ancora: "#topo",
    tipo,
    pagina,
    local,
    nicho,
  });
  const waFinal = waMsgLink(ctaMensagem, {
    secao: "cta_final",
    ancora: "#cta-final",
    tipo,
    pagina,
    local,
    nicho,
  });
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <SiteShell waContext={local} waNicho={nicho} tipo={tipo}>
      <section id="topo" className="mx-auto max-w-6xl px-5 pb-10 pt-10">
        <Breadcrumbs items={breadcrumbs} />
        <div
          className="mt-6 rounded-3xl border p-6 md:p-9"
          style={{ borderColor: `${cor}33`, backgroundColor: `${cor}0A` }}
        >
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: cor }}
          >
            {eyebrow}
          </p>
          <h1
            className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {h1}
          </h1>
          <p className="mt-4 text-[15px] font-semibold" style={{ color: cor }}>
            {destaque}
          </p>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-white/65">{intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={waHero}
              target="_blank"
              rel="noopener"
              onClick={() => trackWhatsAppClick({ location: "hero_servico", local, nicho, tipo })}
              className={`rounded-full px-6 py-3 text-[14px] font-semibold transition hover:scale-[1.03] ${textoBotao}`}
              style={{ backgroundColor: cor }}
            >
              {ctaLabel}
            </a>
            <a
              href={MAPS_SHORT_URL}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-white/15 px-6 py-3 text-[14px] font-medium text-white/80 transition hover:border-white/40"
            >
              Ver nosso perfil no Google
            </a>
          </div>
        </div>
      </section>

      {blocos.map((bloco) => (
        <section key={bloco.titulo} className="mx-auto max-w-6xl px-5 py-8">
          <h2 className="text-xl font-semibold md:text-2xl">{bloco.titulo}</h2>
          {bloco.texto && (
            <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-white/65">
              {bloco.texto}
            </p>
          )}
          {bloco.itens && bloco.itens.length > 0 && (
            <ol className="mt-5 grid gap-3 md:grid-cols-2">
              {bloco.itens.map((item, i) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 text-[13.5px] leading-relaxed text-white/70"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold"
                    style={{ backgroundColor: `${cor}26`, color: cor }}
                  >
                    {bloco.numerado ? i + 1 : "✓"}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}

      {casos && casos.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-8">
          <h2 className="text-xl font-semibold md:text-2xl">Casos por nicho</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {casos.map((c) => (
              <article
                key={c.titulo}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
              >
                <h3 className="text-[14.5px] font-semibold" style={{ color: cor }}>
                  {c.titulo}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/65">{c.texto}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="mx-auto max-w-6xl px-5">
        <CapturaLeadForm
          key={pagina}
          pagina={pagina}
          origem={`formulario_${tipo}`}
          cidadeInicial={local}
          nichoInicial={nicho ?? ""}
          titulo={formTitulo}
        />
      </div>

      <section className="mx-auto max-w-6xl px-5 py-8">
        <h2 className="text-xl font-semibold md:text-2xl">Perguntas frequentes</h2>
        <div className="mt-5 space-y-3">
          {faq.map((item) => (
            <details
              key={item.q}
              onToggle={(event) =>
                trackFaqToggle({
                  question: item.q,
                  open: (event.currentTarget as HTMLDetailsElement).open,
                  local,
                  tipo,
                })
              }
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
            >
              <summary className="cursor-pointer text-[14px] font-medium text-white/85">
                {item.q}
              </summary>
              <p className="mt-2 text-[13px] leading-relaxed text-white/65">{item.a}</p>
            </details>
          ))}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbListSchema(breadcrumbs)) }}
        />
      </section>

      <section id="cta-final" className="mx-auto max-w-6xl px-5 pb-16 pt-8">
        <div
          className="rounded-3xl border p-8 text-center"
          style={{ borderColor: `${cor}33`, backgroundColor: `${cor}0A` }}
        >
          <h2 className="text-2xl font-semibold">{ctaLabel}</h2>
          <p className="mx-auto mt-3 max-w-xl text-[14px] text-white/60">
            Análise gratuita em 5 minutos pelo WhatsApp com a equipe da {BRAND} — sem compromisso e
            sem fidelidade contratual.
          </p>
          <a
            href={waFinal}
            target="_blank"
            rel="noopener"
            onClick={() => trackWhatsAppClick({ location: "cta_final", local, nicho, tipo })}
            className={`mt-6 inline-block rounded-full px-7 py-3 text-[14px] font-semibold transition hover:scale-[1.03] ${textoBotao}`}
            style={{ backgroundColor: cor }}
          >
            {ctaLabel}
          </a>
        </div>
      </section>
    </SiteShell>
  );
}

export default PaginaServico;
