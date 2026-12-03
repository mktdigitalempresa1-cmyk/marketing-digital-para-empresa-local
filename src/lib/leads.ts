import { supabase } from "@/integrations/supabase/client";
import { localSlug } from "@/lib/analytics";

export const STATUS_LEAD = ["novo", "em_contato", "qualificado", "fechado", "perdido"] as const;
export type StatusLead = (typeof STATUS_LEAD)[number];

export const STATUS_ROTULO: Record<StatusLead, string> = {
  novo: "Novo",
  em_contato: "Em contato",
  qualificado: "Qualificado",
  fechado: "Fechado",
  perdido: "Perdido",
};

export type Lead = {
  id: string;
  created_at: string;
  nome: string;
  empresa: string;
  cidade: string;
  city_slug: string;
  segmento: string;
  nicho: string;
  whatsapp: string;
  email: string;
  site: string;
  google_perfil: string;
  mensagem: string;
  pagina: string;
  canal: string;
  status: string;
  observacoes: string;
  ga4_event: string;
};

export type NovoLead = {
  nome: string;
  empresa: string;
  cidade: string;
  segmento: string;
  whatsapp: string;
  email?: string;
  site?: string;
  googlePerfil?: string;
  mensagem?: string;
  pagina: string;
  canal: "whatsapp" | "email";
};

export async function registrarLead(d: NovoLead) {
  const { error } = await supabase.from("leads").insert({
    nome: d.nome,
    empresa: d.empresa,
    cidade: d.cidade,
    city_slug: localSlug(d.cidade),
    segmento: d.segmento,
    nicho: localSlug(d.segmento),
    whatsapp: d.whatsapp,
    email: d.email ?? "",
    site: d.site ?? "",
    google_perfil: d.googlePerfil ?? "",
    mensagem: d.mensagem ?? "",
    pagina: d.pagina,
    canal: d.canal,
    ga4_event: "generate_lead",
  });
  if (error) throw error;
}

export async function listarLeads() {
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1000);
  if (error) throw error;
  return (data ?? []) as Lead[];
}

export async function atualizarLead(id: string, patch: { status?: string; observacoes?: string }) {
  const { data, error } = await supabase.from("leads").update(patch).eq("id", id).select("id").single();
  if (error) throw error;
  if (!data) throw new Error("Acesso restrito ao administrador.");
}

/** Link direto para o relatório do evento no GA4 (Admin → Eventos / exploração). */
export function ga4EventoUrl(lead: Lead) {
  const params = new URLSearchParams({
    "params.eventName": lead.ga4_event,
    "params.citySlug": lead.city_slug,
  });
  return `https://analytics.google.com/analytics/web/#/analysis/events?${params.toString()}`;
}
