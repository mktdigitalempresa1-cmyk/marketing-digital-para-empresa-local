import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

/** Provider do Lovable AI Gateway (apenas servidor — a chave nunca vai para o navegador). */
export function createLovableAiGatewayProvider(apiKey: string) {
  return createOpenAICompatible({
    name: "lovable",
    baseURL: "https://ai.gateway.lovable.dev/v1",
    headers: { "Lovable-API-Key": apiKey },
    supportsStructuredOutputs: true,
  });
}

export const MODELO_IA = "google/gemini-3.7-flash";

export function chaveOuErro() {
  const key = process.env["LOVABLE_API_KEY"];
  if (!key) throw new Error("Lovable AI não está configurado neste projeto (LOVABLE_API_KEY ausente).");
  return key;
}
