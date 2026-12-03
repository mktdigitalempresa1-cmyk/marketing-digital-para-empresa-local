import { useEffect } from "react";

/**
 * Registra uma visita da página no painel interno de rastreamento
 * (`/painel-trafego`). O módulo do banco é carregado dinamicamente, fora do
 * caminho crítico, para não afetar o desempenho do carregamento inicial.
 */
export function TrafegoTracker({
  grupo,
  cidade,
  nicho,
}: {
  grupo?: string;
  cidade?: string;
  nicho?: string;
}) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const path = window.location.pathname;
    const chave = `pv:${path}`;
    try {
      if (sessionStorage.getItem(chave)) return;
      sessionStorage.setItem(chave, "1");
    } catch {
      /* modo privado: segue registrando */
    }

    let cancelado = false;
    const registrar = () => {
      if (cancelado) return;
      void import("@/lib/trafego").then((m) =>
        m.registrarEvento({
          tipo: "pageview",
          path,
          grupo,
          city_slug: cidade ?? "",
          nicho: nicho ?? "",
        }),
      );
    };

    const idle = (
      window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }
    ).requestIdleCallback;
    if (idle) idle(registrar, { timeout: 4000 });
    else window.setTimeout(registrar, 2000);

    return () => {
      cancelado = true;
    };
  }, [grupo, cidade, nicho]);

  return null;
}

export default TrafegoTracker;
