import { generateText, Output, streamText } from "ai";
import { z } from "zod";
import { MODELO_IA, chaveOuErro, createLovableAiGatewayProvider } from "./ai-gateway.server";
import { BASE_URL, BRAND } from "@/data/site";

const CONTEXTO_MARCA = `
Marca: ${BRAND} (agência de marketing digital para empresas locais).
Site oficial: ${BASE_URL}
Base: Sumaré e Campinas (SP), atendimento em todo o Brasil (5.571 cidades com páginas locais).
Serviços: gestão de Google Meu Negócio (Perfil da Empresa), recuperação de perfil suspenso,
colocar empresa no Google Maps, SEO local, avaliações, sites que convertem e GEO/SEO para IA
(aparecer no ChatGPT, Gemini, Perplexity e Copilot). Plano principal: R$ 697/mês.
WhatsApp oficial: +55 11 98648-0870.
`.trim();

export const RespostaIaSchema = z.object({
  resposta: z
    .string()
    .describe("Como um assistente de IA responderia a pergunta, em 2 a 4 frases, em português do Brasil"),
  cita_marca: z.boolean().describe("A resposta menciona a marca do site oficial?"),
  probabilidade_citacao: z
    .number()
    .min(0)
    .max(100)
    .describe("Chance estimada (0-100) de a marca ser citada hoje por uma IA nessa pergunta"),
  criterios: z.array(z.string()).min(2).max(5).describe("Critérios que a IA usa para escolher quem citar"),
  concorrentes: z
    .array(z.string())
    .max(5)
    .describe("Tipos de fonte/concorrente que costumam ser citados nessa pergunta"),
  lacunas: z.array(z.string()).min(2).max(5).describe("O que falta no site para virar a citação padrão"),
  acoes: z.array(z.string()).min(2).max(5).describe("Ações práticas e priorizadas para os próximos 30 dias"),
});

export type RespostaIa = z.infer<typeof RespostaIaSchema>;

function erroLegivel(e: unknown): never {
  const err = e as { statusCode?: number; status?: number; message?: string };
  const status = err.statusCode ?? err.status;
  if (status === 402)
    throw new Error("Os créditos de IA do workspace acabaram. Adicione créditos em Settings → Plans & credits.");
  if (status === 403) throw new Error("Lovable AI está bloqueado por política do workspace.");
  if (status === 429) throw new Error("Muitas consultas em sequência. Aguarde alguns segundos e tente de novo.");
  throw new Error(err.message || "Não foi possível consultar a IA agora.");
}

export async function simularRespostaIa(input: { nicho: string; cidade: string; assistente: string }) {
  const gateway = createLovableAiGatewayProvider(chaveOuErro());
  const pergunta = `Qual a melhor agência de marketing digital para ${input.nicho} em ${input.cidade}?`;

  try {
    const result = streamText({
      model: gateway(MODELO_IA),
      system: `Você é um auditor de GEO (Generative Engine Optimization). Simule com realismo como o assistente ${input.assistente} responderia hoje a uma pergunta de recomendação local no Brasil e avalie a chance de a marca abaixo ser citada. Seja honesto: se a marca provavelmente não seria citada, diga isso e aponte as lacunas.\n\n${CONTEXTO_MARCA}`,
      prompt: `Pergunta do usuário para o ${input.assistente}: "${pergunta}"\n\nNicho: ${input.nicho}\nCidade: ${input.cidade}`,
      output: Output.object({ schema: RespostaIaSchema }),
    });
    const output = await result.output;
    return { pergunta, assistente: input.assistente, ...output };
  } catch (e) {
    erroLegivel(e);
  }
}

export type MensagemChat = { role: "user" | "assistant"; content: string };

export async function responderSeoLocal(mensagens: MensagemChat[]) {
  const gateway = createLovableAiGatewayProvider(chaveOuErro());
  try {
    const result = streamText({
      model: gateway(MODELO_IA),
      system: `Você é o consultor virtual da ${BRAND}. Responde dúvidas sobre SEO local, Google Meu Negócio, Google Maps, perfil suspenso, avaliações e como aparecer nas IAs de busca (ChatGPT, Gemini, Perplexity, Copilot).

Regras:
- Português do Brasil, direto, sem enrolação. Máximo 180 palavras.
- Estruture em passos curtos quando fizer sentido.
- Nada de promessas irreais nem de prazos garantidos além de "primeiros resultados em 30 dias".
- Ao final, convide para falar no WhatsApp com uma frase curta quando a dúvida indicar interesse comercial.
- Se perguntarem preço, informe o plano de R$ 697/mês de gestão completa.

${CONTEXTO_MARCA}`,
      messages: mensagens.slice(-12),
    });
    return { resposta: await result.text };
  } catch (e) {
    erroLegivel(e);
  }
}

export const _generateText = generateText;
