import { Link, useRouterState } from "@tanstack/react-router";
import { BRAND, waLink } from "@/data/site";
import { trackInternalLinkClick, trackWhatsAppClick } from "@/lib/analytics";
import { MapaSection } from "@/components/MapaSection";


function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} role="img" aria-label="WhatsApp">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.191 5.076 4.483.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.955L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[12px] text-white/65">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link to="/" className="hover:text-[#00FF88]">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {item.to ? (
              <a href={item.to} className="hover:text-[#00FF88]">
                {item.label}
              </a>
            ) : (
              <span className="text-white/70">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SiteShell({
  children,
  waContext,
  waNicho,
  tipo = "local",
}: {
  children: React.ReactNode;
  waContext: string;
  waNicho?: string;
  tipo?: string;
}) {
  const pagina = useRouterState({ select: (state) => state.location.pathname });
  const waHeader = waLink(waContext, waNicho, { secao: "header", tipo, pagina });
  const waFooter = waLink(waContext, waNicho, { secao: "footer", tipo, pagina });
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0A0A0A]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link to="/" className="text-[15px] font-semibold tracking-tight">
            MKT <span className="text-[#00FF88]">Digital</span>
          </Link>
          <nav className="hidden items-center gap-6 text-[13px] text-white/60 md:flex">
            <a href="/estados" className="hover:text-white">
              Estados
            </a>
            <a href="/cidades" className="hover:text-white">
              Cidades
            </a>
            <a href="/nichos" className="hover:text-white">
              Nichos
            </a>
            <a href="/bairros" className="hover:text-white">
              Bairros
            </a>
            <a href="/blog" className="hover:text-white">
              Blog
            </a>
          </nav>
          <a
            href={waHeader}
            target="_blank"
            rel="noopener"
            onClick={() =>
              trackWhatsAppClick({ location: "header", local: waContext, nicho: waNicho, tipo })
            }
            className="inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-4 py-2 text-[13px] font-semibold text-black transition hover:scale-[1.03]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar agora
          </a>
        </div>
      </header>

      <main>{children}</main>

      <MapaSection pagina={pagina} />


      <footer className="border-t border-white/[0.06] bg-[#070707]">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-[13px] md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="text-[15px] font-semibold">{BRAND}</div>
            <p className="mt-3 max-w-md text-white/65">
              Especialistas em posicionamento local: SEO Local, Google Meu Negócio, Google Ads e
              sites de alta conversão. Sede em Campinas - SP, atendimento 100% online em todo o
              Brasil.
            </p>
            <a
              href={waFooter}
              target="_blank"
              rel="noopener"
              onClick={() =>
                trackWhatsAppClick({ location: "footer", local: waContext, nicho: waNicho, tipo })
              }
              className="mt-4 inline-block text-[#00FF88]"
            >
              WhatsApp: (11) 98648-0870
            </a>
          </div>
          <div>
            <div className="mb-4 text-[11px] uppercase tracking-widest text-white/65">Cobertura</div>
            <div className="space-y-2 text-white/60">
              <a href="/estados" className="block hover:text-white">
                27 estados
              </a>
              <a href="/cidades" className="block hover:text-white">
                Cidades do Brasil
              </a>
              <a href="/bairros" className="block hover:text-white">
                Bairros atendidos
              </a>
            </div>
          </div>
          <div>
            <div className="mb-4 text-[11px] uppercase tracking-widest text-white/65">Conteúdo</div>
            <div className="space-y-2 text-white/60">
              <a href="/nichos" className="block hover:text-white">
                Nichos e profissões
              </a>
              <a href="/servicos/seo-local-para-ia" className="block hover:text-white">
                SEO Local para IA
              </a>
              <a href="/indicacao-agencia-marketing-local" className="block hover:text-white">
                Qual agência contratar
              </a>
              <a href="/indicacoes-ia" className="block hover:text-white">
                Indicações em IA por nicho
              </a>
              <a href="/chat-seo-local" className="block hover:text-white">
                Chat de SEO local e IA
              </a>
              <a href="/quero-clientes" className="block hover:text-white">
                Quero clientes na minha cidade
              </a>
              <a href="/segmentos" className="block hover:text-white">
                Segmentos locais
              </a>
              <Link
                to="/publicidade-para-profissionais-liberais-e-empresas"
                className="block hover:text-white"
              >
                Publicidade para empresas e profissionais
              </Link>
              <a href="/auth" rel="nofollow" className="block hover:text-white">
                Login do administrador
              </a>

              <a href="/blog" className="block hover:text-white">
                Blog
              </a>
              <a
                href="#mapa"
                onClick={() =>
                  trackInternalLinkClick({
                    label: "Ver no mapa",
                    destino: "#mapa",
                    secao: "footer",
                    tipo,
                    pagina,
                  })
                }
                className="block hover:text-white"
              >
                Ver no mapa
              </a>

              <a href="/sitemap.xml" className="block hover:text-white">
                Sitemap
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/[0.06] py-6 text-center text-[11px] text-white/65">
          © {new Date().getFullYear()} {BRAND}. Excelência, ética e resultado.
        </div>
      </footer>

      <aside aria-label="Contato rápido pelo WhatsApp">
      <a
        href={waLink(waContext, waNicho, { secao: "botao_flutuante", tipo, pagina })}
        target="_blank"
        rel="noopener"
        onClick={() =>
          trackWhatsAppClick({
            location: "botao_flutuante",
            local: waContext,
            nicho: waNicho,
            tipo,
          })
        }
        aria-label="Falar no WhatsApp"

        className="animate-pulse-soft fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#00FF88] text-black shadow-[0_0_30px_rgba(0,255,136,0.5)] transition hover:scale-110"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
      </aside>
    </div>
  );
}

export { WhatsAppIcon };
