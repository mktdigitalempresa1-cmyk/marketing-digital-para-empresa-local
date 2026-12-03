import { BRAND, waMsgLink } from "@/data/site";
import { trackWhatsAppClick } from "@/lib/analytics";

export type CasoItem = {
  segmento: string;
  cenario: string;
  acoes: string[];
  entrega: string;
};

/**
 * Casos de trabalho descritos por escopo executado — sem métricas, notas ou
 * depoimentos que não possam ser comprovados pelo cliente.
 */
export const CASOS: CasoItem[] = [
  {
    segmento: "Perfil suspenso (chaveiro, desentupidora, guincho)",
    cenario:
      "Perfil do Google Meu Negócio suspenso após denúncia de concorrente e nome inflado com palavra-chave.",
    acoes: [
      "Auditoria do histórico de edições para achar a causa real",
      "Correção de nome, categoria, endereço e horário conforme as diretrizes",
      "Dossiê documental (CNPJ, comprovante de endereço, fotos da fachada)",
      "Reinstatement Request e acompanhamento até a decisão",
    ],
    entrega: "Perfil reativado e reconstrução do posicionamento no Google Maps.",
  },
  {
    segmento: "Clínica e consultório",
    cenario:
      "Perfil completo, mas sem aparecer nas buscas por especialidade na própria região.",
    acoes: [
      "Categoria principal e secundárias alinhadas às especialidades vendidas",
      "Serviços cadastrados com os termos que o paciente pesquisa",
      "Rotina de postagens semanais e perguntas e respostas populadas",
      "Fluxo de avaliações com QR code na recepção",
    ],
    entrega: "Perfil disputando as buscas de especialidade no bairro e na cidade.",
  },
  {
    segmento: "Prestador de serviço com área de atendimento",
    cenario:
      "Empresa sem endereço comercial fixo, atendendo várias cidades e sem visibilidade no mapa.",
    acoes: [
      "Configuração correta de área de atendimento (sem endereço exposto)",
      "Páginas locais por cidade e bairro com conteúdo próprio",
      "Link de WhatsApp com UTM para medir o que vem do perfil",
      "Relatório mensal de posições, ligações e rotas",
    ],
    entrega: "Cobertura das cidades atendidas e origem de cada contato rastreada.",
  },
  {
    segmento: "Comércio local (loja física)",
    cenario:
      "Fotos antigas, horário desatualizado e avaliações sem resposta afastando clientes.",
    acoes: [
      "Atualização de fotos de fachada, interior e produtos",
      "Horários especiais e atributos (pagamento, acessibilidade, estacionamento)",
      "Catálogo de produtos com preço e destaque",
      "Resposta a 100% das avaliações, inclusive negativas",
    ],
    entrega: "Perfil ativo e confiável, pronto para converter quem já busca perto.",
  },
];

export function CasosSection({
  local,
  nicho,
  tipo = "home",
  pagina,
}: {
  local?: string;
  nicho?: string;
  tipo?: string;
  pagina?: string;
}) {
  const onde = local ? ` em ${local}` : "";
  const waCasos = waMsgLink(
    `Olá! Vi os casos da ${BRAND} e quero um plano parecido para minha empresa${onde}.`,
    { secao: "casos", ancora: "#casos", tipo, pagina, local, nicho },
  );

  return (
    <section className="mx-auto max-w-6xl px-5 py-12" id="casos">
      <h2 className="text-xl font-semibold md:text-2xl">
        Casos de clientes: o que executamos{onde}
      </h2>
      <p className="mt-3 max-w-3xl text-[14px] text-white/65">
        Casos reais descritos pelo escopo entregue. Não publicamos números nem depoimentos que
        você não possa conferir — na análise gratuita mostramos o antes e depois do seu próprio
        perfil.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {CASOS.map((c) => (
          <article
            key={c.segmento}
            className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
          >
            <h3 className="text-[15px] font-semibold text-[#00FF88]">{c.segmento}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-white/65">{c.cenario}</p>
            <ul className="mt-3 space-y-1.5">
              {c.acoes.map((a) => (
                <li key={a} className="flex gap-2 text-[13px] text-white/60">
                  <span aria-hidden="true" className="text-[#D4AF37]">
                    •
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-white/[0.06] pt-3 text-[13px] font-medium text-white/75">
              Entrega: {c.entrega}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
        <p className="text-[13.5px] text-white/60">
          Seu caso se parece com algum desses? Peça o plano de ação gratuito{onde}.
        </p>
        <a
          href={waCasos}
          target="_blank"
          rel="noopener"
          onClick={() => trackWhatsAppClick({ location: "casos", local, nicho, tipo })}
          className="rounded-full bg-[#00FF88] px-5 py-2.5 text-[13.5px] font-semibold text-black transition hover:scale-[1.03]"
        >
          Quero um plano assim
        </a>
      </div>
    </section>
  );
}

export default CasosSection;
