import type { Cidade } from "./site";

/**
 * Conteúdo editorial dos artigos locais do blog (/blog/local/{tema}/{cidade}).
 * Cada tema gera um artigo por município com dados reais da cidade
 * (nome, UF) e a mesma metodologia que aplicamos nos clientes.
 */

export type TemaLocalSlug =
  | "gestao-google-meu-negocio"
  | "perfil-suspenso-google-meu-negocio"
  | "seo-local";

export type ArtigoLocal = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  secoes: { titulo: string; paragrafos: string[]; lista?: string[] }[];
  faqs: { q: string; a: string }[];
  ctaLabel: string;
  ctaMensagem: string;
  servico: { label: string; to: string };
};

export type TemaLocal = {
  slug: TemaLocalSlug;
  nome: string;
  resumo: string;
  artigo: (cidade: Cidade) => ArtigoLocal;
};

const local = (c: Cidade) => `${c.nome} - ${c.uf}`;

const gestao = (c: Cidade): ArtigoLocal => {
  const cid = local(c);
  return {
    title: `Gestão de Google Meu Negócio em ${cid}: o guia completo`,
    description: `Como funciona a gestão de Google Meu Negócio (Perfil da Empresa) em ${cid}: rotina de postagens, categorias, avaliações e os erros que travam o perfil no mapa.`,
    h1: `Gestão de Google Meu Negócio em ${cid}: o que muda quando o perfil é cuidado toda semana`,
    intro: `Em ${cid}, a maioria dos perfis do Google Meu Negócio foi criada, preenchida às pressas e nunca mais tocada. É por isso que empresas menores aparecem na frente de negócios maiores: o Google mede sinais recentes de atividade, e um perfil parado envia o sinal contrário. Este guia mostra a rotina de gestão que usamos para tirar um perfil da estagnação e colocá-lo entre os três primeiros resultados do mapa na cidade.`,
    secoes: [
      {
        titulo: `Por que a gestão contínua vence o perfil "pronto" em ${cid}`,
        paragrafos: [
          `O ranqueamento local do Google combina três fatores: relevância (o quanto o perfil corresponde ao que foi pesquisado), distância (onde está quem pesquisa) e destaque (o quanto sua empresa é conhecida e citada). Distância você não controla. Relevância e destaque, sim — e é exatamente aí que a gestão semanal age.`,
          `Um perfil ativo em ${cid} publica novidades, responde avaliações em poucos dias, mantém horários corretos em feriados e adiciona fotos reais do atendimento. Cada um desses movimentos é um sinal pequeno; somados ao longo de 60 a 90 dias, eles mudam a posição no mapa e o volume de ligações.`,
        ],
      },
      {
        titulo: "A rotina semanal que aplicamos na prática",
        paragrafos: [
          `Não existe mágica: existe consistência. Esta é a rotina mínima que sustenta um perfil competitivo em ${cid}:`,
        ],
        lista: [
          "Categoria principal revisada e categorias secundárias alinhadas ao serviço que realmente traz dinheiro.",
          "1 a 2 publicações por semana com foto própria, texto curto e botão de ação para o WhatsApp.",
          "Resposta a 100% das avaliações — inclusive as negativas — em até 72 horas.",
          "Fotos novas do time, da fachada e do serviço entregue (o Google valoriza mídia recente e original).",
          "Serviços e produtos descritos um a um, com preço ou faixa de preço quando faz sentido.",
          "Área de atendimento e horários especiais atualizados antes de cada feriado.",
          "Perguntas e respostas do próprio perfil preenchidas com as dúvidas reais de quem liga.",
        ],
      },
      {
        titulo: `Os erros que mais travam perfis em ${cid}`,
        paragrafos: [
          `Antes de pensar em crescer, é preciso parar de perder pontos. Os problemas mais comuns que encontramos em auditorias na região são: categoria principal errada (uma clínica cadastrada como "consultório" genérico, por exemplo), telefone diferente do que aparece no site, endereço com formatação divergente, palavras promocionais no nome da empresa e serviços em branco.`,
          `Nome comercial inflado com palavra-chave é o caso mais delicado: além de não sustentar posição, é a principal causa de denúncia de concorrente e de suspensão do perfil. Se o seu nome no Google não é o mesmo da fachada e da nota fiscal, corrija antes de qualquer outra ação.`,
        ],
      },
      {
        titulo: "Como medir se a gestão está funcionando",
        paragrafos: [
          `Posição no mapa é consequência; o que você acompanha é comportamento. Olhe mensalmente para: pesquisas que trouxeram o perfil, cliques para ligar, cliques para rota, mensagens recebidas e visualizações de fotos. Se cliques para ligar e rotas sobem mês a mês, a gestão está no caminho certo, mesmo que a posição oscile em alguns bairros.`,
          `Combine esses números com o Search Console do site: quando o perfil e as páginas locais crescem juntos, o negócio deixa de depender de indicação e passa a ter demanda previsível em ${cid}.`,
        ],
      },
    ],
    faqs: [
      {
        q: `Quanto tempo leva para ver resultado na gestão do perfil em ${cid}?`,
        a: `Os primeiros sinais (mais visualizações e cliques para ligar) costumam aparecer entre 15 e 30 dias após as correções de categoria, serviços e fotos. Mudança consistente de posição no mapa é medida em 60 a 90 dias de rotina mantida.`,
      },
      {
        q: "Publicar no Google Meu Negócio realmente influencia o ranqueamento?",
        a: "A publicação em si não é um fator de ranqueamento direto, mas ela gera atividade, cliques e interações — e esses comportamentos influenciam relevância e destaque. Na prática, perfis que publicam com regularidade convertem mais e sustentam melhor a posição.",
      },
      {
        q: "Preciso de site se o perfil já traz clientes?",
        a: "O perfil traz ligações, o site sustenta a confiança e amplia a relevância. Uma página local bem escrita reforça para o Google o que você faz e onde atende, e é ela que aparece nas respostas de IA como ChatGPT e Gemini.",
      },
      {
        q: "Posso responder avaliação negativa sem prejudicar o perfil?",
        a: "Pode e deve. Responda em tom cordial, sem expor dados do cliente, reconheça o ponto e ofereça um canal para resolver. Avaliação negativa respondida com educação transmite mais confiança do que um perfil só com notas 5.",
      },
    ],
    ctaLabel: "Quero uma análise do meu perfil",
    ctaMensagem: `Olá! Li o guia de gestão de Google Meu Negócio em ${cid} e quero uma análise gratuita do meu perfil.`,
    servico: { label: `Gestão de Google Meu Negócio em ${cid}`, to: `/gestao-google-meu-negocio/${c.slug}` },
  };
};

const suspenso = (c: Cidade): ArtigoLocal => {
  const cid = local(c);
  return {
    title: `Perfil suspenso no Google em ${cid}: como recuperar`,
    description: `Passo a passo para recuperar um perfil do Google Meu Negócio suspenso em ${cid}: causas mais comuns, documentos aceitos, prazos do recurso e o que nunca fazer.`,
    h1: `Perfil do Google Meu Negócio suspenso em ${cid}: o passo a passo da recuperação`,
    intro: `Perder o perfil do Google de um dia para o outro é uma emergência comercial: em ${cid}, empresas que dependem do mapa relatam queda imediata de ligações quando a ficha desaparece. A boa notícia é que a maioria das suspensões tem causa identificável e recurso possível — desde que você não repita os erros que agravam o caso. Este guia mostra o que fazer nas primeiras 48 horas.`,
    secoes: [
      {
        titulo: "Primeiro: descubra qual é o tipo de suspensão",
        paragrafos: [
          `Existem dois cenários. Na suspensão leve (soft), o perfil continua no ar, mas você perde o controle de edição. Na suspensão grave (hard), a ficha sai do Google Maps e da busca — é o caso que derruba o telefone.`,
          `Antes de qualquer recurso, entre no perfil, leia o aviso exibido e tire captura de tela. O texto do aviso indica a política violada e determina quais provas você vai reunir.`,
        ],
      },
      {
        titulo: `Causas mais frequentes que vemos em ${cid}`,
        paragrafos: [
          `Na prática, quase todos os casos caem em uma destas situações:`,
        ],
        lista: [
          "Palavra-chave no nome da empresa (ex.: acrescentar a cidade ou o serviço ao nome real).",
          "Endereço residencial cadastrado como loja com atendimento ao público, sem sinalização.",
          "Endereço virtual, coworking ou caixa postal usados como sede.",
          "Duas fichas no mesmo endereço, ou o mesmo profissional replicado em vários perfis.",
          "Categoria incompatível com a atividade (comum em serviços regulamentados).",
          "Alterações em massa feitas no mesmo dia — nome, endereço, categoria e telefone de uma só vez.",
          "Denúncia de concorrente somada a qualquer inconsistência já existente.",
        ],
      },
      {
        titulo: "O que fazer nas primeiras 48 horas",
        paragrafos: [
          `A ordem importa. Corrija o que motivou a suspensão antes de abrir o recurso: se o nome estava inflado, volte ao nome real; se o endereço estava incorreto, ajuste para o endereço comprovável. Recurso aberto sem correção prévia costuma ser negado — e a segunda tentativa é sempre mais difícil.`,
          `Depois, reúna as provas. O Google aceita: cartão CNPJ, contrato social, comprovante de endereço no nome da empresa (energia, água, internet), contrato de locação, alvará de funcionamento, fotos da fachada com o nome visível, fotos da sinalização interna e do letreiro, e fotos do ambiente de atendimento. Fotos precisam ser recentes e mostrar o entorno reconhecível.`,
        ],
      },
      {
        titulo: "Prazos, reanálise e o que nunca fazer",
        paragrafos: [
          `O formulário de reativação costuma retornar entre 3 e 14 dias úteis. Se for negado, é possível pedir reanálise apresentando documentos novos — repetir o mesmo pacote raramente muda o resultado.`,
          `Nunca crie um perfil novo para "substituir" o suspenso: duplicidade agrava o caso e pode levar à suspensão da conta inteira. Também evite mudar dados durante a análise e não contrate serviços que prometem reativação garantida em 24 horas — não existe atalho oficial.`,
          `Enquanto o recurso corre, mantenha a demanda viva: site e páginas locais atualizadas, WhatsApp visível, avaliações preservadas e campanhas apontando para a página da cidade. Assim a suspensão não vira prejuízo total.`,
        ],
      },
    ],
    faqs: [
      {
        q: `Perfil suspenso em ${cid} perde as avaliações?`,
        a: `Quando o perfil é reativado, o histórico de avaliações normalmente volta com ele. As avaliações se perdem em casos de exclusão definitiva ou quando um perfil duplicado é criado e o original é removido — mais um motivo para não abrir uma ficha nova.`,
      },
      {
        q: "Quanto tempo demora para recuperar?",
        a: "A análise oficial leva de 3 a 14 dias úteis por tentativa. Casos com documentação completa e causa corrigida na primeira submissão tendem a resolver mais rápido; casos com histórico de tentativas negadas podem levar semanas.",
      },
      {
        q: "Trabalho de casa e fui suspenso. Tem solução?",
        a: "Sim. A saída é cadastrar o negócio como prestador de serviço com área de atendimento, ocultando o endereço, em vez de mantê-lo como estabelecimento com atendimento no local. Essa é a configuração correta para autônomos e serviços que vão até o cliente.",
      },
      {
        q: "Pode ter sido denúncia de concorrente?",
        a: "Pode, e é comum. Mas a denúncia só prospera quando existe uma inconsistência real. Corrigir nome, endereço, categoria e documentação é o que fecha essa porta de forma definitiva.",
      },
    ],
    ctaLabel: "Quero recuperar meu perfil agora",
    ctaMensagem: `Olá! Meu perfil do Google Meu Negócio está suspenso em ${cid} e quero ajuda para recuperar.`,
    servico: { label: `Recuperar perfil suspenso em ${cid}`, to: `/perfil-suspenso-google-meu-negocio/${c.slug}` },
  };
};

const seoLocal = (c: Cidade): ArtigoLocal => {
  const cid = local(c);
  return {
    title: `SEO local em ${cid}: como aparecer em 1º no Google`,
    description: `Estratégia de SEO local em ${cid}: página por cidade e bairro, palavras-chave de intenção, avaliações, links locais e como ser citado pelo ChatGPT e Gemini.`,
    h1: `SEO local em ${cid}: o plano para aparecer primeiro no Google e nas respostas de IA`,
    intro: `SEO local é a disciplina de aparecer quando alguém em ${cid} pesquisa por um serviço "perto de mim". Não se trata de escrever mais texto: trata-se de organizar sinais — perfil no Google, páginas da cidade, avaliações, citações e dados estruturados — para que buscador e assistentes de IA entendam quem você é, o que faz e onde atende. Abaixo está o plano de 90 dias que aplicamos.`,
    secoes: [
      {
        titulo: "Etapa 1 — Escolher palavras-chave por intenção, não por volume",
        paragrafos: [
          `Termos genéricos trazem visita curiosa; termos de intenção trazem cliente. Em ${cid}, os padrões que convertem seguem quatro formatos: "serviço + ${c.nome}", "serviço + perto de mim", "serviço + bairro" e "serviço + 24h" ou "urgente" quando existe emergência envolvida.`,
          `Monte uma lista com esses quatro formatos para cada serviço que você quer vender e destine uma página para cada combinação relevante. Uma página tentando ranquear para dez serviços diferentes não ranqueia para nenhum.`,
        ],
      },
      {
        titulo: "Etapa 2 — Ter páginas de verdade para a cidade e os bairros",
        paragrafos: [
          `Uma página local que funciona em ${cid} responde, no primeiro rolar de tela, o que é feito, onde é atendido e como falar agora. Ela precisa de:`,
        ],
        lista: [
          `Título e H1 com o serviço e a cidade — sem repetição forçada.`,
          `Endereço, telefone e horário idênticos aos do Google Meu Negócio (consistência de NAP).`,
          `Prova local: avaliações reais, casos e referências reconhecíveis da região.`,
          `Dados estruturados LocalBusiness com área de atendimento e mapa.`,
          `FAQ com as dúvidas que aparecem no telefone, marcada como FAQPage.`,
          `Um caminho de conversão único e visível: WhatsApp com mensagem pré-preenchida.`,
        ],
      },
      {
        titulo: "Etapa 3 — Avaliações e autoridade local",
        paragrafos: [
          `Avaliações são o combustível do destaque local. O que sustenta posição não é a nota isolada, mas o fluxo: avaliações novas todos os meses, com texto que menciona o serviço e o bairro, e todas respondidas. Peça sempre no fim do atendimento, com link direto — pedido genérico por e-mail rende pouco.`,
          `Ao lado disso, construa citações locais: cadastros consistentes em diretórios, associações da região, parcerias, imprensa local e páginas de fornecedores. Cada menção com nome, endereço e telefone iguais aumenta a confiança do Google no seu negócio em ${cid}.`,
        ],
      },
      {
        titulo: "Etapa 4 — Ser citado por ChatGPT, Gemini e Perplexity",
        paragrafos: [
          `Uma parte crescente das buscas por indicação acontece dentro de assistentes de IA. Eles não "veem" o mapa: leem texto, dados estruturados e fontes citáveis. Para ser recomendado quando alguém pede "melhor opção em ${c.nome}", a página precisa dizer explicitamente a cidade e o serviço, ter respostas objetivas em blocos curtos, marcação schema.org válida e conteúdo acessível aos rastreadores de IA no robots.txt.`,
          `Na prática, o mesmo trabalho que organiza o SEO local prepara a citação por IA — a diferença está em escrever respostas diretas e verificáveis em vez de texto publicitário.`,
        ],
      },
      {
        titulo: "Etapa 5 — Medir o que importa",
        paragrafos: [
          `Acompanhe no Search Console as consultas com o nome da cidade e a posição média das páginas locais; no perfil do Google, cliques para ligar, rotas e mensagens; no analytics, quantos cliques de WhatsApp vieram de cada página. Esse trio mostra se o SEO local está gerando negócio, e não só tráfego.`,
        ],
      },
    ],
    faqs: [
      {
        q: `Quanto tempo leva o SEO local em ${cid}?`,
        a: `Correções de perfil e página tendem a mostrar efeito em 30 dias. Posições estáveis para termos de intenção costumam se consolidar entre 90 e 180 dias, dependendo da concorrência na cidade e do histórico do domínio.`,
      },
      {
        q: "Preciso de página separada para cada bairro?",
        a: "Só quando existe demanda e conteúdo real para aquele bairro — referências, casos, área coberta. Páginas de bairro clonadas sem informação própria não ranqueiam e podem ser tratadas como conteúdo raso.",
      },
      {
        q: "SEO local funciona sem Google Ads?",
        a: "Funciona, e é o que sustenta o resultado no longo prazo. O Ads acelera o começo enquanto o orgânico amadurece; o ideal é usar os dois com a mesma página de destino bem construída.",
      },
      {
        q: "Como sei se a IA está me recomendando?",
        a: "Pergunte diretamente ao ChatGPT, Gemini e Perplexity por indicações do seu serviço na cidade e observe quais empresas e fontes aparecem. Esse teste, repetido mensalmente, é hoje o termômetro mais prático de presença em busca por IA.",
      },
    ],
    ctaLabel: "Quero meu diagnóstico de SEO local",
    ctaMensagem: `Olá! Li o guia de SEO local em ${cid} e quero um diagnóstico gratuito para aparecer em 1º na minha cidade.`,
    servico: { label: `Colocar empresa no Google Maps em ${cid}`, to: `/colocar-empresa-no-google-maps/${c.slug}` },
  };
};

export const TEMAS_LOCAIS: TemaLocal[] = [
  {
    slug: "gestao-google-meu-negocio",
    nome: "Gestão de Google Meu Negócio",
    resumo:
      "A rotina semanal de categorias, publicações, fotos e avaliações que tira o perfil da estagnação.",
    artigo: gestao,
  },
  {
    slug: "perfil-suspenso-google-meu-negocio",
    nome: "Perfil suspenso: recuperação",
    resumo:
      "Causas reais da suspensão, documentos aceitos, prazos do recurso e os erros que impedem a reativação.",
    artigo: suspenso,
  },
  {
    slug: "seo-local",
    nome: "SEO local e busca por IA",
    resumo:
      "Plano de 90 dias com palavras-chave de intenção, páginas por cidade, avaliações e citação no ChatGPT e Gemini.",
    artigo: seoLocal,
  },
];

export const temaLocalBySlug = (slug: string) => TEMAS_LOCAIS.find((t) => t.slug === slug);
