import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const getRelatorioMensal = createServerFn({ method: "GET" })
  .validator((data: unknown) =>
    z
      .object({ dias: z.number().int().min(7).max(90).default(30), siteUrl: z.string().optional() })
      .parse(data ?? {}),
  )
  .handler(async ({ data }) => {
    const { relatorioMensal } = await import("./painel.server");
    return relatorioMensal(data.dias, data.siteUrl);
  });

export const getAuditoriaSeo = createServerFn({ method: "GET" }).handler(async () => {
  const { auditoriaSeo } = await import("./painel.server");
  return auditoriaSeo();
});
