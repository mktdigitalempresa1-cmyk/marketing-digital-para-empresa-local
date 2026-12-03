import estados from "./estados.json";
import { POSTS_2026 } from "./posts-2026";

export const BASE_URL = "https://marketing-digitalparaempresalocal.vercel.app";
export const WA_PHONE = "5511986480870";
export const CONTACT_EMAIL = "contato@mktdigitalparaempresalocal.com.br";
export const OG_IMAGE = `${BASE_URL}/og-image.jpg`;

export const BRAND = "MKT Digital Para Empresa Local";

export type Estado = { sigla: string; nome: string; slug: string; regiao: string };
export type Cidade = { nome: string; uf: string; slug: string };

export const ESTADOS = estados as Estado[];

/** Total de municípios cobertos (constante leve, evita carregar cidades.json). */
export const TOTAL_CIDADES = 5571;

export const estadoBySlug = (slug: string) =>
  ESTADOS.find((e) => e.slug === slug || e.sigla.toLowerCase() === slug.toLowerCase());


/** Parâmetros de rastreamento anexados aos links de WhatsApp. */
export type WaUtm = {
  /** Seção/botão de origem do clique. Ex.: "header", "cta_final", "checklist_gmb". */
  secao?: string;
  /** Tipo de página local: estado, cidade, bairro, nicho, blog, home. */
  tipo?: string;
  /** Caminho da página (slug/URL) que gerou o clique. */
  pagina?: string;
  /** Campanha; padrão "local_seo". */
  campanha?: string;
  /** Título do artigo/página de origem (aparece na mensagem). */
  titulo?: string;
  /** Âncora/seção da página (ex.: "#diagnostico"). */
  ancora?: string;
  /** Cidade/estado/bairro do lead (aparece na mensagem). */
  local?: string;
  /** Segmento/nicho do lead (aparece na mensagem). */
  nicho?: string;
};

export const UTM_SOURCE = "site";
export const UTM_MEDIUM = "whatsapp";

/** Monta o bloco de UTMs padrão do projeto. */
export function waUtmParams(utm: WaUtm = {}) {
  const params: Record<string, string> = {
    utm_source: UTM_SOURCE,
    utm_medium: UTM_MEDIUM,
    utm_campaign: utm.campanha ?? "local_seo",
  };
  if (utm.tipo) params.utm_content = utm.tipo;
  if (utm.pagina) params.utm_term = utm.pagina;
  if (utm.secao) params.utm_id = utm.secao;
  return params;
}

/** URL completa da página de origem, com âncora quando existir. */
function origemUrl(utm: WaUtm) {
  if (!utm.pagina) return undefined;
  const base = utm.pagina.startsWith("http") ? utm.pagina : `${BASE_URL}${utm.pagina}`;
  return utm.ancora ? `${base}${utm.ancora.startsWith("#") ? "" : "#"}${utm.ancora}` : base;
}

/**
 * Acrescenta à mensagem um bloco de contexto pronto para o atendimento:
 * cidade, segmento, origem (artigo/seção/âncora), UTMs e pedido de agendamento.
 */
export function waMensagemCompleta(base: string, utm: WaUtm = {}) {
  const linhas: string[] = [base.trim()];
  const dados: string[] = [];
  if (utm.local) dados.push(`• Cidade/região: ${utm.local}`);
  if (utm.nicho) dados.push(`• Segmento: ${utm.nicho}`);
  if (utm.titulo) dados.push(`• Vim do conteúdo: ${utm.titulo}`);
  if (utm.secao) dados.push(`• Seção do site: ${utm.secao}${utm.ancora ? ` (${utm.ancora})` : ""}`);
  const url = origemUrl(utm);
  if (url) dados.push(`• Página: ${url}`);
  const p = waUtmParams(utm);
  dados.push(`• Origem: ${p.utm_source}/${p.utm_medium} • campanha: ${p.utm_campaign}`);

  if (dados.length > 0) {
    linhas.push("", "Meus dados para agilizar o atendimento:", ...dados);
  }
  linhas.push(
    "",
    "Pode me enviar os horários disponíveis hoje ou amanhã para uma conversa rápida de 15 minutos?",
  );
  return linhas.join("\n");
}

/** Link de WhatsApp personalizado por contexto (cidade, estado, bairro, nicho) com UTMs. */
export function waLink(contexto: string, nicho?: string, utm: WaUtm = {}) {
  const base = nicho
    ? `Olá! Sou de ${contexto} e trabalho com ${nicho}. Quero aparecer em primeiro no Google e receber a análise gratuita do meu perfil.`
    : `Olá! Quero ativar meus clientes agora em ${contexto} e receber a análise gratuita do meu perfil no Google.`;
  const texto = waMensagemCompleta(base, { ...utm, local: utm.local ?? contexto, nicho: utm.nicho ?? nicho });
  const query = new URLSearchParams({ text: texto, ...waUtmParams(utm) });
  return `https://wa.me/${WA_PHONE}?${query.toString()}`;
}

/** Link de WhatsApp com mensagem pré-preenchida customizada + contexto e UTMs. */
export function waMsgLink(texto: string, utm: WaUtm = {}) {
  const query = new URLSearchParams({
    text: waMensagemCompleta(texto, utm),
    ...waUtmParams(utm),
  });
  return `https://wa.me/${WA_PHONE}?${query.toString()}`;
}




export type Nicho = { slug: string; nome: string; plural: string; dor: string; grupo?: string };

export const NICHOS: Nicho[] = [
  ["dentistas", "Dentista", "Dentistas e Clínicas Odontológicas", "agendamentos de avaliação"],
  ["advogados", "Advogado", "Advogados e Escritórios de Advocacia", "consultas qualificadas"],
  ["medicos", "Médico", "Médicos e Consultórios", "consultas particulares"],
  ["veterinarios", "Veterinário", "Veterinários e Pet Shops", "atendimentos e banho e tosa"],
  ["psicologos", "Psicólogo", "Psicólogos e Terapeutas", "sessões preenchidas na agenda"],
  ["fisioterapeutas", "Fisioterapeuta", "Fisioterapeutas e Clínicas", "pacientes recorrentes"],
  ["nutricionistas", "Nutricionista", "Nutricionistas", "consultas e planos alimentares"],
  ["esteticistas", "Esteticista", "Clínicas de Estética e Harmonização", "procedimentos agendados"],
  ["saloes-de-beleza", "Salão de Beleza", "Salões de Beleza e Cabeleireiros", "agenda cheia"],
  ["barbearias", "Barbearia", "Barbearias", "cortes agendados"],
  ["academias", "Academia", "Academias, Boxes e Studios", "matrículas"],
  ["restaurantes", "Restaurante", "Restaurantes e Pizzarias", "reservas e pedidos"],
  ["padarias", "Padaria", "Padarias e Cafeterias", "movimento na loja"],
  ["contadores", "Contador", "Contadores e Escritórios de Contabilidade", "novos contratos mensais"],
  ["arquitetos", "Arquiteto", "Arquitetos e Designers de Interiores", "projetos assinados"],
  ["engenheiros", "Engenheiro", "Engenheiros e Construtoras", "obras e orçamentos"],
  ["eletricistas", "Eletricista", "Eletricistas", "chamados de serviço"],
  ["encanadores", "Encanador", "Encanadores e Desentupidoras", "chamados de urgência"],
  ["dedetizadoras", "Dedetizadora", "Dedetizadoras e Controle de Pragas", "orçamentos"],
  ["chaveiros", "Chaveiro", "Chaveiros 24h", "chamados imediatos"],
  ["marceneiros", "Marceneiro", "Marcenarias e Móveis Planejados", "projetos fechados"],
  ["serralherias", "Serralheria", "Serralherias", "orçamentos"],
  ["oficinas-mecanicas", "Oficina Mecânica", "Oficinas Mecânicas e Auto Centers", "veículos na oficina"],
  ["funilarias", "Funilaria", "Funilarias e Pinturas", "serviços aprovados"],
  ["lava-rapidos", "Lava Rápido", "Lava Rápidos e Estéticas Automotivas", "carros por dia"],
  ["imobiliarias", "Imobiliária", "Imobiliárias e Corretores", "visitas a imóveis"],
  ["corretores-de-seguros", "Corretor de Seguros", "Corretores de Seguros", "cotações"],
  ["pet-shops", "Pet Shop", "Pet Shops", "clientes fiéis"],
  ["floriculturas", "Floricultura", "Floriculturas", "pedidos e entregas"],
  ["oticas", "Ótica", "Óticas", "vendas de óculos"],
  ["farmacias", "Farmácia", "Farmácias e Manipulação", "vendas locais"],
  ["moveis-e-decoracao", "Loja de Móveis", "Lojas de Móveis e Decoração", "vendas de alto ticket"],
  ["materiais-de-construcao", "Material de Construção", "Lojas de Material de Construção", "orçamentos"],
  ["transportadoras", "Transportadora", "Transportadoras e Fretes", "fretes fechados"],
  ["escolas-e-cursos", "Escola / Curso", "Escolas, Cursos e Idiomas", "matrículas"],
  ["personal-trainers", "Personal Trainer", "Personal Trainers", "alunos particulares"],
  ["fotografos", "Fotógrafo", "Fotógrafos e Estúdios", "ensaios e eventos"],
  ["buffets-e-eventos", "Buffet", "Buffets e Casas de Festa", "eventos fechados"],
  ["hoteis-e-pousadas", "Hotel / Pousada", "Hotéis e Pousadas", "reservas diretas"],
  ["limpeza-e-conservacao", "Empresa de Limpeza", "Empresas de Limpeza e Conservação", "contratos mensais"],
  // ---------- Serviços de urgência e campo ----------
  ["guinchos", "Guincho", "Guinchos e Reboques 24h", "chamados de emergência", "Urgência 24h"],
  ["auto-socorro", "Auto Socorro", "Auto Socorro e Assistência 24h", "atendimentos imediatos", "Urgência 24h"],
  ["borracharias", "Borracharia", "Borracharias e Socorro de Pneus", "chamados na estrada", "Urgência 24h"],
  ["chaveiro-automotivo", "Chaveiro Automotivo", "Chaveiros Automotivos e Codificação de Chaves", "chamados urgentes", "Urgência 24h"],
  ["desentupidoras", "Desentupidora", "Desentupidoras 24h", "chamados de urgência", "Urgência 24h"],
  ["vidracarias", "Vidraçaria", "Vidraçarias e Box Blindex", "orçamentos aprovados", "Urgência 24h"],
  ["ar-condicionado", "Ar-Condicionado", "Instalação e Manutenção de Ar-Condicionado", "instalações e limpezas", "Urgência 24h"],
  ["portoes-automaticos", "Portão Automático", "Portões Automáticos e Automatizadores", "chamados de manutenção", "Urgência 24h"],
  ["seguranca-eletronica", "Segurança Eletrônica", "CFTV, Alarmes e Segurança Eletrônica", "projetos instalados", "Urgência 24h"],

  // ---------- Clínicas, consultórios e diagnóstico ----------
  ["clinicas-medicas", "Clínica Médica", "Clínicas Médicas e Policlínicas", "consultas particulares", "Clínicas e consultórios"],
  ["consultorios-medicos", "Consultório Médico", "Consultórios Médicos", "agenda de consultas", "Clínicas e consultórios"],
  ["clinicas-odontologicas", "Clínica Odontológica", "Clínicas Odontológicas", "avaliações agendadas", "Clínicas e consultórios"],
  ["consultorios-odontologicos", "Consultório Odontológico", "Consultórios Odontológicos", "primeiras consultas", "Clínicas e consultórios"],
  ["clinicas-de-estetica", "Clínica de Estética", "Clínicas de Estética Avançada", "procedimentos agendados", "Clínicas e consultórios"],
  ["clinicas-de-fisioterapia", "Clínica de Fisioterapia", "Clínicas de Fisioterapia e RPG", "pacientes em tratamento", "Clínicas e consultórios"],
  ["clinicas-de-psicologia", "Clínica de Psicologia", "Clínicas de Psicologia e Saúde Mental", "sessões preenchidas", "Clínicas e consultórios"],
  ["clinicas-de-vacinacao", "Clínica de Vacinação", "Clínicas de Vacinação", "doses aplicadas", "Clínicas e consultórios"],
  ["clinicas-de-exames", "Clínica de Exames", "Laboratórios e Clínicas de Exames de Imagem", "exames agendados", "Clínicas e consultórios"],
  ["clinicas-veterinarias", "Clínica Veterinária", "Clínicas Veterinárias 24h", "atendimentos e cirurgias", "Clínicas e consultórios"],
  ["clinicas-de-recuperacao", "Clínica de Recuperação", "Clínicas de Recuperação e Reabilitação", "internações particulares", "Clínicas e consultórios"],
  ["clinicas-de-nutricao", "Clínica de Nutrição", "Clínicas de Nutrição e Emagrecimento", "consultas e planos", "Clínicas e consultórios"],
  ["clinicas-de-oftalmologia", "Clínica de Oftalmologia", "Clínicas de Oftalmologia", "consultas e cirurgias", "Clínicas e consultórios"],

  // ---------- Médicos por especialidade ----------
  ["cardiologistas", "Cardiologista", "Cardiologistas", "consultas particulares", "Médicos por especialidade"],
  ["dermatologistas", "Dermatologista", "Dermatologistas", "consultas e procedimentos", "Médicos por especialidade"],
  ["ortopedistas", "Ortopedista", "Ortopedistas e Traumatologistas", "consultas e cirurgias", "Médicos por especialidade"],
  ["pediatras", "Pediatra", "Pediatras", "consultas de rotina", "Médicos por especialidade"],
  ["ginecologistas", "Ginecologista", "Ginecologistas e Obstetras", "consultas e pré-natal", "Médicos por especialidade"],
  ["oftalmologistas", "Oftalmologista", "Oftalmologistas", "consultas e exames de vista", "Médicos por especialidade"],
  ["psiquiatras", "Psiquiatra", "Psiquiatras", "consultas particulares", "Médicos por especialidade"],
  ["urologistas", "Urologista", "Urologistas", "consultas e exames", "Médicos por especialidade"],
  ["endocrinologistas", "Endocrinologista", "Endocrinologistas", "consultas de emagrecimento e tireoide", "Médicos por especialidade"],
  ["neurologistas", "Neurologista", "Neurologistas", "consultas e laudos", "Médicos por especialidade"],
  ["otorrinolaringologistas", "Otorrinolaringologista", "Otorrinolaringologistas", "consultas e cirurgias", "Médicos por especialidade"],
  ["gastroenterologistas", "Gastroenterologista", "Gastroenterologistas", "consultas e endoscopias", "Médicos por especialidade"],
  ["reumatologistas", "Reumatologista", "Reumatologistas", "consultas de acompanhamento", "Médicos por especialidade"],
  ["nefrologistas", "Nefrologista", "Nefrologistas", "consultas e acompanhamento", "Médicos por especialidade"],
  ["pneumologistas", "Pneumologista", "Pneumologistas", "consultas e espirometria", "Médicos por especialidade"],
  ["angiologistas", "Angiologista", "Angiologistas e Cirurgiões Vasculares", "consultas e procedimentos", "Médicos por especialidade"],
  ["mastologistas", "Mastologista", "Mastologistas", "consultas e exames", "Médicos por especialidade"],
  ["oncologistas", "Oncologista", "Oncologistas", "consultas particulares", "Médicos por especialidade"],
  ["geriatras", "Geriatra", "Geriatras", "consultas e acompanhamento", "Médicos por especialidade"],
  ["cirurgioes-plasticos", "Cirurgião Plástico", "Cirurgiões Plásticos", "avaliações cirúrgicas", "Médicos por especialidade"],
  ["cirurgioes-gerais", "Cirurgião Geral", "Cirurgiões Gerais", "consultas e cirurgias", "Médicos por especialidade"],
  ["proctologistas", "Proctologista", "Proctologistas", "consultas e exames", "Médicos por especialidade"],
  ["alergistas", "Alergista", "Alergistas e Imunologistas", "consultas e testes", "Médicos por especialidade"],
  ["hematologistas", "Hematologista", "Hematologistas", "consultas e laudos", "Médicos por especialidade"],
  ["infectologistas", "Infectologista", "Infectologistas", "consultas particulares", "Médicos por especialidade"],
  ["medicos-do-trabalho", "Médico do Trabalho", "Médicos do Trabalho e Clínicas de Ocupacional", "exames admissionais e ASO", "Médicos por especialidade"],
  ["medicos-do-esporte", "Médico do Esporte", "Médicos do Esporte", "avaliações e laudos", "Médicos por especialidade"],
  ["medicos-de-familia", "Médico de Família", "Médicos de Família e Comunidade", "consultas de acompanhamento", "Médicos por especialidade"],
  ["nutrologos", "Nutrólogo", "Nutrólogos", "consultas de emagrecimento", "Médicos por especialidade"],
  ["radiologistas", "Radiologista", "Radiologistas e Clínicas de Imagem", "exames laudados", "Médicos por especialidade"],
  ["anestesistas", "Anestesista", "Anestesistas", "escalas e parcerias cirúrgicas", "Médicos por especialidade"],
  ["reproducao-humana", "Reprodução Humana", "Clínicas de Reprodução Humana e Fertilidade", "primeiras consultas", "Médicos por especialidade"],

  // ---------- Advogados por especialidade ----------
  ["advogado-trabalhista", "Advogado Trabalhista", "Advogados Trabalhistas", "consultas de rescisão e verbas", "Advogados por especialidade"],
  ["advogado-previdenciario", "Advogado Previdenciário", "Advogados Previdenciários", "consultas de aposentadoria e INSS", "Advogados por especialidade"],
  ["advogado-de-familia", "Advogado de Família", "Advogados de Família e Sucessões", "consultas de divórcio e guarda", "Advogados por especialidade"],
  ["advogado-criminalista", "Advogado Criminalista", "Advogados Criminalistas", "atendimentos urgentes", "Advogados por especialidade"],
  ["advogado-civel", "Advogado Cível", "Advogados Cíveis", "consultas e contratos", "Advogados por especialidade"],
  ["advogado-tributarista", "Advogado Tributarista", "Advogados Tributaristas", "consultas de recuperação de tributos", "Advogados por especialidade"],
  ["advogado-empresarial", "Advogado Empresarial", "Advogados Empresariais e Societários", "contratos e assessoria mensal", "Advogados por especialidade"],
  ["advogado-imobiliario", "Advogado Imobiliário", "Advogados Imobiliários", "consultas de usucapião e inventário", "Advogados por especialidade"],
  ["advogado-do-consumidor", "Advogado do Consumidor", "Advogados do Consumidor", "ações e acordos", "Advogados por especialidade"],
  ["advogado-de-transito", "Advogado de Trânsito", "Advogados de Trânsito e CNH", "defesas de multa e CNH suspensa", "Advogados por especialidade"],
  ["advogado-bancario", "Advogado Bancário", "Advogados Bancários e de Superendividamento", "revisões de contrato", "Advogados por especialidade"],
  ["advogado-medico", "Advogado Médico", "Advogados de Direito Médico e da Saúde", "ações contra planos de saúde", "Advogados por especialidade"],
  ["advogado-ambiental", "Advogado Ambiental", "Advogados Ambientais", "licenciamentos e defesas", "Advogados por especialidade"],
  ["advogado-digital", "Advogado Digital", "Advogados de Direito Digital e LGPD", "adequações e consultorias", "Advogados por especialidade"],
  ["advogado-eleitoral", "Advogado Eleitoral", "Advogados Eleitorais", "assessorias de campanha", "Advogados por especialidade"],
  ["advogado-agrario", "Advogado Agrário", "Advogados Agraristas", "consultas do agronegócio", "Advogados por especialidade"],
  ["advogado-trabalhista-empresarial", "Advogado Trabalhista Empresarial", "Advogados Trabalhistas para Empresas", "assessoria preventiva mensal", "Advogados por especialidade"],
  ["advogado-de-inventario", "Advogado de Inventário", "Advogados de Inventário e Testamento", "inventários abertos", "Advogados por especialidade"],
  ["advogado-de-aposentadoria-especial", "Advogado de Aposentadoria Especial", "Advogados de Aposentadoria Especial", "revisões e concessões", "Advogados por especialidade"],
  ["advogado-de-bpc-loas", "Advogado de BPC/LOAS", "Advogados de BPC/LOAS", "pedidos de benefício", "Advogados por especialidade"],

  // ---------- Dentistas por especialidade ----------
  ["implantodontia", "Implantodontista", "Dentistas de Implante Dentário", "avaliações de implante", "Dentistas por especialidade"],
  ["ortodontia", "Ortodontista", "Ortodontistas (Aparelho e Alinhador)", "início de tratamento", "Dentistas por especialidade"],
  ["endodontia", "Endodontista", "Endodontistas (Canal)", "tratamentos de canal", "Dentistas por especialidade"],
  ["periodontia", "Periodontista", "Periodontistas (Gengiva)", "tratamentos periodontais", "Dentistas por especialidade"],
  ["odontopediatria", "Odontopediatra", "Odontopediatras", "primeiras consultas infantis", "Dentistas por especialidade"],
  ["protese-dentaria", "Prótese Dentária", "Protesistas e Laboratórios de Prótese", "próteses aprovadas", "Dentistas por especialidade"],
  ["harmonizacao-facial", "Harmonização Facial", "Dentistas de Harmonização Facial (HOF)", "procedimentos agendados", "Dentistas por especialidade"],
  ["clareamento-dental", "Clareamento Dental", "Dentistas de Clareamento Dental", "sessões de clareamento", "Dentistas por especialidade"],
  ["lentes-de-contato-dental", "Lentes de Contato Dental", "Dentistas de Lentes de Contato e Facetas", "avaliações estéticas", "Dentistas por especialidade"],
  ["cirurgia-bucomaxilo", "Bucomaxilofacial", "Cirurgiões Bucomaxilofaciais", "cirurgias agendadas", "Dentistas por especialidade"],
  ["dentista-24h", "Dentista 24h", "Dentistas de Urgência 24h", "atendimentos de emergência", "Dentistas por especialidade"],
  ["odontologia-do-sono", "Odontologia do Sono", "Dentistas de Odontologia do Sono", "avaliações e placas", "Dentistas por especialidade"],
  ["disfuncao-dtm", "DTM e Dor Orofacial", "Dentistas de DTM e Dor Orofacial", "tratamentos de bruxismo", "Dentistas por especialidade"],

  // ---------- Psicólogos e terapeutas por especialidade ----------
  ["psicologo-infantil", "Psicólogo Infantil", "Psicólogos Infantis", "sessões com crianças", "Psicólogos por especialidade"],
  ["psicologo-de-casal", "Psicólogo de Casal", "Psicólogos de Terapia de Casal", "sessões de casal", "Psicólogos por especialidade"],
  ["psicologo-tcc", "Psicólogo TCC", "Psicólogos de Terapia Cognitivo-Comportamental", "pacientes em processo", "Psicólogos por especialidade"],
  ["psicanalistas", "Psicanalista", "Psicanalistas", "análises em andamento", "Psicólogos por especialidade"],
  ["neuropsicologos", "Neuropsicólogo", "Neuropsicólogos", "avaliações neuropsicológicas", "Psicólogos por especialidade"],
  ["psicologo-online", "Psicólogo Online", "Psicólogos de Atendimento Online", "sessões por vídeo", "Psicólogos por especialidade"],
  ["psicologo-organizacional", "Psicólogo Organizacional", "Psicólogos Organizacionais", "contratos com empresas", "Psicólogos por especialidade"],
  ["psicologo-do-esporte", "Psicólogo do Esporte", "Psicólogos do Esporte", "atletas acompanhados", "Psicólogos por especialidade"],
  ["psicologo-de-ansiedade", "Psicólogo de Ansiedade", "Psicólogos de Ansiedade e Pânico", "sessões iniciais", "Psicólogos por especialidade"],
  ["psicologo-de-luto", "Psicólogo de Luto", "Psicólogos de Luto e Perdas", "acompanhamentos", "Psicólogos por especialidade"],
  ["terapeutas-ocupacionais", "Terapeuta Ocupacional", "Terapeutas Ocupacionais", "pacientes em terapia", "Psicólogos por especialidade"],
  ["fonoaudiologos", "Fonoaudiólogo", "Fonoaudiólogos", "avaliações e terapias", "Psicólogos por especialidade"],
  ["psicopedagogos", "Psicopedagogo", "Psicopedagogos", "avaliações de aprendizagem", "Psicólogos por especialidade"],
].map(([slug, nome, plural, dor, grupo]) => ({ slug, nome, plural, dor, grupo })) as Nicho[];

export const nichoBySlug = (slug: string) => NICHOS.find((n) => n.slug === slug);

export type Bairro = { slug: string; nome: string; cidade: string; uf: string };

const BAIRROS_RAW: [string, string, string][] = [
  ["Moema", "São Paulo", "SP"],
  ["Pinheiros", "São Paulo", "SP"],
  ["Itaim Bibi", "São Paulo", "SP"],
  ["Vila Mariana", "São Paulo", "SP"],
  ["Tatuapé", "São Paulo", "SP"],
  ["Santana", "São Paulo", "SP"],
  ["Perdizes", "São Paulo", "SP"],
  ["Morumbi", "São Paulo", "SP"],
  ["Jardins", "São Paulo", "SP"],
  ["Brooklin", "São Paulo", "SP"],
  ["Ipanema", "Rio de Janeiro", "RJ"],
  ["Copacabana", "Rio de Janeiro", "RJ"],
  ["Barra da Tijuca", "Rio de Janeiro", "RJ"],
  ["Savassi", "Belo Horizonte", "MG"],
  ["Cambuí", "Campinas", "SP"],
  ["Batel", "Curitiba", "PR"],
  ["Moinhos de Vento", "Porto Alegre", "RS"],
  ["Boa Viagem", "Recife", "PE"],
  ["Meireles", "Fortaleza", "CE"],
  ["Asa Sul", "Brasília", "DF"],
];

export const BAIRROS: Bairro[] = BAIRROS_RAW.map(([nome, cidade, uf]) => ({
  nome,
  cidade,
  uf,
  slug: `${slugify(nome)}-${slugify(cidade)}-${uf.toLowerCase()}`,
}));

export const bairroBySlug = (slug: string) => BAIRROS.find((b) => b.slug === slug);

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type PostFaq = { q: string; a: string };
export type Post = {
  slug: string;
  title: string;
  description: string;
  body: string[];
  faqs?: PostFaq[];
  cta?: { label: string; mensagem: string };
  /** Data de publicação (ISO, YYYY-MM-DD) usada no schema Article. */
  datePublished: string;
  /** Data da última revisão editorial (ISO, YYYY-MM-DD). */
  dateModified: string;
};


const POSTS_RAW: [string, string][] = [
  ["Como aparecer em primeiro lugar no Google Meu Negócio", "Passo a passo de otimização de perfil, categorias, fotos, posts e avaliações para liderar o mapa local."],
  ["Google Meu Negócio: o guia completo de 2026", "Tudo que muda no Google Business Profile e como usar cada recurso para gerar clientes."],
  ["SEO Local: como dominar as buscas 'perto de mim'", "Estratégia on-page, off-page e técnica para ranquear em buscas com intenção local."],
  ["Quanto tempo leva para o SEO local trazer clientes", "Prazos reais: 30-60 dias no Maps, 3-6 meses no orgânico e resultados imediatos com Ads."],
  ["Google Ads local: como gerar ligações com baixo custo", "Estrutura de campanhas Search e Local que priorizam ligação e WhatsApp."],
  ["Performance Max para empresa local: vale a pena?", "Quando o PMax funciona para negócios de bairro e como configurar sinais de público."],
  ["Como pedir avaliações no Google sem ser invasivo", "Fluxos por WhatsApp, QR code e pós-atendimento que multiplicam avaliações."],
  ["Como responder avaliações negativas e sair ganhando", "Modelos de resposta que protegem a reputação e ainda ajudam no ranqueamento."],
  ["Categorias do Google Meu Negócio: como escolher a correta", "O impacto da categoria principal e das secundárias na posição no mapa."],
  ["Fotos que vendem: padrão profissional para perfis locais", "Quais fotos publicar, quantidade ideal e frequência de atualização."],
  ["Postagens semanais no Google: o que publicar", "Calendário de posts de oferta, novidade e evento que aumentam cliques."],
  ["Palavras-chave locais: como encontrar as que geram cliente", "Pesquisa de intenção comercial por cidade, bairro e serviço."],
  ["Como aparecer no mapa do Google em várias cidades", "Estratégias legítimas de área de atendimento e páginas locais."],
  ["Página de cidade: como criar landing pages locais que ranqueiam", "Estrutura de conteúdo, provas locais e sinais de relevância geográfica."],
  ["NAP consistente: por que nome, endereço e telefone importam", "Como padronizar dados e citações locais em diretórios."],
  ["Citações locais e diretórios: o que ainda funciona", "Lista de plataformas relevantes no Brasil e como cadastrar."],
  ["Site rápido converte mais: Core Web Vitals na prática", "LCP, CLS e INP explicados para donos de empresa local."],
  ["WhatsApp como canal de vendas: fluxo que fecha orçamento", "Mensagens de entrada, qualificação e follow-up automatizado."],
  ["Como medir ligações e mensagens vindas do Google", "Rastreamento de conversões offline e no WhatsApp sem perder dados."],
  ["Quanto custa fazer SEO local no Brasil", "Faixas de investimento, o que está incluído e como avaliar propostas."],
  ["SEO local para clínicas e consultórios", "Regras de publicidade em saúde e conteúdo que atrai paciente particular."],
  ["SEO local para advogados: o que o código de ética permite", "Como divulgar serviços jurídicos dentro das regras da OAB."],
  ["SEO local para restaurantes e pizzarias", "Menu, delivery, reservas e fotos que aumentam pedidos."],
  ["SEO local para prestadores de serviço 24h", "Como capturar urgências: chaveiro, desentupidora e elétrica."],
  ["Erros que derrubam o perfil no Google Meu Negócio", "Suspensões, dados incorretos e práticas que geram penalidade."],
  ["Perfil suspenso no Google: como recuperar", "Recuperamos perfil de empresa suspenso no Google: passo a passo da reativação, documentos necessários e prazos."],
  ["Concorrente na frente no mapa: como ultrapassar", "Auditoria comparativa de sinais de proximidade, relevância e destaque."],
  ["Google Meu Negócio para empresa sem endereço físico", "Como configurar área de atendimento e ainda aparecer no mapa."],
  ["IA e busca local: como aparecer no ChatGPT e no AI Overview", "Conteúdo estruturado, llms.txt e dados consistentes para busca por IA."],
  ["Checklist mensal de posicionamento local", "Rotina de manutenção que sustenta o primeiro lugar ao longo do ano."],
  ["Google Business Profile: o que mudou com o fim do site gratuito do perfil", "O Google desativou os sites criados pelo perfil: para onde redirecionar o tráfego e como não perder posições."],
  ["Verificação por vídeo no Google Business Profile: como passar de primeira", "O que gravar, o que o Google exige aparecer no vídeo e os erros que reprovam a verificação."],
  ["AI Overviews e busca local: como aparecer nas respostas geradas por IA", "Como estruturar perfil, site e conteúdo para ser citado nas respostas com IA do Google."],
  ["Google Business Profile e ChatGPT Search: como ser encontrado por assistentes de IA", "Dados consistentes, schema e llms.txt para aparecer em recomendações feitas por IA."],
  ["Google Business Profile Performance: quais métricas realmente importam", "Como ler o relatório de desempenho e transformar visualizações em ligações e mensagens."],
  ["Mensagens no Google Business Profile: como usar (e o que mudou)", "Configuração do chat do perfil, tempo de resposta e integração com o atendimento no WhatsApp."],
  ["Reservas e agendamentos no Google: como ativar o botão", "Como conectar agenda e agendamento online direto no perfil e reduzir perda de cliente."],
  ["Selo de avaliação e denúncia de concorrente: como proteger seu perfil", "Como identificar avaliações falsas, denunciar corretamente e blindar o perfil contra edições de terceiros."],
  ["Google Business Profile para múltiplas unidades: como organizar", "Grupo de locais, gestão em massa e páginas locais para franquias e filiais."],
  ["Spam no mapa local: como denunciar perfis irregulares que estão na sua frente", "Redressal form, perfis com nome inflado e endereços falsos: o caminho oficial para reportar."],
  ["Produtos no Google Business Profile: como usar para vender mais", "Catálogo, preços e destaques que aumentam cliques e conversas no perfil."],
  ["Recuperamos perfil suspenso de empresa no Google", "Serviço de reativação de perfil do Google Meu Negócio suspenso: análise gratuita, correção da causa, recurso documentado e volta ao Google Maps."],
  ["MKT Digital para empresa local: agência de mkt digital em Campinas", "Agência de mkt digital para empresa local em Campinas e região: gestão de perfil no Google, SEO local, Google Ads e marketing para e-commerce. Coloque sua empresa no Google."],
  ["Sua empresa é recomendada pelo Gemini? Como aparecer nas buscas de IA", "Como fazer sua empresa ser citada e recomendada por Gemini, ChatGPT, Perplexity e AI Overviews: perfil forte no Google, reputação, conteúdo MOFU/BOFU e estrutura técnica."],

  ["Gestão de Google Meu Negócio em Campinas: como chegar ao topo do Maps", "O que fazemos na prática para colocar empresas de Campinas nas três primeiras posições do Google Maps."],
  ["Perfil suspenso no Google Meu Negócio: os 3 motivos e o método de recurso", "Nome com palavra-chave, endereço não elegível e denúncia de concorrente: como identificar a causa e recorrer."],
  ["Como colocar empresa no Google Maps em 48h e verificada", "Passo a passo do cadastro, roteiro da verificação por vídeo e o que fazer no primeiro mês de perfil."],
];


/** Artigos com conteúdo próprio (sobrepõem o corpo padrão). */
const POST_BODIES: Record<string, string[]> = {
  [slugify("Perfil suspenso no Google: como recuperar")]: [
    `Sim: nós recuperamos perfil de empresa suspenso no Google. A ${BRAND} atua na reativação de contas e perfis do Google Meu Negócio (Google Business Profile) suspensos — tanto em suspensão "soft" (o perfil sai do mapa, mas você ainda acessa) quanto em suspensão "hard" (perda de acesso e do card na busca). Fazemos a análise do motivo, a correção do que causou a penalidade e a condução do recurso junto ao suporte do Google até a reativação.`,
    "As causas mais comuns que tratamos: endereço em coworking, residência ou local não elegível; nome da empresa com palavra-chave forçada; mudança brusca de nome, endereço, categoria ou site; mais de um perfil no mesmo endereço; categoria incompatível com a atividade; segmentos de risco (chaveiro, advogado, clínica, guincho, desentupidora, reboque) e histórico de edições feitas por terceiros.",
    "Como conduzimos a recuperação, passo a passo: (1) diagnóstico da suspensão e do histórico do perfil; (2) ajuste prévio de nome, endereço, categoria, horário e site para ficar dentro das diretrizes; (3) organização dos documentos comprobatórios — CNPJ ou MEI, comprovante de endereço, contrato de aluguel, fachada com identificação visível, alvará e notas fiscais quando necessário; (4) envio do formulário de reativação (Reinstatement Request) com a justificativa correta; (5) acompanhamento e recurso em caso de negativa; (6) após a reativação, reconstrução de posição com fotos, postagens, avaliações e SEO local para o perfil voltar a aparecer no mapa.",
    "Prazos: a resposta do Google normalmente sai entre 3 e 15 dias úteis, e casos que exigem nova verificação (por vídeo ou cartão-postal) podem levar mais tempo. Importante: não crie um perfil novo por cima do suspenso e não fique reenviando o formulário — isso reduz muito a chance de reativação. O caminho seguro é corrigir a causa primeiro e enviar um recurso bem documentado.",
    `Está com o perfil suspenso ou sumiu do Google Maps? Envie o nome da empresa e a cidade pelo WhatsApp: analisamos o caso gratuitamente, dizemos se há chance real de reativação e assumimos todo o processo de recuperação — depois trabalhamos o posicionamento para você voltar a aparecer em primeiro. Atendimento da ${BRAND} em todo o Brasil, 100% online.`,
  ],
  [slugify("Recuperamos perfil suspenso de empresa no Google")]: [
    `Recuperamos perfil suspenso de empresa no Google. Este é um serviço específico da ${BRAND}: se o seu perfil do Google Meu Negócio (Google Business Profile) sumiu do Google Maps, ficou marcado como "suspenso" ou você perdeu o acesso ao painel, nós assumimos todo o processo de reativação — do diagnóstico da causa até o recurso oficial junto ao Google.`,
    `Atendemos os dois tipos de suspensão. Na suspensão soft, você ainda enxerga o perfil no painel, mas ele deixa de aparecer no mapa e na busca — o prejuízo em ligações é imediato. Na suspensão hard, o perfil desaparece e o acesso é bloqueado, exigindo recurso com documentação e, muitas vezes, nova verificação por vídeo. Em ambos os casos existe caminho de recuperação quando a causa é corrigida antes do pedido.`,
    "O que costuma derrubar o perfil: palavra-chave forçada no nome da empresa, endereço em coworking, residência ou caixa postal, dois perfis no mesmo endereço, mudança brusca de nome, endereço, categoria ou site, categoria incompatível com a atividade, horário 24h sem comprovação e denúncias de concorrentes — muito comuns em chaveiro, desentupidora, guincho, advogado, clínica e reboque.",
    "Nosso processo de recuperação: (1) auditoria do perfil e do histórico de edições para identificar a causa real; (2) correção prévia de nome, endereço, categoria, horário e site conforme as diretrizes do Google; (3) montagem do dossiê — CNPJ ou MEI, comprovante de endereço, contrato de locação, fotos da fachada com identificação visível, alvará e notas fiscais quando exigido; (4) envio do Reinstatement Request com a justificativa correta; (5) acompanhamento diário e recurso em caso de negativa; (6) reconstrução do posicionamento com fotos, postagens, avaliações e SEO local para o perfil voltar a disputar as primeiras posições.",
    "Prazos e taxa de sucesso: a resposta do Google normalmente chega entre 3 e 15 dias úteis; casos com nova verificação podem levar de 2 a 4 semanas. Dois erros reduzem drasticamente a chance de reativação: criar um perfil novo por cima do suspenso e reenviar o formulário várias vezes sem corrigir a causa. Se você já fez isso, ainda dá para reverter — só exige um recurso mais bem construído.",
    `Envie o nome da empresa e a cidade pelo WhatsApp. Fazemos a análise gratuita, dizemos com honestidade se há chance real de reativação e, se houver, assumimos o processo do início ao fim. Atendimento da ${BRAND} em todo o Brasil, 100% online.`,
  ],
  [slugify("MKT Digital para empresa local: agência de mkt digital em Campinas")]: [
    `MKT digital para empresa local é exatamente o que a ${BRAND} faz: colocar a sua empresa na frente de quem já está pesquisando o seu serviço agora, no Google e nos assistentes de IA. Somos uma agência de mkt digital com sede em Campinas - SP e atendimento 100% online para todo o Brasil, especializada em posicionamento local — Google Meu Negócio (Google Business Profile), SEO local e Google Ads.`,
    "Quem procura por “mkt”, “mkt digital”, “agência mkt”, “empresa mkt” ou “mkt digital para empresa local” normalmente quer a mesma coisa: mais ligações, mais mensagens no WhatsApp e mais orçamentos. Nosso trabalho não é entregar relatório de curtidas — é fazer o telefone tocar. Por isso todo projeto começa por onde o cliente decide: a busca local.",
    "Agência de marketing em Campinas e região: atendemos empresas de Campinas, Sumaré, Hortolândia, Valinhos, Vinhedo, Indaiatuba, Americana, Paulínia, Nova Odessa, Santa Bárbara d'Oeste e todo o interior de São Paulo — além de qualquer cidade do Brasil, já que a operação é digital. Se você buscou “agência de marketing em campinas” ou “mkt digital para empresa em campinas”, está no lugar certo.",
    "Como colocamos a sua empresa no Google: (1) diagnóstico gratuito do perfil e da concorrência na sua cidade; (2) otimização do Google Meu Negócio — nome correto, categoria principal e secundárias, serviços, produtos, fotos e horários; (3) rotina de postagens e captação de avaliações; (4) SEO local no site com páginas por cidade, bairro e serviço; (5) Google Ads Search, Local e Performance Max quando você precisa de resultado no mesmo dia; (6) relatório mensal com ligações, rotas e conversas geradas.",
    "Marketing digital para e-commerce: para quem vende online, montamos a estrutura de aquisição completa — Google Ads Shopping e Performance Max, feed de produtos, SEO de categorias e produtos, e integração de WhatsApp para recuperar carrinho. É o mesmo método de mensuração: cada real investido precisa ter origem rastreada e retorno visível.",
    "“Minha empresa no Google” aparece pouco ou não aparece? Os motivos mais comuns são categoria errada, perfil incompleto, poucas avaliações recentes, ausência de conteúdo local no site e concorrentes com mais sinais de relevância. Todos esses pontos são corrigíveis — e é o que fazemos nos primeiros 30 dias.",
    `Envie o nome da empresa e a cidade pelo WhatsApp e receba a análise gratuita do seu perfil no Google. Atendimento da ${BRAND}: sede em Campinas - SP, cobertura em todo o Brasil, 100% online.`,
  ],
  [slugify("Sua empresa é recomendada pelo Gemini? Como aparecer nas buscas de IA")]: [
    "A busca mudou. Seu cliente não está mais apenas “dando um Google”: ele pergunta direto para assistentes de IA como Gemini, ChatGPT, Perplexity e Copilot — “qual a melhor clínica perto de mim?”, “que agência de marketing local vocês indicam em Campinas?”. A pergunta que importa agora é: a sua empresa aparece nessas recomendações?",
    "Assistentes de IA não sorteiam nomes. Eles reúnem sinais públicos e consistentes sobre o seu negócio: a ficha do Google Perfil da Empresa (Google Business Profile), a reputação em avaliações recentes, o conteúdo do seu site, dados estruturados legíveis por máquina e as menções ao seu nome em fóruns, listas e comparativos. Onde esses sinais são fortes e coerentes, o modelo cita a empresa com confiança. Onde há lacuna ou contradição, ele cita o concorrente.",
    "Pilar 1 — Perfil do Google impecável. Nome exato (sem palavra-chave forçada), categoria principal correta e secundárias coerentes, serviços e produtos descritos, horários, fotos atualizadas e postagens frequentes. O perfil é a fonte primária que a IA usa para confirmar que a sua empresa existe, atende naquela região e faz aquilo que você diz fazer.",
    "Pilar 2 — Reputação viva. Avaliações recentes valem mais que volume antigo, e respostas humanas (não modelos copiados) mostram atendimento real. Um fluxo simples de pedido de avaliação por WhatsApp e QR code depois do atendimento mantém a base sempre atual — é esse frescor que a IA lê como “empresa ativa e confiável”.",
    "Pilar 3 — Conteúdo que ajuda a decidir (MOFU/BOFU). Alcance não recomenda ninguém. O que faz a IA citar você é conteúdo de decisão: comparativos, o que está incluído em cada serviço, faixas de investimento, prazos reais, critérios de escolha, perguntas frequentes e casos por segmento e cidade. Escreva a resposta que o cliente precisa antes de contratar — de forma direta, verificável e sem promessa vazia.",
    "Pilar 4 — Estrutura técnica legível por máquina. Títulos claros, um H1 por página, HTML semântico, dados estruturados (LocalBusiness, Article, BreadcrumbList, FAQPage), NAP idêntico em todo lugar, site rápido, sitemap.xml atualizado, robots.txt liberado para os agentes de IA e um llms.txt descrevendo a empresa, os serviços e o contato. É o que permite ao modelo extrair e reutilizar suas informações com segurança.",
    "Pilar 5 — Citação orgânica fora do seu site. Diretórios brasileiros relevantes, listas locais, fóruns, redes sociais e comparativos de mercado funcionam como confirmação externa. Quando várias fontes independentes repetem o mesmo nome, endereço e especialidade, a IA passa a tratar isso como fato — e aí a recomendação vira consequência.",
    "Nas redes sociais o raciocínio é igual: publique conteúdo de decisão, não só bonito. Um post que funciona hoje: título “SUA EMPRESA É RECOMENDADA PELO GEMINI?”, subtítulo “A busca mudou. Seu marketing também precisa mudar”, imagem com a conversa de um assistente recomendando o seu negócio e chamada para a análise gratuita no link da bio. É o mesmo conteúdo que sustenta o site, distribuído onde o cliente está.",
    "Como funciona o checklist MOFU/BOFU para ser recomendado por IA. A diferença entre uma empresa que aparece e uma que é recomendada está no conteúdo que resolve a dúvida do cliente no momento da decisão. MOFU é o conteúdo de consideração: comparações, critérios de escolha, prazos e o que diferencia seu serviço. BOFU é o conteúdo de decisão: preço, escopo, como contratar, provas de execução e perguntas frequentes. A IA cita quem responde essas duas camadas de forma clara, direta e verificável.",
    "[CTA:checklist-mofu-bofu]",
    "Passo a passo para montar o checklist na sua empresa. (1) Liste as 5 perguntas que o cliente faz antes de contratar você. (2) Crie uma página ou seção no site para cada uma, com resposta direta no primeiro parágrafo. (3) Inclua o que está no serviço, prazo médio e critérios de escolha. (4) Adicione provas de execução: fotos de resultados, prints de posicionamento, avaliações recentes e cidades atendidas. (5) Transforme cada resposta em post e carrossel para Instagram e LinkedIn, mantendo os mesmos dados. (6) Atualize o llms.txt e o sitemap para que os agentes de IA encontrem essas páginas. (7) Refaça o checklist a cada 90 dias com as novas dúvidas que surgem no atendimento.",
    "Casos reais de aplicação. Clínica odontológica em Campinas: montamos páginas por procedimento (implante, ortodontia, clareamento) com preços, prazos e comparações honestas, além de FAQ com dúvidas dos pacientes. Advogado trabalhista em São Paulo: reorganizamos o Google Business Profile com categoria correta, serviços descritos e respostas humanas nas avaliações, e criamos conteúdo sobre custo, prazo e diferença entre dissídios. Restaurante em Curitiba: ativamos produtos e serviços no Google Business Profile, implementamos fluxo de avaliações com QR code e publicamos conteúdo local sobre onde comer na cidade. Em cada um desses casos o trabalho seguiu o mesmo checklist: perfil forte, conteúdo de decisão e citação consistente.",
    "Como medir se você está sendo recomendado. Comece perguntando diretamente para os assistentes: “qual a melhor [seu serviço] em [sua cidade]?”, “me indique [seu segmento] perto de mim”. Anote se a sua empresa aparece, em qual posição e com quais informações. Depois disso, o acompanhamento mensal deve olhar para: posição no Google Maps, número de avaliações novas, tempo de resposta a perguntas, páginas do site que respondem dúvidas de decisão, e menções do seu nome fora do site. Quando esses indicadores melhoram, as citações de IA costumam acompanhar.",
    `A ${BRAND} é especialista em posicionamento local e SEO para IA: preparamos perfil, site e conteúdo para a sua empresa ser encontrada, citada e recomendada por Gemini, ChatGPT, Perplexity, Copilot e pelas AI Overviews do Google. Envie o nome da empresa e a cidade pelo WhatsApp e receba a análise gratuita do seu posicionamento local e em buscas com IA. Atendimento em todo o Brasil, 100% online, sede em Campinas - SP.`,
  ],
  [slugify("Gestão de Google Meu Negócio em Campinas: como chegar ao topo do Maps")]: [
    "Em Campinas, quem pesquisa um serviço no Google decide olhando três resultados: os três perfis que aparecem no topo do mapa. Estar em quarto lugar, na prática, é estar fora. A gestão de Google Meu Negócio existe para disputar esse espaço todos os dias, e não uma vez por ano.",
    "O trabalho começa pelo básico bem feito: nome exatamente como na fachada (sem palavra-chave forçada, que é motivo de suspensão), categoria principal alinhada ao serviço que você quer vender, categorias secundárias completas, serviços descritos com as palavras que o cliente digita, horários, atributos e área de atendimento. É essa base que informa ao Google para quais buscas o seu perfil é relevante em Campinas.",
    "Depois vem a constância, que é o que separa o perfil do primeiro lugar do perfil parado: fotos e vídeos novos de fachada, interior, equipe e antes/depois; postagens semanais de oferta, novidade e evento; perguntas e respostas populadas antes que um terceiro ocupe o espaço; e resposta em 100% das avaliações, inclusive nas negativas.",
    "Avaliações são o combustível do destaque. Um fluxo simples de coleta — QR code no balcão, mensagem no WhatsApp após o atendimento e link direto para avaliar — costuma dobrar o volume de avaliações novas em 60 dias. O que o Google observa não é apenas a nota, mas a frequência: perfis que recebem avaliações toda semana ganham posição sobre perfis com 200 avaliações antigas.",
    "Por fim, medição. Todo mês olhamos ligações, pedidos de rota, cliques no site, mensagens no WhatsApp e as buscas que trouxeram o cliente. Se o volume de rotas cresce e a ligação não, o problema é no telefone; se a impressão cresce e o clique não, o problema é na foto de capa e na primeira linha do perfil. É esse ciclo de leitura e ajuste que sustenta o topo do Maps.",
    "Se você quer ver onde o seu perfil está perdendo posição em Campinas hoje, fazemos a análise gratuita em 5 minutos e mostramos o plano de ação — sem compromisso.",
  ],
  [slugify("Perfil suspenso no Google Meu Negócio: os 3 motivos e o método de recurso")]: [
    "Perfil suspenso significa desaparecer do Google Maps e da busca local de um dia para o outro: sem ligações, sem pedidos de rota e com as avaliações fora do ar. Em nichos de emergência — chaveiro, guincho, desentupidora — e em serviços como advogado e clínica, cada dia fora do mapa é faturamento perdido.",
    "Motivo 1: nome do perfil inflado. Nome com palavra-chave e cidade (do tipo “Chaveiro 24h Barato em ...”) viola diretamente as diretrizes de representação. É a causa mais comum e a mais fácil de o concorrente denunciar. O nome deve ser o mesmo da fachada e dos documentos.",
    "Motivo 2: endereço não elegível. Endereço virtual, caixa postal, coworking compartilhado, endereço duplicado com outra empresa ou endereço residencial exibido em negócio que atende no cliente. Nesse caso a correção é estrutural: o perfil precisa ser reconfigurado como negócio de área de atendimento, sem exibir o endereço.",
    "Motivo 3: comportamento suspeito e denúncia de concorrente. Alterações em massa (nome, endereço e telefone mudados juntos), categoria incompatível com o serviço prestado e avaliações vindas de contas suspeitas acionam o sistema automático. Em nichos de alto risco, a denúncia de concorrente é rotina.",
    "Nosso método de recurso tem três etapas. Primeiro o diagnóstico: auditoria do histórico de edições e do perfil para achar a causa real, sem chute — recorrer sem corrigir a causa quase sempre resulta em nova negativa. Segundo, o recurso técnico: dossiê com CNPJ ou MEI, comprovante de endereço, contrato de aluguel, foto da fachada com identificação visível e, quando o segmento exige, alvará e notas fiscais, enviado no formulário de reinstatement e acompanhado até a decisão.",
    "Terceiro, a reconstrução: nome, categoria, serviços, fotos, avaliações e postagens ajustados conforme as diretrizes para o perfil não cair novamente. Perfil reativado sem correção estrutural volta a ser suspenso — normalmente em poucas semanas.",
    "Prazos reais: com documentação completa, a resposta do Google costuma sair entre 48 horas e alguns dias úteis; casos com nova verificação por vídeo podem levar de 2 a 4 semanas. As avaliações não são perdidas — ficam ocultas e voltam com a reativação.",
    "Se o seu perfil está suspenso agora, fale com nossa equipe pelo WhatsApp: fazemos o diagnóstico gratuito da causa e informamos o caminho de reativação antes de qualquer contratação.",
  ],
  [slugify("Como colocar empresa no Google Maps em 48h e verificada")]: [
    "Colocar a empresa no Google Maps é gratuito, mas o que trava a maioria dos negócios não é o cadastro: é a verificação. Vídeo gravado fora das exigências, endereço não elegível, nome com palavra-chave e dados divergentes do CNPJ fazem o Google reprovar a tentativa — e cada reprovação aumenta o risco de o perfil nascer suspenso.",
    "Antes de criar qualquer coisa, cheque a elegibilidade. Existem dois tipos de perfil: negócio com atendimento no local (loja, clínica, escritório) e negócio com área de atendimento (chaveiro, guincho, diarista, eletricista). Escolher o tipo errado é o que faz o endereço residencial aparecer no mapa ou a verificação ser negada.",
    "No cadastro, use o nome exatamente como está na fachada e nos documentos. Preencha telefone e site iguais aos usados no CNPJ e no restante da web. Escolha a categoria principal que descreve o serviço que você quer vender e complete as secundárias.",
    "A verificação por vídeo é a etapa decisiva e tem roteiro: mostre a placa da rua ou o entorno, aproxime da fachada com a identificação visível, entre no local sem cortar a gravação, mostre equipamentos e materiais de trabalho, e finalize exibindo um documento da empresa junto ao ambiente. Gravação única, sem edição, com boa luz. Feito assim, a aprovação sai normalmente em até 48h úteis.",
    "Aprovado o perfil, o trabalho de aparecer começa. Cadastre serviços com as palavras-chave que o cliente pesquisa, horários, atributos, área de atendimento e o link do WhatsApp. Publique de 10 a 20 fotos reais e as primeiras postagens. E monte um fluxo de primeiras avaliações com QR code: perfil novo sem avaliação não disputa o mapa.",
    "Erros que colocam perfil novo em risco: nome inflado com palavra-chave e cidade, endereço virtual ou coworking como sede, telefone diferente do documento, categoria genérica e perfil criado e abandonado sem fotos nem posts.",
    "Se quiser que a gente faça o cadastro, o roteiro do vídeo e a verificação por você, fale com nossa equipe pelo WhatsApp e receba a análise gratuita antes de começar.",
  ],
};






/** FAQs específicas por artigo (exibidas no post e enviadas como FAQPage no JSON-LD). */
const POST_FAQS: Record<string, PostFaq[]> = {
  [slugify("Perfil suspenso no Google: como recuperar")]: [
    {
      q: "Vocês recuperam perfil de empresa suspenso no Google?",
      a: "Sim. Recuperamos perfis do Google Meu Negócio (Google Business Profile) suspensos, em suspensão soft ou hard. Analisamos a causa, corrigimos o que gerou a penalidade e conduzimos todo o recurso de reativação junto ao Google até a volta do perfil ao mapa.",
    },
    {
      q: "Quanto tempo leva para reativar um perfil suspenso?",
      a: "A resposta do Google normalmente sai entre 3 e 15 dias úteis após o envio do formulário de reativação. Casos que exigem nova verificação por vídeo ou cartão-postal podem levar de 2 a 4 semanas.",
    },
    {
      q: "Quais documentos são necessários para o recurso?",
      a: "Geralmente CNPJ ou MEI, comprovante de endereço, contrato de aluguel, foto da fachada com identificação visível e, quando o segmento exige, alvará e notas fiscais. Organizamos toda a documentação antes do envio para aumentar a chance de aprovação.",
    },
    {
      q: "Posso criar um perfil novo em vez de recuperar o suspenso?",
      a: "Não é recomendado. Criar um perfil duplicado sobre um perfil suspenso costuma gerar nova suspensão e prejudica o histórico do negócio. O caminho seguro é corrigir a causa e enviar um recurso bem documentado.",
    },
    {
      q: "Por que meu perfil foi suspenso sem aviso?",
      a: "As causas mais comuns são endereço não elegível (coworking, residência), palavra-chave forçada no nome da empresa, mudanças bruscas de nome, endereço ou categoria, mais de um perfil no mesmo endereço e denúncias de concorrentes em segmentos de risco.",
    },
    {
      q: "O perfil volta a aparecer nas mesmas posições depois da reativação?",
      a: "Nem sempre de imediato. Após a reativação trabalhamos a reconstrução do posicionamento com fotos, postagens, avaliações e SEO local até o perfil voltar a disputar as primeiras posições no Google Maps.",
    },
  ],
  [slugify("Recuperamos perfil suspenso de empresa no Google")]: [
    {
      q: "Vocês realmente recuperam perfil suspenso de empresa no Google?",
      a: "Sim. É um dos nossos serviços principais. Analisamos a causa da suspensão, corrigimos o que gerou a penalidade, montamos a documentação e enviamos o recurso oficial (Reinstatement Request) acompanhando até a decisão do Google.",
    },
    {
      q: "Qual a diferença entre suspensão soft e hard?",
      a: "Na soft o perfil continua no painel, mas sai do Google Maps e da busca. Na hard o perfil desaparece e o acesso é bloqueado, exigindo recurso documentado e, com frequência, nova verificação por vídeo.",
    },
    {
      q: "Quanto tempo leva a reativação?",
      a: "Normalmente de 3 a 15 dias úteis após o envio do recurso. Quando o Google exige nova verificação por vídeo ou cartão-postal, o prazo pode chegar a 4 semanas.",
    },
    {
      q: "Quais documentos vocês precisam?",
      a: "CNPJ ou MEI, comprovante de endereço, contrato de locação, fotos da fachada com identificação visível e, em segmentos regulados, alvará e notas fiscais. Organizamos tudo antes do envio.",
    },
    {
      q: "Já tentei recuperar sozinho e fui negado. Ainda dá para reverter?",
      a: "Na maioria dos casos sim. Recursos negados costumam falhar porque a causa não foi corrigida antes do pedido. Refazemos o diagnóstico, ajustamos o perfil e reenviamos um recurso mais bem construído.",
    },
    {
      q: "Quanto custa o serviço de recuperação?",
      a: "A análise inicial é gratuita: você envia nome da empresa e cidade pelo WhatsApp e dizemos se há chance real de reativação. O valor do serviço é apresentado só depois desse diagnóstico, conforme a complexidade do caso.",
    },
  ],
  [slugify("MKT Digital para empresa local: agência de mkt digital em Campinas")]: [
    {
      q: "O que é mkt digital para empresa local?",
      a: "É o marketing digital focado em quem vende para clientes da própria cidade ou região: otimização do perfil no Google Meu Negócio, SEO local no site (buscas por bairro e “perto de mim”) e Google Ads Local. O objetivo é gerar ligação, mensagem no WhatsApp e orçamento, não apenas alcance.",
    },
    {
      q: "Vocês são uma agência de marketing em Campinas?",
      a: "Sim. Nossa sede é em Campinas - SP e atendemos empresas de Campinas, Sumaré, Hortolândia, Valinhos, Indaiatuba, Americana e região — além de qualquer cidade do Brasil, com atendimento 100% online.",
    },
    {
      q: "Como colocar minha empresa no Google?",
      a: "Criamos ou reivindicamos o perfil no Google Meu Negócio, fazemos a verificação (inclusive por vídeo), configuramos categoria principal e secundárias, serviços, produtos, fotos e horários, e ligamos o perfil a páginas locais do site. Assim a empresa passa a aparecer no Google Maps e na busca da sua cidade.",
    },
    {
      q: "Vocês atendem e-commerce também?",
      a: "Sim. Para e-commerce trabalhamos Google Ads Shopping e Performance Max, feed de produtos, SEO de categorias e produtos e integração com WhatsApp — sempre com rastreamento de origem para medir o retorno.",
    },
    {
      q: "Em quanto tempo aparecem os primeiros resultados?",
      a: "No Google Meu Negócio costumamos ver ganho de posição entre 30 e 60 dias. SEO orgânico do site leva de 3 a 6 meses para maturar. Com Google Ads é possível receber ligações e mensagens no mesmo dia da ativação.",
    },
    {
      q: "Quanto custa contratar uma agência de mkt digital?",
      a: "Depende do escopo (só gestão de perfil, SEO local completo, Ads ou pacote combinado) e da concorrência da sua cidade. A análise inicial é gratuita: enviamos o diagnóstico e a proposta pelo WhatsApp, sem compromisso.",
    },
  ],
  [slugify("Sua empresa é recomendada pelo Gemini? Como aparecer nas buscas de IA")]: [
    {
      q: "Como fazer minha empresa aparecer nas respostas do Gemini e do ChatGPT?",
      a: "É preciso ter sinais públicos fortes e consistentes: ficha do Google Perfil da Empresa completa, avaliações recentes respondidas de forma humana, conteúdo de decisão no site (comparativos, prazos, o que está incluído, FAQ), dados estruturados como LocalBusiness e FAQPage, NAP idêntico em todos os canais e menções do seu nome em diretórios, fóruns e comparativos.",
    },
    {
      q: "SEO para IA é diferente de SEO tradicional?",
      a: "É uma evolução, não uma substituição. A base técnica é a mesma (site rápido, HTML semântico, dados estruturados, autoridade), mas a IA privilegia respostas diretas, informação verificável e consistência entre fontes. Conteúdo raso e genérico deixa de ser citado.",
    },
    {
      q: "O que é conteúdo MOFU e BOFU e por que a IA valoriza isso?",
      a: "MOFU é o conteúdo de consideração (comparativos, critérios de escolha, prazos) e BOFU é o de decisão (preços, escopo, provas, como contratar). Assistentes de IA recomendam quem responde essas dúvidas com clareza, porque é isso que resolve a pergunta do usuário que já está pronto para comprar.",
    },
    {
      q: "As avaliações do Google influenciam nas recomendações de IA?",
      a: "Sim. Avaliações recentes e respostas humanas indicam empresa ativa e confiável. Volume antigo sem movimento vale menos do que um fluxo constante de novas avaliações nos últimos meses.",
    },
    {
      q: "O que é llms.txt e o meu site precisa disso?",
      a: "É um arquivo público que descreve sua empresa, serviços, contato e estrutura do site em formato simples para agentes de IA. Não substitui bom conteúdo, mas facilita a leitura correta das suas informações. Implantamos esse arquivo em todos os projetos que atendemos.",
    },
    {
      q: "Em quanto tempo minha empresa começa a aparecer nas buscas com IA?",
      a: "Com perfil otimizado e conteúdo publicado, as primeiras citações costumam aparecer entre 30 e 90 dias, acompanhando o ganho de posição no Google Maps e no orgânico — as IAs se apoiam nas mesmas fontes que já indexam seu negócio.",
    },
    {
      q: "Vocês fazem esse trabalho de posicionamento em IA?",
      a: "Sim. Preparamos perfil, site, dados estruturados e conteúdo de decisão para sua empresa ser citada por Gemini, ChatGPT, Perplexity, Copilot e pelas AI Overviews do Google. A análise inicial do posicionamento é gratuita pelo WhatsApp.",
    },
  ],
};


/** Mensagem pré-preenchida do WhatsApp por artigo. */
const POST_CTA: Record<string, { label: string; mensagem: string }> = {
  [slugify("Perfil suspenso no Google: como recuperar")]: {
    label: "Recuperar meu perfil suspenso agora",
    mensagem:
      "Olá! Meu perfil de empresa foi suspenso no Google. Quero a análise gratuita para recuperar o perfil. Nome da empresa e cidade:",
  },
  [slugify("Recuperamos perfil suspenso de empresa no Google")]: {
    label: "Quero recuperar meu perfil suspenso",
    mensagem:
      "Olá! Vi que vocês recuperam perfil suspenso de empresa no Google. Quero a análise gratuita do meu caso. Nome da empresa e cidade:",
  },
  [slugify("MKT Digital para empresa local: agência de mkt digital em Campinas")]: {
    label: "Quero minha análise gratuita no Google",
    mensagem:
      "Olá! Quero contratar mkt digital para minha empresa local e receber a análise gratuita do meu perfil no Google. Nome da empresa e cidade:",
  },
  [slugify("Sua empresa é recomendada pelo Gemini? Como aparecer nas buscas de IA")]: {
    label: "Quero ser recomendado pelas IAs",
    mensagem:
      "Olá! Quero que minha empresa seja recomendada pelo Gemini e pelo ChatGPT. Quero a análise gratuita do meu posicionamento local e em buscas com IA. Nome da empresa e cidade:",
  },
};



/** Datas editoriais estáveis: cadência semanal a partir da primeira publicação. */
const EDITORIAL_START = Date.UTC(2026, 0, 6);
const EDITORIAL_STEP_MS = 7 * 24 * 60 * 60 * 1000;
const EDITORIAL_LAST = Date.UTC(2026, 7, 12);

function isoDate(ms: number) {
  return new Date(ms).toISOString().slice(0, 10);
}

export const POSTS: Post[] = [
  ...POSTS_2026.map((p) => ({
    slug: slugify(p.title),
    title: p.title,
    description: p.description,
    datePublished: p.datePublished,
    dateModified: p.datePublished,
    faqs: p.faqs,
    cta: p.cta,
    body: p.body,
  })),
  ...POSTS_RAW.map(([title, description], i) => {
    const publicado = Math.min(EDITORIAL_START + i * EDITORIAL_STEP_MS, EDITORIAL_LAST);
    return {
      slug: slugify(title),
      title,
      description,
      datePublished: isoDate(publicado),
      dateModified: isoDate(Math.max(publicado, EDITORIAL_LAST)),
      faqs: POST_FAQS[slugify(title)],
      cta: POST_CTA[slugify(title)],
      body: POST_BODIES[slugify(title)] ?? [
        `${description} Neste guia da ${BRAND} reunimos o que aplicamos todos os dias em empresas locais de todo o Brasil: diagnóstico, execução e otimização mensal com foco em ligação, mensagem no WhatsApp e orçamento — não apenas em cliques.`,
        "O ponto de partida é sempre o mesmo: entender o negócio, o raio de atendimento e o cliente ideal. Sem essa escuta ativa, qualquer otimização vira palpite. A partir do diagnóstico, priorizamos as ações com maior impacto em visibilidade real: categorias e informações do perfil, provas sociais (avaliações), conteúdo local com intenção comercial e velocidade do site.",
        "Na prática, os três pilares que sustentam o primeiro lugar na busca local são proximidade, relevância e destaque. Proximidade você não controla, mas relevância e destaque sim — e é aí que a estratégia técnica faz diferença: dados consistentes, conteúdo específico por cidade e bairro, e sinais de autoridade construídos com constância.",
        "Se você quer saber exatamente onde seu perfil está perdendo posição hoje, fazemos uma análise gratuita e mostramos o plano de ação. Fale com nossa equipe pelo WhatsApp e receba o diagnóstico do seu negócio na sua cidade.",
      ],
    };
  }),
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);


export const SERVICOS = [
  {
    nome: "Gestão de Perfil Google Meu Negócio",
    desc: "Categorias corretas, palavras-chave locais, fotos profissionais, postagens semanais e gestão de avaliações para liderar o mapa.",
  },
  {
    nome: "Gestão de Google Ads Local",
    desc: "Search, Performance Max e campanhas locais focadas em ligações, WhatsApp e vendas com o menor custo por lead.",
  },
  {
    nome: "SEO Local",
    desc: "Otimização on-page, off-page e técnica para buscas 'perto de mim' e por bairro.",
  },
  {
    nome: "Sites de Alta Conversão",
    desc: "Sites e landing pages rápidas, otimizadas para Google e integradas ao WhatsApp.",
  },
];
