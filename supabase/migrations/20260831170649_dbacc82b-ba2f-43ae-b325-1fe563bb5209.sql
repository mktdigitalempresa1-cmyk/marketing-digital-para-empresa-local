CREATE TABLE public.page_events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  tipo TEXT NOT NULL CHECK (tipo IN ('pageview','whatsapp_click')),
  path TEXT NOT NULL,
  grupo TEXT NOT NULL DEFAULT 'outro',
  secao TEXT NOT NULL DEFAULT '',
  city_slug TEXT NOT NULL DEFAULT '',
  nicho TEXT NOT NULL DEFAULT '',
  referrer TEXT NOT NULL DEFAULT ''
);

GRANT INSERT ON public.page_events TO anon;
GRANT INSERT, SELECT ON public.page_events TO authenticated;
GRANT ALL ON public.page_events TO service_role;

ALTER TABLE public.page_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Qualquer visitante pode registrar evento"
  ON public.page_events FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Usuarios autenticados leem os eventos"
  ON public.page_events FOR SELECT TO authenticated USING (true);

CREATE INDEX page_events_created_at_idx ON public.page_events (created_at DESC);
CREATE INDEX page_events_path_idx ON public.page_events (path);