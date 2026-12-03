/**
 * Segmentos locais de alto ticket atendidos pela agência (expansão da landing
 * de indústrias para nichos locais). Cada segmento tem página própria em
 * /segmentos/{slug} com CTA de WhatsApp e rastreamento no GA4.
 */

export type SegmentoLocal = {
  slug: string;
  nome: string;
  h1: string;
  titulo: string;
  descricao: string;
  /** Objetivo comercial principal do segmento. */
  objetivo: string;
  /** Buscas reais que o cliente ideal faz. */
  buscas: string[];
  /** Dores típicas do segmento. */
  dores: string[];
  /** Entregas do projeto para o segmento. */
  entregas: string[];
  faq: { q: string; a: string }[];
  /** Mensagem inicial do WhatsApp. */
  mensagem: string;
};

export const SEGMENTOS_LOCAIS: SegmentoLocal[] = [
  {
    slug: "construtoras",
    nome: "Construtoras e reformas",
    h1: "Marketing digital para construtoras, reformas e obras",
    titulo: "Marketing digital para construtoras e empresas de reforma",
    descricao:
      "Capte obras e reformas de ticket alto com SEO local, Google Meu Negócio otimizado e presença nas respostas de IA. Projetos para construtoras, empreiteiras e empresas de reforma em todo o Brasil.",
    objetivo: "orçamentos de obra e reforma com ticket alto",
    buscas: [
      "construtora perto de mim",
      "empresa de reforma residencial + cidade",
      "quanto custa construir casa + cidade",
      "empreiteira para obra comercial + bairro",
    ],
    dores: [
      "Orçamento chega de curioso: muito contato, pouca obra fechada.",
      "O perfil no Google não mostra obras concluídas nem área de atendimento correta.",
      "Concorrente menor aparece antes no mapa porque tem mais avaliações recentes.",
      "Nenhuma IA cita a construtora quando o cliente pede indicação de empresa de obra na região.",
    ],
    entregas: [
      "Perfil do Google estruturado por serviço (obra nova, reforma, retrofit, área de atendimento por cidade).",
      "Página local por cidade e bairro com portfólio, prazo médio e faixas de investimento.",
      "Fluxo de avaliações de clientes com foto da obra entregue.",
      "Qualificação no primeiro contato do WhatsApp (tipo de obra, metragem, prazo e verba).",
      "SEO para IA: conteúdo comparativo que ChatGPT e IA do Google usam ao indicar construtoras.",
    ],
    faq: [
      {
        q: "Funciona para construtora que só faz obra grande?",
        a: "Sim. O trabalho é justamente filtrar: as páginas e a mensagem do WhatsApp já falam de metragem, prazo e faixa de investimento, então quem chega tem porte de obra compatível.",
      },
      {
        q: "Em quanto tempo aparecem os primeiros orçamentos?",
        a: "Google Meu Negócio e mapa costumam reagir em 30 a 60 dias. SEO orgânico das páginas de cidade e bairro amadurece entre 3 e 6 meses. Google Ads gera contato no mesmo dia, quando é parte do escopo.",
      },
    ],
    mensagem:
      "Olá! Tenho uma construtora/empresa de reforma e quero captar obras pelo Google e pelas IAs. Cidade, tipo de obra que atendemos e ticket médio:",
  },
  {
    slug: "imobiliarias",
    nome: "Imobiliárias e corretores",
    h1: "Marketing digital para imobiliárias e corretores de imóveis",
    titulo: "Marketing digital para imobiliárias e corretores",
    descricao:
      "Mais visitas agendadas e captação de proprietários com SEO local por bairro, Google Meu Negócio otimizado e presença nas respostas do ChatGPT e da IA do Google.",
    objetivo: "visitas agendadas e captação de imóveis de proprietários",
    buscas: [
      "imobiliária + cidade",
      "apartamento para alugar + bairro",
      "quero vender meu imóvel + cidade",
      "melhor imobiliária de + cidade",
    ],
    dores: [
      "Todo o tráfego vem de portal pago e o site próprio não gera contato.",
      "Falta captação: proprietário não sabe que a imobiliária existe.",
      "Bairros valorizados não têm página própria e não aparecem na busca.",
      "Avaliações antigas e sem resposta derrubam a confiança de quem compara.",
    ],
    entregas: [
      "Páginas por bairro e por tipo de imóvel, com conteúdo real de região, perfil e faixa de preço.",
      "Perfil do Google da imobiliária e das lojas/filiais padronizado, com blindagem antissuspensão.",
      "Landing de captação de proprietário (\"quero vender/alugar\") com WhatsApp direto.",
      "Gestão de avaliações e respostas padronizadas por corretor.",
      "SEO para IA: dados estruturados e conteúdo citável quando alguém pede indicação de imobiliária.",
    ],
    faq: [
      {
        q: "Substitui os portais de imóveis?",
        a: "Reduz a dependência. O objetivo é que uma parte crescente dos contatos venha da sua própria marca no Google e nas IAs, sem custo por lead do portal.",
      },
      {
        q: "Atende corretor autônomo?",
        a: "Sim, com escopo enxuto: perfil do Google, uma página de captação e páginas dos bairros que o corretor realmente atende.",
      },
    ],
    mensagem:
      "Olá! Tenho uma imobiliária/atuo como corretor e quero aparecer no Google e nas IAs na minha região. Cidade, bairros de atuação e foco (venda, locação ou captação):",
  },
  {
    slug: "clinicas",
    nome: "Clínicas e consultórios",
    h1: "Marketing digital para clínicas, consultórios e centros médicos",
    titulo: "Marketing digital para clínicas e consultórios",
    descricao:
      "Agenda cheia de consultas particulares com SEO local por especialidade, Google Meu Negócio otimizado, gestão de avaliações e presença nas buscas de IA — dentro das regras dos conselhos.",
    objetivo: "consultas particulares e avaliações agendadas",
    buscas: [
      "clínica + especialidade + cidade",
      "dentista perto de mim",
      "melhor clínica de + especialidade + bairro",
      "consulta particular + especialidade + cidade",
    ],
    dores: [
      "Agenda depende de convênio e de indicação boca a boca.",
      "Perfil no Google sem especialidades corretas, sem fotos e sem horário atualizado.",
      "Concorrente com menos estrutura aparece antes no mapa.",
      "Comunicação insegura frente às regras do conselho da categoria.",
    ],
    entregas: [
      "Perfil do Google por unidade e por especialidade, com serviços, fotos e horários certos.",
      "Páginas de especialidade por cidade e bairro, com preparo, duração e o que esperar da consulta.",
      "Fluxo ético de avaliações de pacientes, sem promessa de resultado.",
      "WhatsApp com triagem (especialidade, convênio ou particular, urgência).",
      "SEO para IA: respostas diretas e verificáveis que Gemini e ChatGPT podem citar.",
    ],
    faq: [
      {
        q: "A divulgação respeita as regras do conselho (CFM, CRO, CRP)?",
        a: "Sim. Trabalhamos sem promessa de resultado, sem antes e depois sensacionalista e sem preço como chamariz quando a norma da categoria não permite. O conteúdo é informativo e a autoridade vem da explicação técnica.",
      },
      {
        q: "Funciona para clínica com várias unidades?",
        a: "Sim. Cada unidade recebe perfil próprio no Google, página local e telefone/WhatsApp da recepção correta, com medição separada por unidade no GA4.",
      },
    ],
    mensagem:
      "Olá! Tenho uma clínica/consultório e quero encher a agenda de consultas particulares pelo Google e pelas IAs. Cidade, especialidades e número de unidades:",
  },
  {
    slug: "escritorios-de-advocacia",
    nome: "Escritórios de advocacia",
    h1: "Marketing digital para escritórios de advocacia",
    titulo: "Marketing jurídico local para escritórios de advocacia",
    descricao:
      "Consultas qualificadas por área do direito com SEO local, conteúdo de autoridade e presença nas respostas de IA — dentro do Provimento 205/2021 da OAB.",
    objetivo: "consultas qualificadas por área do direito",
    buscas: [
      "advogado + área + cidade",
      "advogado trabalhista perto de mim",
      "escritório de advocacia + bairro",
      "quanto custa entrar com processo + tema",
    ],
    dores: [
      "Contato chega sem perfil de caso e consome hora do time.",
      "O site não explica as áreas de atuação de forma que o cliente encontre na busca.",
      "Perfil no Google sem área de atendimento e sem avaliações recentes.",
      "Concorrência de captadores agressivos que ferem as regras da OAB.",
    ],
    entregas: [
      "Perfil do Google do escritório em conformidade, com áreas e atendimento por cidade.",
      "Páginas por área do direito e por cidade, com conteúdo informativo e sem mercantilização.",
      "Conteúdo de autoridade (guias e artigos) que sustenta a citação por IA.",
      "Triagem no WhatsApp antes de ocupar a agenda do advogado.",
      "Medição por área de atuação no GA4.",
    ],
    faq: [
      {
        q: "É permitido pela OAB?",
        a: "O Provimento 205/2021 permite publicidade informativa. Não usamos mercantilização, promessa de resultado, preço como chamariz nem captação agressiva — apenas conteúdo informativo e presença encontrável.",
      },
      {
        q: "Serve para escritório de nicho?",
        a: "É o cenário ideal. Quanto mais específica a área (previdenciário rural, bancário, imobiliário), mais fácil dominar a busca local e ser citado como referência pelas IAs.",
      },
    ],
    mensagem:
      "Olá! Tenho um escritório de advocacia e quero receber consultas qualificadas pelo Google e pelas IAs. Cidade, áreas de atuação e tamanho do time:",
  },
  {
    slug: "servicos-de-emergencia",
    nome: "Serviços de emergência 24h",
    h1: "Marketing digital para guincho, chaveiro, desentupidora e serviços 24h",
    titulo: "Marketing local para serviços de emergência 24h",
    descricao:
      "Domine as buscas \"perto de mim\" e \"24 horas\" com Google Meu Negócio otimizado, páginas por bairro e atendimento imediato no WhatsApp. Guincho, chaveiro, desentupidora, eletricista e encanador.",
    objetivo: "ligações e WhatsApp imediatos em chamadas urgentes",
    buscas: [
      "chaveiro 24 horas perto de mim",
      "guincho + cidade",
      "desentupidora 24h + bairro",
      "eletricista urgente + cidade",
    ],
    dores: [
      "O cliente liga para quem aparece primeiro no mapa — e não é você.",
      "Perfil com área de atendimento errada perde chamada de bairro vizinho.",
      "Risco alto de suspensão do perfil em serviço sem endereço fixo.",
      "Sem plantão no WhatsApp, a chamada urgente vira venda do concorrente.",
    ],
    entregas: [
      "Perfil do Google como prestador de serviço (SAB), com área de atendimento por bairro e cidade.",
      "Blindagem antissuspensão específica para serviço sem vitrine física.",
      "Páginas por bairro com tempo médio de chegada e serviços atendidos.",
      "CTA de ligação e WhatsApp acima da dobra, com mensagem pronta de urgência.",
      "Avaliações no atendimento concluído, no mesmo dia.",
    ],
    faq: [
      {
        q: "Meu perfil já foi suspenso. Dá para recuperar?",
        a: "Sim, é um dos nossos serviços: diagnóstico da causa, correção do que motivou a suspensão e recurso documentado ao Google. Veja a página de recuperação de perfil suspenso.",
      },
      {
        q: "Consigo aparecer em mais de uma cidade?",
        a: "Sim, com área de atendimento correta e páginas locais por cidade e bairro. O que não fazemos é criar endereço falso — isso derruba o perfil.",
      },
    ],
    mensagem:
      "Olá! Atuo com serviço de emergência 24h e quero aparecer primeiro nas buscas \"perto de mim\". Cidade, bairros atendidos e tipo de serviço:",
  },
  {
    slug: "comercio-e-varejo-local",
    nome: "Comércio e varejo local",
    h1: "Marketing digital para lojas, comércio e varejo local",
    titulo: "Marketing digital para comércio e varejo local",
    descricao:
      "Mais gente entrando na loja: Google Meu Negócio com produtos e fotos, buscas \"perto de mim\", avaliações e presença nas respostas de IA para o seu tipo de loja e bairro.",
    objetivo: "visitas na loja, ligações e pedidos no WhatsApp",
    buscas: [
      "loja de + produto + perto de mim",
      "onde comprar + produto + cidade",
      "melhor loja de + produto + bairro",
      "loja aberta agora + cidade",
    ],
    dores: [
      "Movimento de rua caiu e a loja não aparece na busca do celular.",
      "Perfil sem produtos, sem fotos atuais e com horário errado no feriado.",
      "Marketplace aparece na frente para o mesmo produto.",
      "Nenhum controle de quantas pessoas encontraram a loja no Google.",
    ],
    entregas: [
      "Perfil do Google com catálogo de produtos, fotos semanais e horários especiais.",
      "Páginas por bairro e por linha de produto para a busca \"onde comprar\".",
      "Programa de avaliações no caixa/pós-venda.",
      "WhatsApp Business com catálogo e mensagem pronta por produto.",
      "Relatório de quantas pessoas pediram rota, ligaram e clicaram no site.",
    ],
    faq: [
      {
        q: "Funciona para loja pequena, de bairro?",
        a: "Funciona especialmente bem: a concorrência na busca por bairro é muito menor do que na cidade inteira, e o cliente que busca perto de casa tem alta intenção de compra.",
      },
      {
        q: "Preciso de e-commerce?",
        a: "Não. A maior parte do resultado vem do perfil no Google, das páginas locais e do WhatsApp. E-commerce é opcional e só entra se fizer sentido para o seu produto.",
      },
    ],
    mensagem:
      "Olá! Tenho uma loja/comércio local e quero atrair mais clientes pelo Google e pelas IAs. Cidade, bairro, tipo de loja e principais produtos:",
  },
];

export const segmentoBySlug = (slug: string) =>
  SEGMENTOS_LOCAIS.find((s) => s.slug === slug);

/** Cidades usadas nas perguntas de indicação em IA. */
export const CIDADES_INDICACAO = [
  "Campinas",
  "Sumaré",
  "Hortolândia",
  "Valinhos",
  "Indaiatuba",
  "Americana",
  "Paulínia",
  "Jundiaí",
  "São Paulo",
  "Rio de Janeiro",
  "Belo Horizonte",
  "Curitiba",
];

/** Nichos usados nas perguntas de indicação em IA. */
export const NICHOS_INDICACAO = [
  "dentista",
  "clínica médica",
  "advogado",
  "construtora",
  "imobiliária",
  "psicólogo",
  "veterinário",
  "chaveiro 24h",
  "guincho",
  "desentupidora",
  "salão de beleza",
  "restaurante",
];
