import { useState } from "react";
import { BRAND } from "@/data/site";
import {
  ENDERECO_COMPLETO,
  MAPS_EMBED_URL,
  MAPS_PLACE_URL,
  TELEFONE,
} from "@/data/schema";
import { trackEvent } from "@/lib/analytics";

/** Altura fixa do bloco do mapa (placeholder e iframe) para evitar CLS. */
const MAP_HEIGHT = 320;

/**
 * O iframe do Google Maps só é criado após clique do usuário.
 * Assim o recurso (bloqueado pelo robots.txt do Google) nunca é solicitado
 * durante o rastreamento, eliminando os avisos de "recursos da página" no
 * Search Console — e mantendo o mesmo espaço reservado (sem layout shift).
 */
function MapaLazy({ pagina }: { pagina?: string }) {
  const [visivel, setVisivel] = useState(false);

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02]"
      style={{ height: MAP_HEIGHT }}
    >
      {visivel ? (
        <iframe
          title={`Mapa da localização de ${BRAND} em Campinas - SP`}
          src={MAPS_EMBED_URL}
          width="100%"
          height={MAP_HEIGHT}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ border: 0, display: "block" }}
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setVisivel(true);
            trackEvent("map_load_click", { page_path: pagina ?? "" });
          }}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:32px_32px]"
        >
          <span className="rounded-full bg-[#00FF88] px-5 py-2.5 text-[13.5px] font-semibold text-black">
            Carregar mapa interativo
          </span>
          <span className="max-w-[18rem] px-4 text-center text-[12px] text-white/65">
            {ENDERECO_COMPLETO}
          </span>
        </button>
      )}
    </div>
  );
}


/** Mapa da sede com CTA "Abrir no Google Maps" — presente em todas as páginas. */
export function MapaSection({ pagina }: { pagina?: string }) {
  return (
    <section
      id="mapa"
      aria-labelledby="mapa-title"
      className="mx-auto max-w-6xl px-5 py-10"
    >
      <h2 id="mapa-title" className="text-xl font-semibold md:text-2xl">
        Onde estamos: {BRAND} no Google Maps
      </h2>
      <p className="mt-3 max-w-3xl text-[14px] text-white/65">
        Sede em Campinas - SP, com atendimento 100% online para empresas de todo o Brasil.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <MapaLazy pagina={pagina} />

        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
          <h3 className="text-[14.5px] font-semibold text-[#00FF88]">Endereço</h3>
          <address className="mt-2 not-italic text-[13px] leading-relaxed text-white/60">
            {ENDERECO_COMPLETO}
          </address>
          <p className="mt-3 text-[13px] text-white/60">
            Telefone / WhatsApp:{" "}
            <a
              href={`tel:${TELEFONE.replace(/\D/g, "")}`}
              className="text-[#00FF88] underline underline-offset-2"
            >
              {TELEFONE}
            </a>
          </p>
          <a
            href={MAPS_PLACE_URL}
            target="_blank"
            rel="noopener"
            onClick={() => trackEvent("map_open_click", { page_path: pagina ?? "" })}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-5 py-2.5 text-[13.5px] font-semibold text-black transition hover:scale-[1.03]"
          >
            Abrir no Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
