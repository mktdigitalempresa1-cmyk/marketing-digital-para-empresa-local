import { useEffect, useRef } from "react";
import { trackFaqView } from "@/lib/analytics";

/**
 * Dispara o evento GA4 `faq_view` quando o usuário rola até a seção de FAQ.
 * Envolve a seção de perguntas frequentes e mede engajamento de fundo de página.
 */
export function FaqViewTracker({
  tipo,
  pagina,
  children,
}: {
  tipo: string;
  pagina?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const disparado = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !disparado.current) {
            disparado.current = true;
            trackFaqView({ tipo, pagina });
            observer.disconnect();
          }
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [tipo, pagina]);

  return <div ref={ref}>{children}</div>;
}

export default FaqViewTracker;
