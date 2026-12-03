import type { PostFaq } from "./site";

/**
 * Pauta 2026 — artigos escritos para as buscas de maior volume e maior
 * intenção comercial do Brasil hoje. Cada item vira /blog/{slug} com
 * Article + FAQPage no schema.
 *
 * Números e prazos citados aqui são faixas observadas na nossa operação e
 * nos prazos oficiais do Google — nada de resultado garantido ou depoimento
 * inventado.
 */
export type Post2026 = {
  title: string;
  description: string;
  body: string[];
  faqs: PostFaq[];
  cta: { label: string; mensagem: string };
  /** YYYY-MM-DD */
  datePublished: string;
};

export const POSTS_2026: Post2026[] = [
  {
    title: "Como colocar empresa no Google Maps em 2026: verificada em 48h e sem ser suspensa",
    description:
      "Passo a passo para colocar empresa no Google Maps em 2026: cadastro, categoria certa, verificação por vídeo em até 48h e como evitar a suspensão do perfil.",
    datePublished: "2026-08-18",
    body: [
      "Se você tem empresa local — em Campinas, São Paulo ou em qualquer cidade do Brasil — e ainda não aparece quando o cliente busca “chaveiro perto de mim”, “clínica perto de mim” ou “advogado perto de mim”, cada semana sem perfil no mapa é ligação indo direto para o concorrente. Colocar empresa no Google Maps é gratuito, mas em 2026 ficou mais técnico: a onda de suspensões por nome irregular e endereço não elegível derrubou milhares de fichas. Este guia mostra o caminho completo, do cadastro à verificação, sem cair nas armadilhas que travam o perfil.",
      "O que é o Perfil da Empresa no Google (antigo Google Meu Negócio). É a ficha gratuita que coloca sua empresa no Google Maps e no bloco de resultados locais da busca. Para negócios que dependem de chamada — guincho, chaveiro, clínica, dentista, advogado, diarista, assistência técnica — esse perfil costuma responder pela maior parte das ligações recebidas, bem à frente das redes sociais.",
      "Passo 1 — Crie a ficha no gerenciador. Acesse business.google.com com o Gmail da empresa (não use conta pessoal compartilhada), clique em “Adicionar empresa” e escolha “Adicionar um único local”. Se ao digitar o nome aparecer uma ficha já existente, reivindique essa ficha em vez de criar outra: perfis duplicados são a causa mais comum de suspensão logo no início.",
      "Passo 2 — Nome da empresa: aqui começa o risco de suspensão. Use apenas o nome real, o mesmo da fachada e do CNPJ. Nada de “Chaveiro 24h Campinas Barato”. Nome inflado com serviço, cidade ou promoção viola as diretrizes de representação e é o motivo número um de suspensão em 2026 — além de ser o que seu concorrente denuncia primeiro. A palavra-chave entra na categoria, nos serviços e na descrição, nunca no nome.",
      "Passo 3 — Categoria principal: o verdadeiro botão do SEO local. A categoria principal define para quais buscas o Google considera seu perfil. Escolha exatamente o que o cliente digita: “Chaveiro”, “Serviço de guincho”, “Clínica odontológica”, “Advogado trabalhista”. Depois acrescente categorias secundárias apenas do que você realmente executa. Categoria genérica é o erro silencioso que faz o perfil só aparecer para quem já busca pelo seu nome.",
      "Passo 4 — Endereço ou área de atendimento. Se o cliente vai até você, cadastre o endereço completo e correto, com o pino ajustado na entrada. Se você vai até o cliente (diarista, encanador, eletricista, guincho, chaveiro móvel), marque que atende no endereço do cliente e oculte o seu endereço, definindo as cidades e bairros atendidos. Endereço residencial exibido publicamente, coworking e caixa postal são as configurações que mais geram suspensão.",
      "Passo 5 — Verificação, hoje quase sempre por vídeo. O cartão-postal praticamente saiu de cena: o método padrão em 2026 é a gravação de vídeo em uma única tomada, sem cortes, mostrando o entorno (rua, número, fachada com o nome visível), a entrada, o interior, ferramentas ou equipamentos de trabalho e, por fim, a prova de que você administra o negócio — chave da porta, acesso a caixa registradora, sistema interno ou documentos com o nome da empresa. Vídeo bem gravado costuma ser aprovado entre 24 e 48 horas úteis; vídeo cortado, sem fachada ou sem prova de gestão é reprovado.",
      "Passo 6 — Primeira semana de perfil no ar. Preencha descrição com até 750 caracteres citando serviços, cidade e bairros; cadastre serviços um a um com descrição e faixa de preço; publique de 10 a 20 fotos reais (fachada, equipe, serviço executado, ambiente); defina horário e horários especiais de feriado; ative mensagens; e comece a pedir avaliação a cada atendimento concluído, com link direto.",
      "Por que perfis são suspensos ao serem criados. Três causas concentram quase tudo o que vemos: nome com palavra-chave ou cidade; endereço não elegível, duplicado ou virtual; e categoria incompatível somada a uma denúncia de concorrente. Alterar nome, endereço, categoria e telefone tudo no mesmo dia também acende alerta — faça mudanças em etapas.",
      "[CTA:checklist-mofu-bofu]",
      "Se seu perfil já foi suspenso, não crie outro. Criar ficha nova por cima da suspensa piora o caso e pode levar à suspensão da conta inteira. O caminho é corrigir a causa e enviar o recurso com dossiê: CNPJ ou MEI com CNAE compatível, comprovante de endereço no nome da empresa, contrato de locação, fotos da fachada com identificação visível e vídeo curto do interior. A resposta do Google costuma sair entre 3 e 15 dias úteis.",
      "Quanto tempo até aparecer no Maps. Depois da verificação aprovada, a ficha entra no mapa em 24 a 48 horas. Aparecer entre os três primeiros para termos disputados é outro trabalho: leva de 30 a 90 dias de otimização contínua — categorias, serviços, fotos, postagens semanais, avaliações novas respondidas e páginas locais no site apontando para o perfil.",
      "Quanto custa contratar uma agência. Cadastro e verificação assistidos costumam ser cobrados como serviço pontual, na faixa de R$ 297. Gestão mensal completa — otimização, postagens, fotos, gestão de avaliações, blindagem contra suspensão e relatório de ligações — fica entre R$ 397 e R$ 897 por mês, conforme a concorrência da cidade e a quantidade de bairros trabalhados.",
      "Colocar a empresa no mapa é o primeiro passo; posicionar é o que gera ligação. Quer saber, em cinco minutos e sem custo, se o seu perfil está configurado corretamente e se corre risco de suspensão? Envie o nome da empresa e a cidade pelo WhatsApp que fazemos a análise.",
    ],
    faqs: [
      {
        q: "Preciso ter CNPJ para colocar empresa no Google Maps?",
        a: "Não é obrigatório: autônomos podem cadastrar com CPF. Mas com CNPJ ou MEI ativo e CNAE compatível com a categoria a verificação costuma ser aprovada mais rápido e o perfil fica muito mais protegido em caso de denúncia.",
      },
      {
        q: "Posso colocar duas empresas no mesmo endereço?",
        a: "Só se forem negócios realmente distintos, com CNPJ, telefone, categoria e sinalização de fachada próprios — e, de preferência, sala ou unidade identificada. Duas fichas do mesmo negócio no mesmo endereço são tratadas como duplicidade e suspensas.",
      },
      {
        q: "Quanto tempo demora para a empresa aparecer no Google Maps?",
        a: "A verificação por vídeo costuma ser analisada em 24 a 48 horas úteis. Aprovada, a ficha aparece no mapa quase imediatamente. Disputar as três primeiras posições exige de 30 a 90 dias de otimização contínua.",
      },
      {
        q: "Como colocar empresa no Google Maps sem endereço físico?",
        a: "Cadastre como prestador com área de atendimento: marque que atende no endereço do cliente, oculte o seu endereço e defina as cidades e bairros cobertos. É a configuração correta para diarista, encanador, eletricista, guincho e chaveiro móvel.",
      },
      {
        q: "Meu perfil foi suspenso. Crio outro?",
        a: "Não. Criar um perfil novo por cima do suspenso agrava o caso e pode derrubar a conta. Corrija a causa (nome, endereço, categoria) e envie o pedido de reativação com documentação — a resposta costuma sair entre 3 e 15 dias úteis.",
      },
    ],
    cta: {
      label: "Quero colocar minha empresa no Google Maps",
      mensagem:
        "Olá! Quero colocar minha empresa no Google Maps verificada e sem risco de suspensão. Nome da empresa e cidade:",
    },
  },
  {
    title: "Meu perfil foi suspenso no Google? Os 3 motivos e como recuperar",
    description:
      "Perfil da empresa no Google suspenso por violação ou conteúdo enganoso: os 3 motivos reais da suspensão, o dossiê que o Google aceita e o passo a passo do recurso.",
    datePublished: "2026-08-25",
    body: [
      "Perder o perfil do Google de um dia para o outro é uma emergência comercial: para chaveiro, guincho, clínica e advogado, a ficha no mapa costuma responder pela maior parte das ligações do dia. Se você pesquisou “meu perfil foi suspenso Google Meu Negócio” e caiu aqui, a primeira notícia boa é esta: a maioria das suspensões tem causa identificável e recurso possível — desde que você corrija a causa antes de recorrer.",
      "Suspensão ou desativação: como saber a diferença. Na suspensão leve (soft), você ainda enxerga o perfil no painel, mas ele deixa de aparecer no Google Maps e no bloco local da busca. Na suspensão grave (hard), a ficha some e o acesso é bloqueado. Em ambos os casos o processo de recuperação é o mesmo; muda apenas o volume de documentação exigida. Antes de qualquer ação, abra o painel, leia o aviso exibido e salve a captura de tela — o texto indica a política violada.",
      "Motivo 1 — Nome com palavra-chave, serviço ou cidade. É a causa mais frequente. Nomes como “Chaveiro 24h Campinas Barato Cambuí” ou “Advogado Trabalhista Especialista Centro” violam a diretriz de representação do negócio. O nome no Google precisa ser o mesmo da fachada, do contrato social e da nota fiscal. Palavra-chave é para categoria, serviços e descrição — nunca para o campo nome.",
      "Motivo 2 — Endereço não elegível, virtual ou duplicado. Coworking, escritório virtual, caixa postal, endereço residencial exibido publicamente sem sinalização e várias fichas no mesmo CEP entram nessa categoria. O Google cruza os dados do perfil com CNPJ, fachada e comprovantes; quando não bate, suspende por atividade suspeita. Se o atendimento é no cliente, a configuração correta é área de atendimento com endereço oculto.",
      "Motivo 3 — Categoria incompatível somada a denúncia de concorrente. Denúncia sozinha raramente derruba um perfil regular; ela prospera quando encontra uma inconsistência já existente — categoria que não corresponde à atividade, horário 24h sem comprovação, fotos com telefone e preço estampados. Segmentos de urgência (chaveiro, guincho, desentupidora, reboque) e serviços regulamentados são os mais denunciados.",
      "Passo 1 do recurso — corrija a causa antes de pedir a análise. Recurso aberto sem correção prévia costuma ser negado, e a segunda tentativa é sempre mais difícil. Ajuste o nome para o nome real e limpo; corrija o endereço ou migre para área de atendimento com endereço oculto; alinhe a categoria principal à atividade; remova fotos com texto promocional, telefone ou preço sobreposto.",
      "Passo 2 — monte o dossiê que o analista quer ver. O que o Google aceita como prova: cartão CNPJ ou certificado MEI com CNAE compatível com a categoria; comprovante de endereço no nome da empresa (energia, água, internet) ou contrato de locação; alvará de funcionamento quando houver; fotos recentes da fachada com o nome visível e o entorno reconhecível; fotos da sinalização interna; e um vídeo curto mostrando o ambiente, ferramentas e estoque.",
      "Passo 3 — envie o pedido de reativação. No painel, acesse o aviso de suspensão e abra “Solicitar análise”. Anexe o dossiê e escreva uma justificativa objetiva: o que foi corrigido, qual é o nome real da empresa, qual o endereço comprovável e quais documentos comprovam. Texto emocional não ajuda; o analista procura correspondência entre perfil e documentos.",
      "[CTA:checklist-mofu-bofu]",
      "Prazos e tentativas. A análise costuma retornar entre 3 e 15 dias úteis; casos que exigem nova verificação por vídeo podem levar de 2 a 4 semanas. Se for negado, é possível pedir reanálise com documentos novos — reenviar o mesmo pacote raramente muda o resultado. E vale repetir: não crie um perfil novo enquanto o suspenso está em análise, porque a duplicidade pode derrubar os dois e a conta.",
      "Quanto custa contratar a recuperação. O trabalho profissional de recuperação — auditoria da causa, correção prévia, montagem do dossiê e condução do recurso — costuma ser cobrado como serviço pontual, na faixa de R$ 497 a R$ 897. A conta fecha rápido: para um chaveiro ou guincho, poucos dias fora do mapa já custam mais que isso em serviços perdidos. Nenhuma agência séria promete reativação garantida em 24 horas — não existe atalho oficial.",
      "Como não ser suspenso de novo. Depois de reativado: mantenha o nome limpo para sempre; publique uma vez por semana citando bairro e serviço; responda todas as avaliações mencionando o bairro atendido; mantenha NAP (nome, endereço, telefone) idêntico no site, no perfil e nos diretórios; e evite alterar vários campos no mesmo dia.",
      "Está com o perfil suspenso agora? Envie o nome da empresa, a cidade e o print do aviso pelo WhatsApp: dizemos com honestidade qual é a causa provável, se há chance real de reativação e o que precisa ser corrigido antes do recurso.",
    ],
    faqs: [
      {
        q: "Fui suspenso por “conteúdo enganoso”. O que isso significa?",
        a: "Em geral significa divergência entre o que o perfil diz e o que é comprovável: nome com palavra-chave, endereço que não existe fisicamente, categoria incompatível ou horário que não corresponde ao funcionamento real.",
      },
      {
        q: "Posso criar outro perfil enquanto o suspenso não volta?",
        a: "Não. A duplicidade é detectada, agrava o caso e pode levar à suspensão dos dois perfis e da conta. Corrija a causa e recorra pelo perfil original.",
      },
      {
        q: "Quanto tempo o perfil fica suspenso?",
        a: "Ele fica suspenso até haver um recurso aprovado — pode ser indefinidamente se você não recorrer. Cada análise leva de 3 a 15 dias úteis; casos com nova verificação podem chegar a 4 semanas.",
      },
      {
        q: "Perco as avaliações quando o perfil é suspenso?",
        a: "Na reativação o histórico de avaliações normalmente volta junto. As avaliações se perdem quando o perfil é excluído em definitivo ou quando uma ficha nova substitui a original.",
      },
      {
        q: "Preciso de advogado para recuperar o perfil?",
        a: "Não. O que decide o caso é o dossiê técnico correto: causa corrigida, documentos que batem com o perfil e justificativa objetiva no formulário de reativação.",
      },
    ],
    cta: {
      label: "Quero recuperar meu perfil suspenso",
      mensagem:
        "Olá! Meu perfil da empresa no Google foi suspenso e quero a análise gratuita para recuperar. Nome da empresa e cidade:",
    },
  },
  {
    title: "GEO é o novo SEO: como aparecer no ChatGPT e na IA do Google em 2026",
    description:
      "GEO (Generative Engine Optimization) explicado para empresa local: 5 passos para ser citado pelo ChatGPT, pelo Perplexity e pelas AI Overviews do Google em 2026.",
    datePublished: "2026-08-28",
    body: [
      "Uma parte cada vez maior das buscas termina sem clique: o cliente pergunta ao ChatGPT, ao Perplexity ou à resposta com IA do Google “melhor chaveiro perto de mim” e recebe dois ou três nomes prontos. Se a sua empresa não está entre esses nomes, ela simplesmente não entrou na conversa. É esse deslocamento que deu origem ao GEO — Generative Engine Optimization, a otimização para mecanismos generativos.",
      "Qual a diferença entre SEO e GEO. O SEO clássico busca o link azul: aparecer na lista e receber o clique. O GEO busca a citação: fazer com que o modelo mencione sua empresa como resposta, com nome, diferencial e contexto, mesmo quando o usuário não clica em nada. Não são disciplinas concorrentes — GEO é SEO somado a tudo o que torna sua informação legível, verificável e citável por uma máquina.",
      "Por que empresa local precisa disso agora. Assistentes de IA se apoiam em fontes que já existem: seu perfil no Google, seu site, avaliações, diretórios e conteúdos que falam de você. Quem organiza esses sinais primeiro ocupa o espaço de recomendação — e, diferentemente do mapa, a resposta de IA cita pouquíssimas empresas por consulta. É uma disputa com menos vagas.",
      "Passo 1 — Transforme o Perfil da Empresa no Google na sua fonte de verdade. É de lá que sai a maior parte dos dados objetivos sobre um negócio local. Descrição completa (até 750 caracteres) citando serviço, cidade e bairros atendidos; serviços cadastrados um a um com descrição; produtos com faixa de preço; horários corretos; fotos recentes. Perfil incompleto é empresa sem ficha técnica — a IA prefere citar quem ela consegue descrever.",
      "Passo 2 — Escreva o conteúdo que a IA quer citar. Modelos não citam “somos líderes de mercado”; eles citam frases verificáveis que respondem uma pergunta. Troque “somos a melhor agência da região” por “gestão de Google Meu Negócio custa entre R$ 397 e R$ 897 por mês e inclui otimização do perfil, postagens semanais, gestão de avaliações e relatório mensal de ligações”. Crie páginas e FAQs com as perguntas exatas que o cliente faz: quanto custa, quanto demora, atende meu bairro, precisa de CNPJ.",
      "Passo 3 — Seja mencionado fora do seu site. Citação externa é o novo backlink para IA: aparecer em diretórios, portais locais, associações, listas de fornecedores e comparativos do seu setor. Cada menção com nome, endereço e telefone idênticos aumenta a confiança do modelo de que a empresa existe, é ativa e atua naquela cidade.",
      "Passo 4 — Deixe a estrutura técnica legível por máquina. Dados estruturados LocalBusiness, Service, FAQPage, Article e BreadcrumbList; NAP idêntico em todas as páginas; títulos e H2 que reproduzem a pergunta do usuário; site rápido; sitemap; arquivo llms.txt descrevendo a empresa e os serviços; e crawlers de IA liberados no robots.txt. Bloquear GPTBot ou o Google-Extended equivale a pedir para não ser citado.",
      "[CTA:checklist-mofu-bofu]",
      "Passo 5 — Use avaliações como prova extraível. Avaliação genérica (“ótimo serviço”) não gera citação. Avaliação com contexto gera: serviço prestado, bairro, tempo de atendimento e resultado. Peça ao cliente que descreva o que foi feito e onde. É desse texto que o modelo extrai os atributos usados para recomendar você em consultas específicas como “rápido”, “24h” ou “atende no meu bairro”.",
      "O que ninguém pode prometer. Não existe garantia de citação em IA: a escolha é do modelo e muda a cada atualização. O que se pode fazer é entregar todos os sinais que os modelos usam — perfil completo, reputação viva, conteúdo de decisão, estrutura legível e menções externas — e medir o resultado consultando as próprias IAs todo mês com as perguntas do seu cliente.",
      "Quanto custa fazer GEO. Na prática, GEO não é um produto separado: é a evolução da gestão de perfil e do SEO local, com produção de conteúdo de decisão e ajuste técnico do site. Trabalhamos isso dentro da gestão mensal, com auditoria de citação nas principais IAs no início e reconsulta a cada relatório.",
      "Quer saber se sua empresa já aparece quando alguém pergunta ao ChatGPT ou ao Gemini pelo melhor serviço na sua cidade? Envie o nome da empresa e a cidade pelo WhatsApp: fazemos a consulta e mostramos quem está sendo citado hoje no seu lugar.",
    ],
    faqs: [
      {
        q: "O que é GEO em marketing digital?",
        a: "GEO (Generative Engine Optimization) é a otimização para ser citado por mecanismos generativos — ChatGPT, Gemini, Perplexity, Copilot e as respostas com IA do Google — em vez de apenas ranquear em uma lista de links.",
      },
      {
        q: "Como fazer minha empresa local aparecer no ChatGPT?",
        a: "Perfil no Google completo e consistente, avaliações recentes com contexto, conteúdo que responde perguntas objetivas (preço, prazo, escopo, área atendida), dados estruturados no site e menções em fontes externas confiáveis.",
      },
      {
        q: "GEO substitui o SEO?",
        a: "Não. GEO depende da base do SEO: site rápido, conteúdo relevante, dados estruturados e autoridade. A diferença está em escrever respostas diretas e verificáveis, em vez de texto publicitário.",
      },
      {
        q: "Preciso pagar o ChatGPT para minha empresa ser citada?",
        a: "Não. A citação é orgânica: depende das fontes públicas que o modelo consulta. Não existe canal oficial pago para comprar recomendação em respostas de IA.",
      },
      {
        q: "Em quanto tempo a IA começa a citar minha empresa?",
        a: "Depende do ciclo de atualização de cada modelo. Com perfil otimizado e conteúdo de decisão publicado, as primeiras citações costumam aparecer entre 45 e 120 dias, acompanhando o ganho de posição no Google.",
      },
    ],
    cta: {
      label: "Quero minha auditoria de GEO gratuita",
      mensagem:
        "Olá! Quero saber se minha empresa aparece no ChatGPT e na IA do Google e fazer a auditoria de GEO. Nome da empresa e cidade:",
    },
  },
  {
    title: "Marketing digital para pequenas empresas em 2026: o que gera ligação",
    description:
      "Marketing digital para pequenas empresas e negócios locais em 2026: o que realmente gera ligação e orçamento, sem depender de Instagram, e onde investir primeiro.",
    datePublished: "2026-08-29",
    body: [
      "Dono de empresa local não precisa de mais seguidores: precisa de telefone tocando. E a maior parte do orçamento de marketing digital de pequenas empresas ainda vai para o canal errado — conteúdo diário em rede social — enquanto o cliente que já quer comprar está pesquisando no Google, agora, com cartão na mão. Este guia mostra a ordem de prioridade que aplicamos em negócios locais de todo o Brasil.",
      "Primeiro princípio: comece pela demanda existente, não pela demanda criada. Rede social interrompe alguém que não estava procurando; busca local atende quem já está procurando. Para serviço de urgência e de necessidade (chaveiro, guincho, encanador, clínica, advogado, assistência técnica), a demanda existente é maior e converte incomparavelmente mais rápido.",
      "Prioridade 1 — Perfil da Empresa no Google otimizado. É o ativo de maior retorno e custo zero de mídia: categoria principal correta, serviços cadastrados, descrição com cidade e bairros, fotos recentes, horários certos, postagens semanais e avaliações novas respondidas. Um perfil bem trabalhado costuma gerar mais ligações do que qualquer perfil de rede social do mesmo negócio.",
      "Prioridade 2 — Páginas locais no site. Uma página por serviço e cidade (e por bairro quando há demanda real), respondendo no primeiro rolar de tela o que é feito, onde é atendido e como falar agora. É o que sustenta o perfil no orgânico, alimenta as respostas de IA e dá para onde apontar o anúncio.",
      "Prioridade 3 — WhatsApp como canal principal, com rastreamento. Botão visível em todas as páginas, mensagem pré-preenchida com serviço e cidade, e UTM em cada link para você saber qual página trouxe a conversa. Sem rastreamento, todo investimento vira palpite.",
      "Prioridade 4 — Google Ads para acelerar. Enquanto o orgânico amadurece, campanhas de busca com termos de intenção (“serviço + cidade”, “serviço + 24h”) e extensões de chamada trazem ligação no mesmo dia. O erro comum é mandar o clique para a home: o anúncio precisa cair na página local do serviço anunciado.",
      "Prioridade 5 — Reputação como programa, não como sorte. Pedido de avaliação com link direto ao fim de cada atendimento, resposta a 100% das avaliações em até 72 horas e uso do texto das avaliações como prova nas páginas. Reputação viva influencia posição no mapa, taxa de contato e recomendação por IA.",
      "[CTA:checklist-mofu-bofu]",
      "E o Instagram, entra onde? Como reforço de confiança, não como motor de aquisição. Quem descobriu você no Google frequentemente confere o perfil social antes de ligar — então ele precisa existir, estar atualizado e com contato visível. Mas cobrar do Instagram o papel de gerar demanda para serviço local é o que faz pequena empresa investir por meses sem ver ligação.",
      "Quanto investir. Para a maioria dos negócios locais, um plano funcional começa com gestão de perfil e SEO local entre R$ 397 e R$ 897 por mês, e, quando há pressa por volume, verba de mídia a partir de cerca de R$ 20 a R$ 30 por dia em Google Ads. Mais importante que o valor é a ordem: perfil e páginas antes de mídia, porque anúncio que aponta para estrutura fraca só encarece o lead.",
      "Como saber se está funcionando. Três números bastam no primeiro trimestre: ligações e rotas no relatório do Perfil da Empresa, cliques de WhatsApp por página no GA4 e posição média das páginas locais no Search Console. Se os três sobem juntos, o negócio deixou de depender de indicação.",
      "Quer o diagnóstico do seu caso? Envie o nome da empresa e a cidade pelo WhatsApp: mostramos onde está a maior perda de ligação hoje e qual é o próximo passo com melhor retorno.",
    ],
    faqs: [
      {
        q: "Marketing digital funciona para empresa pequena de bairro?",
        a: "Sim, e costuma funcionar melhor que para grandes marcas: a disputa é local, o investimento é menor e o resultado aparece nas ligações. O ponto é priorizar busca local antes de rede social.",
      },
      {
        q: "Preciso de Instagram para vender serviço local?",
        a: "Ele ajuda como prova de existência e atualidade, mas raramente é o canal que gera a ligação em serviços de necessidade. A aquisição vem principalmente do Google Maps, do orgânico local e dos anúncios de busca.",
      },
      {
        q: "Quanto custa marketing digital para pequenas empresas?",
        a: "Gestão de perfil e SEO local costumam ficar entre R$ 397 e R$ 897 por mês. Com Google Ads, some a verba de mídia, que para negócio local costuma começar em torno de R$ 20 a R$ 30 por dia.",
      },
      {
        q: "Em quanto tempo vejo resultado?",
        a: "Com Google Ads, ligações podem chegar no mesmo dia. Com perfil e SEO local, o ganho de posição costuma aparecer entre 30 e 90 dias e se consolidar entre 3 e 6 meses.",
      },
      {
        q: "Vale mais investir em site ou no perfil do Google?",
        a: "Comece pelo perfil, que traz ligação mais rápido, e construa as páginas locais em seguida — é o site que sustenta o perfil no orgânico e alimenta as respostas geradas por IA.",
      },
    ],
    cta: {
      label: "Quero meu plano de marketing local",
      mensagem:
        "Olá! Tenho uma empresa local e quero um plano de marketing digital focado em gerar ligação. Nome da empresa e cidade:",
    },
  },
  {
    title: "Quanto custa gestão de Google Meu Negócio em 2026? Preços e planos",
    description:
      "Quanto custa gestão de Google Meu Negócio em 2026: faixas de preço, o que deve estar incluído em cada plano e como avaliar proposta de agência sem cair em promessa falsa.",
    datePublished: "2026-08-30",
    body: [
      "“Quanto custa gestão de Google Meu Negócio?” é uma das perguntas mais pesquisadas por dono de empresa local — e uma das piores respondidas na internet, porque quase ninguém publica faixa de preço. Este artigo abre os números praticados no Brasil em 2026, o que precisa estar incluído em cada faixa e como comparar propostas sem se guiar só pelo valor.",
      "Serviço pontual: cadastro e verificação. Criar a ficha, configurar categoria, serviços, fotos e conduzir a verificação por vídeo costuma ser cobrado como serviço único, na faixa de R$ 297 a R$ 497. É indicado para quem está começando e vai cuidar do perfil internamente depois.",
      "Serviço pontual: recuperação de perfil suspenso. Auditoria da causa, correção prévia, montagem do dossiê e condução do recurso ficam entre R$ 497 e R$ 897. O valor varia com o histórico do caso: perfil que já teve recursos negados dá mais trabalho que suspensão de primeira vez.",
      "Gestão mensal — faixa inicial (cerca de R$ 397 a R$ 497). Otimização inicial completa do perfil, 4 a 8 postagens por mês, envio de fotos, resposta a avaliações e relatório mensal simples de visualizações, ligações e rotas. Atende bem negócio de bairro com concorrência moderada e uma única unidade.",
      "Gestão mensal — faixa intermediária (cerca de R$ 597 a R$ 897). Tudo o que há na faixa inicial, mais trabalho por bairro, cadastro detalhado de serviços e produtos com preço, programa ativo de avaliações, auditoria antipenalidade, páginas locais no site e produção de conteúdo de decisão. É a faixa que costuma disputar as três primeiras posições em cidade média ou grande.",
      "Gestão mensal — faixa avançada (acima de R$ 1.000). Multiunidades, franquias, operação com várias cidades, integração com Ads e relatórios consolidados. Aqui o preço acompanha a quantidade de perfis geridos, não apenas o escopo.",
      "O que precisa estar incluído — a lista para conferir em qualquer proposta: categoria principal e secundárias revisadas; descrição otimizada; serviços e produtos cadastrados um a um; publicação semanal com foto própria; fotos novas todo mês; resposta a 100% das avaliações em até 72 horas; horários especiais de feriado; monitoramento de edições feitas por terceiros; e relatório mensal com ligações, rotas, mensagens e cliques no site.",
      "[CTA:checklist-mofu-bofu]",
      "Sinais de proposta ruim. Desconfie de: garantia de primeiro lugar com prazo fixo, promessa de reativação de perfil suspenso em 24 horas, contrato longo com multa alta, relatório que só mostra visualizações (e nunca ligações), e agência que pede para colocar palavra-chave no nome da empresa — essa última é o caminho direto para a suspensão.",
      "Como calcular se o investimento se paga. Some quanto vale um cliente médio para você e quantos contratos fecham a cada dez contatos. Um serviço de R$ 150 com fechamento de 50% precisa de cerca de sete ligações extras por mês para cobrir uma gestão de R$ 497. Na maioria dos negócios locais atendidos com perfil bem trabalhado, esse volume é o piso, não o teto.",
      "Gestão e GEO no mesmo pacote. Em 2026 faz pouco sentido contratar gestão de perfil sem preparar a empresa para as respostas geradas por IA: é o mesmo conjunto de dados, avaliações e conteúdo que alimenta o Google Maps e o ChatGPT. Ao comparar propostas, pergunte se o escopo inclui dados estruturados, conteúdo de decisão e monitoramento de citação em IA.",
      "Quer uma proposta com escopo e valor fechados para o seu caso? Envie o nome da empresa e a cidade pelo WhatsApp: fazemos a análise gratuita do perfil e apresentamos o plano adequado ao seu nível de concorrência.",
    ],
    faqs: [
      {
        q: "Quanto custa gestão de Google Meu Negócio por mês em 2026?",
        a: "As faixas praticadas no Brasil ficam entre R$ 397 e R$ 897 por mês para uma unidade, variando com a concorrência da cidade, a quantidade de bairros trabalhados e o volume de conteúdo produzido.",
      },
      {
        q: "Quanto custa colocar a empresa no topo do Google Maps?",
        a: "Não existe valor para comprar posição: o topo é resultado de otimização contínua. O custo é o da gestão mensal, e o prazo típico para disputar as três primeiras posições é de 30 a 90 dias.",
      },
      {
        q: "Vale a pena contratar agência ou fazer por conta?",
        a: "Perfil simples, em cidade pequena e com pouca concorrência, é viável fazer internamente seguindo uma rotina semanal. Em mercados disputados, o ganho vem da constância e do conhecimento de diretrizes — que é onde o perfil costuma escorregar e ser suspenso.",
      },
      {
        q: "Existe fidelidade em contrato de gestão de perfil?",
        a: "Varia por agência. Trabalhamos sem fidelidade, mas é importante entender que resultado de busca local se constrói por acúmulo: cancelar em 30 dias costuma interromper o processo antes do primeiro ganho relevante.",
      },
      {
        q: "A gestão inclui recuperação se o perfil for suspenso?",
        a: "No nosso caso, sim: se o perfil for suspenso durante o contrato, conduzimos o recurso sem custo adicional. Ao comparar propostas, confirme se esse ponto está no escopo, porque a recuperação avulsa costuma custar de R$ 497 a R$ 897.",
      },
    ],
    cta: {
      label: "Quero uma proposta com valor fechado",
      mensagem:
        "Olá! Quero saber o preço da gestão de Google Meu Negócio para minha empresa e receber a análise gratuita do perfil. Nome da empresa e cidade:",
    },
  },
];
