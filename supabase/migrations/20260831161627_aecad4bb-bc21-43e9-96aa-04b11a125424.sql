CREATE TABLE public.leads (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  nome text NOT NULL,
  empresa text NOT NULL,
  cidade text NOT NULL,
  city_slug text NOT NULL DEFAULT '',
  segmento text NOT NULL DEFAULT '',
  nicho text NOT NULL DEFAULT '',
  whatsapp text NOT NULL,
  email text NOT NULL DEFAULT '',
  site text NOT NULL DEFAULT '',
  mensagem text NOT NULL DEFAULT '',
  pagina text NOT NULL DEFAULT '',
  canal text NOT NULL DEFAULT 'whatsapp',
  status text NOT NULL DEFAULT 'novo',
  observacoes text NOT NULL DEFAULT '',
  ga4_event text NOT NULL DEFAULT 'generate_lead'
);

CREATE INDEX leads_city_slug_idx ON public.leads (city_slug);
CREATE INDEX leads_nicho_idx ON public.leads (nicho);
CREATE INDEX leads_created_at_idx ON public.leads (created_at DESC);

GRANT INSERT ON public.leads TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.leads TO authenticated;
GRANT ALL ON public.leads TO service_role;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Qualquer visitante pode enviar lead" ON public.leads
  FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Logados podem ver leads" ON public.leads
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Logados podem atualizar leads" ON public.leads
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Logados podem excluir leads" ON public.leads
  FOR DELETE TO authenticated USING (true);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER leads_set_updated_at
  BEFORE UPDATE ON public.leads
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
