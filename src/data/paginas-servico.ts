import type { PaginaServicoProps } from "@/components/PaginaServico";
import { clampTitle } from "@/lib/seo";

/** Metadados de SEO de cada página de serviço. */
export type MetaServico = { title: string; description: string };

/* ---------------- 1. Gestão de Google Meu Negócio ---------------- */

export function gestaoMeta(local: string): MetaServico {
  return {
    title: clampTitle(`Gestão Google Meu Negócio em ${local}`, "Topo do Maps"),
    description: `Especialistas em Gestão Google Meu Negócio em ${local}. Otimização completa do perfil, SEO Local, gestão de avaliações e recuperação de perfil suspenso. Análise gratuita em 5 minutos.`,
  };
}

export function gestaoProps(local: string, breadcrumbs: { label: string; to?: string }[]): PaginaServicoProps {
  return {
    eyebrow: `Google Meu Negócio · ${local}`,
    h1: `Gestão Google Meu Negócio em ${local}: sua empresa em 1º no Maps em 30 dias`,
    destaque: `Domine ${local} no Google Maps.`,
    intro: `Cuidamos do seu perfil no Google Meu Negócio de ponta a ponta em ${local}: categorias, serviços com palavras-chave, fotos geotagueadas, postagens semanais, avaliações e relatório de ligações e rotas. Atendimento 100% online, direto com quem executa.`,
    local,
    tipo: "servico_gmn",
    breadcrumbs,
    blocos: [
      {
        titulo: "87% das pessoas pesquisam no Google antes de comprar",
        texto: `Quando alguém busca o seu serviço em ${local}, o Google mostra três empresas no topo do mapa. Se o seu perfil está incompleto, sem fotos recentes, com categoria errada ou sem avaliações novas, quem aparece — e recebe a ligação — é o concorrente ao lado.`,
      },
      {
        titulo: `O que fazemos no seu perfil em ${local}`,
        itens: [
          "Fotos e vídeos geotagueados de fachada, interior, equipe e antes/depois",
          "Categoria principal e secundárias alinhadas ao serviço que você quer vender",
          "Serviços e produtos cadastrados com as palavras-chave que o cliente pesquisa",
          "Postagens semanais de oferta, novidade e evento",
          "Gestão de avaliações: fluxo de coleta com QR code e resposta em 100% dos comentários",
          "Perguntas e respostas (Q&A) populadas antes que terceiros ocupem o espaço",
          "Área de atendimento, horários especiais e atributos completos",
          "Relatório mensal de ligações, pedidos de rota, cliques e mensagens no WhatsApp",
        ],
      },
      {
        titulo: "Prova: nosso próprio perfil no Google",
        texto: `Antes de contratar, confira nosso perfil no Google Empresa e o mapa no fim desta página. É o mesmo padrão de execução que aplicamos no seu perfil em ${local}.`,
      },
    ],
    casos: [
      {
        titulo: "Chaveiro com perfil suspenso",
        texto: "Perfil suspenso após denúncia de concorrente: dossiê documental, correção de nome e categoria, recurso técnico e reconstrução do posicionamento no mapa.",
      },
      {
        titulo: "Clínica invisível na busca",
        texto: "Perfil completo mas fora das buscas por especialidade: categorias e serviços refeitos, postagens semanais e fluxo de avaliações na recepção.",
      },
      {
        titulo: "Diarista sem agenda",
        texto: "Área de atendimento configurada sem expor endereço, site rápido com WhatsApp pronto e perfil disputando as buscas de bairro.",
      },
    ],
    faq: [
      {
        q: `Quanto tempo leva para minha empresa aparecer no topo do Maps em ${local}?`,
        a: "Com o perfil ativo e as otimizações aplicadas, os primeiros ganhos de posição aparecem entre 30 e 60 dias. Buscas muito disputadas na cidade podem levar mais tempo e costumam ser apoiadas por Google Ads local desde o primeiro dia.",
      },
      {
        q: "Meu perfil foi suspenso. Vocês recuperam?",
        a: "Sim. Fazemos o diagnóstico do motivo real da suspensão, reunimos as comprovações exigidas pelo Google (CNPJ, comprovante de endereço, fotos da fachada), enviamos o recurso técnico e acompanhamos até a decisão.",
      },
      {
        q: `Vocês atendem só ${local}?`,
        a: "Não. A sede é em Campinas - SP e o atendimento é 100% online, então trabalhamos com empresas de qualquer cidade do Brasil com o mesmo padrão de execução.",
      },
      {
        q: "Quanto custa a gestão do Google Meu Negócio?",
        a: "O investimento depende do serviço e do nível de concorrência da sua região. Enviamos o valor no WhatsApp após a análise gratuita do seu perfil — sem compromisso e sem fidelidade.",
      },
      {
        q: "Preciso dar acesso ao meu perfil?",
        a: "Sim, um acesso de gerente no Google Business Profile. A propriedade do perfil continua sendo 100% sua e você pode remover o acesso quando quiser.",
      },
    ],
    ctaLabel: "Análise gratuita em 5 min",
    ctaMensagem: `Olá! Quero a análise gratuita da gestão do meu Google Meu Negócio em ${local}.`,
    formTitulo: `Peça a análise gratuita do seu perfil em ${local}`,
  };
}

/* ---------------- 2. Recuperar perfil suspenso ---------------- */

export function suspensoMeta(local: string): MetaServico {
  return {
    title: clampTitle(`Recuperar Perfil Google Suspenso em ${local}`, "48h"),
    description: `Perfil Google Meu Negócio suspenso em ${local}? Especialistas em reativação de perfil suspenso: diagnóstico, recurso técnico e reconstrução do posicionamento. Chaveiro, guincho, clínica e prestadores de serviço.`,
  };
}

export function suspensoProps(local: string, breadcrumbs: { label: string; to?: string }[]): PaginaServicoProps {
  return {
    eyebrow: "Reativação de perfil suspenso",
    h1: "Seu perfil Google foi suspenso? Reativamos em até 48h",
    destaque: "PERFIL SUSPENSO = 0 LIGAÇÕES POR DIA.",
    tom: "vermelho",
    intro: `Perfil suspenso significa desaparecer do Google Maps e da busca local em ${local} de um dia para o outro. Fazemos o diagnóstico do motivo real, montamos o recurso técnico com as comprovações que o Google exige e reconstruímos o posicionamento depois da reativação.`,
    local,
    tipo: "servico_suspenso",
    breadcrumbs,
    blocos: [
      {
        titulo: "Como está seu perfil hoje x como ele volta",
        texto: "Suspenso: sem aparecer no mapa, sem ligações, sem pedidos de rota e com as avaliações fora do ar. Reativado: perfil de volta na busca, avaliações restauradas, ligações e rotas voltando a cair no mesmo dia. É esse antes e depois que mostramos na análise gratuita.",
      },
      {
        titulo: "Por que o Google suspende um perfil",
        itens: [
          "Nome do perfil inflado com palavra-chave (ex.: “Chaveiro 24h Barato em ” + cidade)",
          "Endereço duplicado, virtual, residencial não permitido ou coworking compartilhado",
          "Categoria errada ou incompatível com o serviço realmente prestado",
          "Alterações em massa no perfil em pouco tempo (nome, endereço e telefone juntos)",
          "Denúncia de concorrente em nichos de alto risco (chaveiro, guincho, desentupidora)",
          "Avaliações compradas ou vindas de contas suspeitas",
        ],
      },
      {
        titulo: "Nosso método de reativação em 3 passos",
        numerado: true,
        itens: [
          "Diagnóstico: auditoria do histórico de edições e do perfil para achar a causa real da suspensão — sem chute.",
          "Recurso técnico: dossiê com CNPJ, comprovante de endereço, fotos de fachada e documentação, enviado no formulário de reinstatement e acompanhado até a decisão.",
          "Reconstrução: nome, categoria, serviços, fotos, avaliações e postagens corrigidos conforme as diretrizes para o perfil não cair de novo.",
        ],
      },
      {
        titulo: "Nichos que mais atendemos nessa emergência",
        texto: "Chaveiro, guincho e reboque, desentupidora, assistência técnica, clínicas e prestadores com área de atendimento — os segmentos em que a denúncia de concorrente é rotina e cada dia fora do ar custa faturamento.",
      },
    ],
    faq: [
      {
        q: "Em quanto tempo meu perfil volta?",
        a: "Quando a documentação está completa, o Google costuma responder o recurso entre 48 horas e alguns dias úteis. Casos com endereço irregular ou reincidência podem exigir mais de um envio — acompanhamos até a decisão final.",
      },
      {
        q: "Meu perfil foi suspenso mais de uma vez. Ainda tem solução?",
        a: "Na maioria dos casos, sim. Reincidência quase sempre vem de uma causa que nunca foi corrigida (nome com palavra-chave ou endereço não elegível). Corrigimos a causa antes de enviar um novo recurso.",
      },
      {
        q: "Perco minhas avaliações?",
        a: "Não. As avaliações ficam ocultas enquanto o perfil está suspenso e voltam junto com a reativação.",
      },
      {
        q: `Vocês atendem fora de ${local}?`,
        a: "Sim. O processo é 100% online (sede em Campinas - SP) e atendemos empresas de todo o Brasil.",
      },
      {
        q: "E se o Google negar o recurso?",
        a: "Analisamos o motivo da negativa, ajustamos a documentação ou os dados do perfil e reenviamos. Em último caso, orientamos a criação correta de um novo perfil elegível.",
      },
    ],
    ctaLabel: "Recuperar meu perfil agora",
    ctaMensagem: `Olá! Meu perfil do Google Meu Negócio está suspenso em ${local} e preciso reativar com urgência.`,
    formTitulo: "Quero recuperar meu perfil suspenso",
  };
}

/* ---------------- 3. Site para diarista + Google Meu Negócio ---------------- */

export function diaristaMeta(local: string): MetaServico {
  return {
    title: clampTitle(`Site para Diarista em ${local} + Google`, "Agenda Lotada"),
    description: `Site para diarista em ${local} com gestão de Google Meu Negócio: saia do anonimato, domine sua região e lote a agenda. Botão de WhatsApp com mensagem pronta, galeria antes/depois e mapa da área de atendimento.`,
  };
}

export function diaristaProps(local: string, breadcrumbs: { label: string; to?: string }[]): PaginaServicoProps {
  return {
    eyebrow: "Site + Google Meu Negócio para diaristas",
    h1: `Site para diarista que coloca você em 1º no Google na sua região de ${local}`,
    destaque: `“Diarista perto de mim”: 12.100 buscas por mês no Brasil — e em ${local} elas estão sem resposta.`,
    intro: `Pacote completo para diaristas e serviços de limpeza: site rápido e otimizado + perfil no Google Meu Negócio configurado para a sua área de atendimento em ${local}. O cliente pesquisa, te encontra no mapa e cai direto no seu WhatsApp com a mensagem pronta.`,
    local,
    nicho: "diarista",
    tipo: "servico_diarista",
    breadcrumbs,
    blocos: [
      {
        titulo: "Antes e depois de quem sai do anonimato",
        texto: "Antes: só indicação de boca a boca, semanas com dois ou três serviços e nenhuma presença no Google. Depois: perfil aparecendo nas buscas por bairro, site com prova visual do trabalho e agenda preenchida por quem já procurava diarista na região.",
      },
      {
        titulo: "O que vem no seu site",
        itens: [
          "Botão de WhatsApp com mensagem pronta (serviço, bairro e disponibilidade já preenchidos)",
          "Galeria antes/depois das faxinas para provar a qualidade do serviço",
          "Avaliações reais de clientes em destaque",
          "Mapa com a área de atendimento e os bairros que você cobre",
          "Tabela de serviços (faxina comum, pesada, pós-obra, passar roupa) sem expor preço quando você não quiser",
          "Carregamento rápido no celular e página pronta para o Google indexar",
        ],
      },
      {
        titulo: "Integração site + Google Empresa",
        texto: `Site otimizado e perfil no Google trabalhando juntos é o que faz você dominar buscas como “diarista perto de mim”, “diarista em ${local}” e “faxineira no meu bairro”. O perfil traz o cliente do mapa; o site converte a visita em conversa no WhatsApp.`,
      },
      {
        titulo: "Prova",
        texto: "De 2 para 6 faxinas por semana é o tipo de virada que buscamos: presença no mapa, prova visual do trabalho e contato sem atrito. Na análise gratuita mostramos quantas buscas existem na sua região antes de você investir.",
      },
    ],
    casos: [
      {
        titulo: "Diarista autônoma",
        texto: "Perfil com área de atendimento (sem expor endereço residencial), site com galeria antes/depois e fluxo de avaliação após cada faxina.",
      },
      {
        titulo: "Serviço de limpeza pós-obra",
        texto: "Serviços cadastrados com as palavras-chave do nicho e postagens semanais mostrando obras entregues.",
      },
      {
        titulo: "Equipe de faxina com 2 profissionais",
        texto: "Agenda organizada por bairro, WhatsApp com mensagem pronta por tipo de serviço e relatório mensal de contatos.",
      },
    ],
    faq: [
      {
        q: "Preciso ter CNPJ para ter perfil no Google?",
        a: "Não. Profissional autônomo pode criar perfil com área de atendimento, sem exibir o endereço residencial. Configuramos exatamente dessa forma para proteger sua privacidade.",
      },
      {
        q: "Em quanto tempo minha agenda começa a encher?",
        a: "O site fica pronto em poucos dias e o perfil no Google costuma ganhar posição entre 30 e 60 dias. O volume depende do tamanho da sua região e da concorrência local.",
      },
      {
        q: `Funciona para atender vários bairros de ${local}?`,
        a: "Sim. Cadastramos a área de atendimento com todos os bairros que você cobre e criamos conteúdo específico para os principais deles.",
      },
      {
        q: "Eu mesma consigo atualizar o site depois?",
        a: "Sim. Fotos, serviços e avaliações são atualizados sob demanda por nós, e você acompanha tudo pelo WhatsApp — sem precisar mexer em código.",
      },
      {
        q: "Serve para outros serviços além de faxina?",
        a: "Serve. O mesmo pacote atende cuidadora, passadeira, jardineiro, piscineiro e outros prestadores que atendem na casa do cliente.",
      },
    ],
    ctaLabel: "Quero meu site como o da ML",
    ctaMensagem: `Olá! Quero um site de diarista + Google Meu Negócio para atender em ${local}.`,
    formTitulo: `Quero lotar minha agenda em ${local}`,
  };
}

/* ---------------- 4. Perfil suspenso (versão por nicho) ---------------- */

export function perfilSuspensoMeta(local: string): MetaServico {
  return {
    title: "Meu Perfil Foi Suspenso no Google? Como Recuperar",
    description: `Perfil do Google Meu Negócio suspenso em ${local}? Veja os 3 motivos mais comuns de suspensão e o método de recurso que usamos para reativar perfis de chaveiro, guincho, advogado e prestadores de serviço.`,
  };
}

/* ---------------- 5. Colocar empresa no Google Maps ---------------- */

export function mapsMeta(local: string): MetaServico {
  return {
    title: clampTitle(`Como Colocar Empresa no Google Maps em 48h`, "Verificada"),
    description: `Como colocar sua empresa no Google Maps em 48h e verificada em ${local}: criação do perfil, verificação por vídeo, categorias corretas e otimização para aparecer nas buscas "perto de mim".`,
  };
}

export function mapsProps(
  local: string,
  breadcrumbs: { label: string; to?: string }[],
): PaginaServicoProps {
  return {
    eyebrow: `Cadastro no Google Maps · ${local}`,
    h1: `Como colocar sua empresa no Google Maps em 48h — verificada e aparecendo em ${local}`,
    destaque: "Empresa fora do Maps é empresa que o cliente não encontra.",
    intro: `Criamos e verificamos o perfil da sua empresa no Google Maps em ${local}: cadastro correto desde o primeiro clique, verificação por vídeo aprovada na primeira tentativa, categorias e serviços com as palavras-chave que o cliente pesquisa. Em até 48h seu negócio começa a aparecer no mapa.`,
    local,
    tipo: "servico_maps",
    breadcrumbs,
    blocos: [
      {
        titulo: "Por que a verificação é o passo que mais trava empresas",
        texto: `A maioria dos cadastros em ${local} para na verificação: vídeo gravado fora das exigências do Google, endereço não elegível, nome com palavra-chave ou dados divergentes do CNPJ. Cada tentativa reprovada aumenta o risco de suspensão antes mesmo do perfil ir ao ar.`,
      },
      {
        titulo: "Passo a passo que executamos para você",
        numerado: true,
        itens: [
          "Checagem de elegibilidade: endereço, tipo de negócio (com ou sem atendimento no local) e dados do CNPJ/MEI.",
          "Criação do perfil com nome exatamente como na fachada e nos documentos — sem palavra-chave forçada.",
          "Roteiro da verificação por vídeo: fachada, entrada, equipamentos, documento e área de trabalho na sequência que o Google exige.",
          "Envio da verificação e acompanhamento até a aprovação (normalmente em até 48h úteis).",
          "Cadastro de categorias, serviços, horários, atributos, área de atendimento e link do WhatsApp.",
          "Publicação das primeiras fotos geotagueadas e das postagens iniciais para ativar o perfil.",
          "Fluxo de primeiras avaliações com QR code para o perfil sair do zero e ganhar posição.",
        ],
      },
      {
        titulo: "Erros que colocam o perfil novo em risco",
        itens: [
          "Nome inflado com palavra-chave e cidade",
          "Endereço residencial exibido quando o negócio é de atendimento no cliente",
          "Caixa postal, coworking ou endereço virtual como sede",
          "Telefone diferente do usado nos documentos e no site",
          "Categoria genérica que não descreve o serviço vendido",
          "Perfil criado e abandonado sem fotos, posts nem avaliações",
        ],
      },
      {
        titulo: `Depois do cadastro: aparecer nas buscas de ${local}`,
        texto: `Estar no Maps é o começo. Para aparecer nas buscas "perto de mim" em ${local} o perfil precisa de constância: postagens semanais, avaliações novas, respostas rápidas e serviços descritos com as palavras que o cliente digita. É exatamente o que a gestão mensal faz depois da verificação.`,
      },
    ],
    casos: [
      {
        titulo: "Prestador sem endereço comercial",
        texto: "Perfil criado com área de atendimento, sem expor o endereço residencial, verificado por vídeo na primeira tentativa.",
      },
      {
        titulo: "Loja recém-inaugurada",
        texto: "Cadastro completo antes da abertura, fotos de fachada e primeiras avaliações no mês de estreia.",
      },
      {
        titulo: "Empresa com cadastro reprovado",
        texto: "Verificação reprovada duas vezes: dados alinhados ao CNPJ, novo roteiro de vídeo e aprovação em 48h.",
      },
    ],
    faq: [
      {
        q: "Colocar empresa no Google Maps é gratuito?",
        a: "Criar o perfil no Google é gratuito. O que cobramos é a execução técnica: cadastro correto, aprovação da verificação e otimização para o perfil realmente aparecer nas buscas.",
      },
      {
        q: "Em quanto tempo minha empresa aparece no mapa?",
        a: "Com a documentação em mãos, a verificação por vídeo costuma ser aprovada em até 48h úteis e o perfil passa a aparecer logo depois. Ganhar posição nas buscas mais disputadas leva de 30 a 60 dias.",
      },
      {
        q: "Preciso de CNPJ?",
        a: "Não necessariamente. Autônomos podem ter perfil com área de atendimento. Ter CNPJ ou MEI facilita a verificação e reduz o risco de suspensão.",
      },
      {
        q: "Trabalho em casa. Posso cadastrar no Maps?",
        a: "Sim. Configuramos o perfil como negócio de atendimento no endereço do cliente, então seu endereço residencial não fica visível para o público.",
      },
      {
        q: `Vocês fazem esse cadastro em ${local}?`,
        a: "Sim. O processo é 100% online (sede em Campinas - SP) e atendemos empresas de qualquer cidade do Brasil.",
      },
    ],
    ctaLabel: "Quero minha empresa no Maps em 48h",
    ctaMensagem: `Olá! Quero colocar minha empresa no Google Maps em ${local}, verificada e aparecendo nas buscas.`,
    formTitulo: `Cadastrar minha empresa no Google Maps em ${local}`,
  };
}
