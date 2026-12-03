/**
 * Case real da gestão de R$ 697/mês.
 *
 * REGRA: só publique número que você consegue provar com print do Google
 * Perfil da Empresa (Insights / Desempenho) ou do Search Console. Inventar
 * resultado aqui gera marcação Schema.org falsa e é motivo de penalização
 * manual do Google.
 *
 * Enquanto `confirmado` for `false`, a página fica fora do Google (noindex)
 * e mostra apenas o método, sem números.
 */
export type CaseResultado = {
  /** Métrica, ex.: "Ligações pelo perfil no Google". */
  metrica: string;
  /** Valor do mês anterior ao início (com unidade). */
  antes: string;
  /** Valor depois do período de gestão (com unidade). */
  depois: string;
  /** Observação curta e verificável. */
  nota?: string;
};

export type Case697 = {
  /** Vire para true somente com autorização do cliente e prints em mãos. */
  confirmado: boolean;
  empresa: string;
  segmento: string;
  cidade: string;
  periodo: string;
  /** O que existia antes (situação inicial auditada). */
  cenarioInicial: string[];
  /** O que foi executado no plano de R$ 697/mês. */
  execucao: string[];
  resultados: CaseResultado[];
  /** Fonte da prova (print do perfil, Search Console, etc.). */
  fontes: string[];
  /** Depoimento literal do cliente, quando autorizado. */
  depoimento?: { texto: string; autor: string };
};

export const CASE_697: Case697 = {
  confirmado: false,
  empresa: "",
  segmento: "",
  cidade: "",
  periodo: "",
  cenarioInicial: [
    "Perfil no Google criado, mas sem categoria principal correta e sem serviços descritos.",
    "Poucas avaliações e nenhuma resposta às avaliações existentes.",
    "Sem fotos recentes e sem publicações no perfil.",
    "Site sem página específica da cidade e sem rastreamento de ligação e WhatsApp.",
  ],
  execucao: [
    "Auditoria e correção da categoria principal, categorias secundárias, serviços e área de atendimento.",
    "Publicações semanais no perfil e padrão de resposta a todas as avaliações.",
    "Fotos e vídeos otimizados, com envio periódico.",
    "Página local no site com conteúdo da cidade e do segmento, mais FAQ e dados estruturados.",
    "Rastreamento de ligações, rotas e cliques no WhatsApp para medir o retorno real.",
  ],
  resultados: [],
  fontes: [],
};
