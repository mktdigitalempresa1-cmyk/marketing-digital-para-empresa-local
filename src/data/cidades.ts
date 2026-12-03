import cidades from "./cidades.json";
import type { Cidade } from "./site";

/**
 * Base completa de municípios (arquivo grande ~350 KB).
 * Importe SOMENTE em rotas que realmente listam/consultam cidades,
 * para não incluir esse JSON no bundle da home.
 */
export const CIDADES = cidades as Cidade[];

export const cidadeBySlug = (slug: string) => CIDADES.find((c) => c.slug === slug);

export const cidadesDoEstado = (sigla: string) => CIDADES.filter((c) => c.uf === sigla);
