DROP POLICY IF EXISTS "Qualquer visitante pode enviar lead" ON public.leads;
CREATE POLICY "Qualquer visitante pode enviar lead" ON public.leads
FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'novo' AND observacoes = ''
  AND char_length(btrim(nome)) BETWEEN 1 AND 200
  AND char_length(btrim(empresa)) BETWEEN 1 AND 200
  AND char_length(btrim(cidade)) BETWEEN 1 AND 200
  AND char_length(btrim(whatsapp)) BETWEEN 8 AND 40
  AND char_length(email) <= 320 AND char_length(site) <= 500
  AND char_length(mensagem) <= 5000 AND char_length(google_perfil) <= 1000
  AND char_length(pagina) <= 500 AND char_length(segmento) <= 200
  AND char_length(nicho) <= 200 AND char_length(city_slug) <= 200
  AND char_length(canal) <= 50 AND char_length(ga4_event) <= 100
);

DROP POLICY IF EXISTS "Qualquer visitante pode registrar evento" ON public.page_events;
CREATE POLICY "Qualquer visitante pode registrar evento" ON public.page_events
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(tipo)) BETWEEN 1 AND 100
  AND char_length(btrim(path)) BETWEEN 1 AND 500
  AND char_length(grupo) <= 100 AND char_length(secao) <= 200
  AND char_length(city_slug) <= 200 AND char_length(nicho) <= 200
  AND char_length(referrer) <= 1000
);

DROP POLICY IF EXISTS "Usuarios autenticados leem os eventos" ON public.page_events;
CREATE POLICY "Administradores leem os eventos" ON public.page_events
FOR SELECT TO authenticated
USING (public.has_role((SELECT auth.uid()), 'admin'::app_role));