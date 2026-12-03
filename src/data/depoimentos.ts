/**
 * Depoimentos publicáveis.
 *
 * Só entram aqui depoimentos reais, com autorização do cliente. Cada item
 * publicado também vira marcação Review no Schema.org — inventar avaliação
 * aqui é motivo de penalização manual do Google, então mantenha a lista
 * fiel ao que o cliente escreveu (de preferência copiado da avaliação
 * pública no Google Perfil da Empresa).
 */
export type Depoimento = {
  /** Nome de quem assina (como aparece na avaliação pública). */
  autor: string;
  /** Empresa e cidade, ex.: "Clínica Vida — Campinas/SP". */
  empresa: string;
  /** Texto na íntegra, sem edições que mudem o sentido. */
  texto: string;
  /** Nota de 1 a 5, quando vier de uma avaliação com nota. */
  nota?: 1 | 2 | 3 | 4 | 5;
  /** Data da avaliação (YYYY-MM-DD). */
  data?: string;
  /** Link público da avaliação (Google), quando houver. */
  fonte?: string;
};

export const DEPOIMENTOS: Depoimento[] = [];

/** Provas verificáveis exibidas na página, independentes de depoimento escrito. */
export const PROVAS = [
  {
    t: "Perfil no Google verificado e ativo",
    d: "Nossa própria ficha em Campinas/SP está pública, com endereço, telefone e avaliações abertas — você confere quem está atendendo você antes de fechar.",
  },
  {
    t: "Resultado auditável no seu próprio painel",
    d: "Todos os acessos ficam na sua conta: Google Perfil da Empresa, Search Console e GA4. Você vê ligações, rotas, cliques no WhatsApp e posições sem depender de print nosso.",
  },
  {
    t: "Rastreamento de origem em cada contato",
    d: "Cada link de WhatsApp do site carrega cidade, segmento, seção e UTM. Dá para saber exatamente qual página trouxe a conversa.",
  },
  {
    t: "Escopo escrito antes de começar",
    d: "Você recebe o plano de ação por escrito (o que será feito no perfil, no site e nas campanhas) e aprova antes da execução.",
  },
  {
    t: "Reinstatement de perfis suspensos",
    d: "Atuamos em casos de suspensão com dossiê documental e acompanhamento até a decisão do Google — inclusive em segmentos de alto risco.",
  },
  {
    t: "Relatório mensal com números do Google",
    d: "Cliques, impressões, CTR, posição média e status de indexação vindos direto do Search Console, sem métrica de vaidade.",
  },
] as const;
