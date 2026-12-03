import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const ASSISTENTES = ["ChatGPT", "Gemini", "Perplexity", "Copilot"] as const;

export const simularIa = createServerFn({ method: "POST" })
  .validator((data: unknown) =>
    z
      .object({
        nicho: z.string().min(2).max(60),
        cidade: z.string().min(2).max(60),
        assistente: z.enum(ASSISTENTES).default("ChatGPT"),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { simularRespostaIa } = await import("./ia.server");
    return simularRespostaIa(data);
  });

export const perguntarSeoLocal = createServerFn({ method: "POST" })
  .validator((data: unknown) =>
    z
      .object({
        mensagens: z
          .array(
            z.object({
              role: z.enum(["user", "assistant"]),
              content: z.string().min(1).max(2000),
            }),
          )
          .min(1)
          .max(20),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { responderSeoLocal } = await import("./ia.server");
    return responderSeoLocal(data.mensagens);
  });
