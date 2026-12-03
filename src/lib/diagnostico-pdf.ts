import { BRAND, CONTACT_EMAIL, WA_PHONE } from "@/data/site";

export type DadosDiagnostico = {
  nome: string;
  empresa: string;
  cidade: string;
  segmento: string;
  whatsapp: string;
  email?: string;
  site?: string;
  mensagem?: string;
};

const OPORTUNIDADES = (d: DadosDiagnostico) => [
  {
    titulo: "1. Perfil do Google Meu Negócio otimizado para a busca local",
    itens: [
      `Categoria principal alinhada ao termo que o cliente digita em ${d.cidade} (ex.: "${d.segmento} em ${d.cidade}").`,
      "Categorias secundárias, serviços e produtos preenchidos com descrição própria (não copiada).",
      "Endereço, horário e área de atendimento consistentes com o site e com as redes sociais.",
      "Mínimo de 20 fotos reais (fachada, equipe, interior, trabalho executado) e atualização mensal.",
    ],
  },
  {
    titulo: "2. Avaliações: volume, frequência e resposta",
    itens: [
      "Meta prática: 4 a 8 avaliações novas por mês, com fluxo automatizado por WhatsApp após o atendimento.",
      "Responder 100% das avaliações em até 48h, citando o serviço e a cidade de forma natural.",
      "Nunca comprar avaliações: é o principal gatilho de suspensão do perfil.",
    ],
  },
  {
    titulo: "3. Conteúdo local que sustenta o ranqueamento",
    itens: [
      `Página específica de "${d.segmento} em ${d.cidade}" com prova social, mapa e chamada direta ao WhatsApp.`,
      "Páginas por bairro/região atendida para capturar buscas de cauda longa.",
      "Publicações (posts) semanais no perfil do Google com oferta e link rastreado.",
    ],
  },
  {
    titulo: "4. SEO para IA (Gemini, ChatGPT, Perplexity e AI Overviews)",
    itens: [
      "Dados estruturados LocalBusiness, FAQPage e BreadcrumbList coerentes em todas as páginas.",
      "Texto em formato de pergunta e resposta objetiva: é assim que as IAs extraem a recomendação.",
      "Presença consistente de nome, endereço e telefone (NAP) em diretórios confiáveis.",
      "Arquivo llms.txt e robots.txt liberando explicitamente os robôs de IA.",
    ],
  },
  {
    titulo: "5. Conversão e medição",
    itens: [
      "Botão de WhatsApp com mensagem pré-preenchida por página, cidade e serviço.",
      "GA4 com eventos de clique no WhatsApp, envio de formulário e conversão por cidade.",
      "Acompanhamento mensal de impressões, cliques, ligações e rotas no perfil do Google.",
    ],
  },
];

const PLANO = [
  "Semana 1: auditoria completa do perfil, correção de categorias, serviços, fotos e horários.",
  "Semana 2: publicação da página local otimizada + dados estruturados + rastreamento de conversão.",
  "Semana 3: ativação do fluxo de avaliações e primeiras publicações semanais no perfil.",
  "Semana 4: leitura de dados (Search Console + GA4 + insights do perfil) e ajuste de rota.",
];

export async function gerarDiagnosticoPdf(d: DadosDiagnostico) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });

  const largura = doc.internal.pageSize.getWidth();
  const altura = doc.internal.pageSize.getHeight();
  const margem = 48;
  const util = largura - margem * 2;
  let y = 0;

  const novaPagina = () => {
    doc.addPage();
    y = margem;
  };
  const espaco = (n: number) => {
    if (y + n > altura - margem) novaPagina();
  };

  const paragrafo = (texto: string, tamanho: number, cor: [number, number, number], estilo = "normal", recuo = 0) => {
    doc.setFont("helvetica", estilo);
    doc.setFontSize(tamanho);
    doc.setTextColor(...cor);
    const linhas = doc.splitTextToSize(texto, util - recuo) as string[];
    for (const linha of linhas) {
      espaco(tamanho + 6);
      doc.text(linha, margem + recuo, y);
      y += tamanho + 4;
    }
  };

  // Capa
  doc.setFillColor(10, 10, 10);
  doc.rect(0, 0, largura, 190, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(0, 255, 136);
  doc.text(BRAND.toUpperCase(), margem, 68);
  doc.setFontSize(24);
  doc.setTextColor(255, 255, 255);
  doc.text("Diagnóstico Gratuito", margem, 104);
  doc.text("de SEO Local e SEO para IA", margem, 132);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(200, 200, 200);
  doc.text(`${d.empresa} — ${d.cidade}`, margem, 160);

  y = 230;
  paragrafo(`Preparado para: ${d.nome}`, 11, [60, 60, 60]);
  paragrafo(`Segmento: ${d.segmento}`, 11, [60, 60, 60]);
  paragrafo(`WhatsApp: ${d.whatsapp}${d.email ? `  |  E-mail: ${d.email}` : ""}`, 11, [60, 60, 60]);
  if (d.site) paragrafo(`Site/perfil informado: ${d.site}`, 11, [60, 60, 60]);
  paragrafo(`Data: ${new Date().toLocaleDateString("pt-BR")}`, 11, [60, 60, 60]);
  y += 10;

  paragrafo(
    `Este documento reúne as principais oportunidades que encontramos com mais frequência em empresas de ${d.segmento} na região de ${d.cidade}, e as recomendações práticas para a sua empresa ser encontrada no Google Maps e recomendada pelos assistentes de IA (Gemini, ChatGPT, Perplexity e AI Overviews).`,
    11.5,
    [30, 30, 30],
  );
  y += 8;

  if (d.mensagem) {
    paragrafo("Objetivo informado por você", 13, [0, 0, 0], "bold");
    paragrafo(d.mensagem, 11, [50, 50, 50]);
    y += 6;
  }

  paragrafo("Principais oportunidades e recomendações", 15, [0, 0, 0], "bold");
  y += 4;

  for (const bloco of OPORTUNIDADES(d)) {
    espaco(70);
    paragrafo(bloco.titulo, 12.5, [12, 90, 55], "bold");
    for (const item of bloco.itens) paragrafo(`•  ${item}`, 11, [45, 45, 45], "normal", 12);
    y += 8;
  }

  espaco(120);
  paragrafo("Plano dos primeiros 30 dias", 15, [0, 0, 0], "bold");
  y += 4;
  for (const passo of PLANO) paragrafo(`•  ${passo}`, 11, [45, 45, 45], "normal", 12);

  y += 14;
  espaco(90);
  paragrafo("Próximo passo", 15, [0, 0, 0], "bold");
  paragrafo(
    `Fale com um especialista da ${BRAND} pelo WhatsApp +${WA_PHONE} ou por ${CONTACT_EMAIL} e receba a análise ao vivo do seu perfil, com o que priorizar primeiro em ${d.cidade}.`,
    11.5,
    [30, 30, 30],
  );

  // Rodapé em todas as páginas
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i += 1) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(130, 130, 130);
    doc.text(`${BRAND} — diagnóstico gratuito · página ${i} de ${total}`, margem, altura - 24);
  }

  const arquivo = `diagnostico-${d.empresa}-${d.cidade}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  doc.save(`${arquivo || "diagnostico"}.pdf`);
}
