-- Integration tests run against PostgreSQL; every fixture is rolled back.
\set ON_ERROR_STOP on
BEGIN;
INSERT INTO auth.users (id) VALUES
  ('00000000-0000-4000-8000-000000000697'),
  ('00000000-0000-4000-8000-000000000698');
INSERT INTO public.user_roles (user_id, role)
VALUES ('00000000-0000-4000-8000-000000000697', 'admin');

SET LOCAL ROLE anon;
INSERT INTO public.leads (id, nome, empresa, cidade, whatsapp)
VALUES ('00000000-0000-4000-8000-000000000699', 'Security test', 'Test', 'Campinas', '5511000000000');
DO $$ BEGIN
  BEGIN
    PERFORM id FROM public.leads;
    RAISE EXCEPTION 'Anonymous users must not read leads';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;
RESET ROLE;

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000698', true);
DO $$ DECLARE affected integer; BEGIN
  IF public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Regular user became admin'; END IF;
  IF EXISTS (SELECT 1 FROM public.leads) THEN RAISE EXCEPTION 'Regular user can read leads'; END IF;
  UPDATE public.leads SET status = 'fechado' WHERE id = '00000000-0000-4000-8000-000000000699';
  GET DIAGNOSTICS affected = ROW_COUNT;
  IF affected <> 0 THEN RAISE EXCEPTION 'Regular user can update leads'; END IF;
  DELETE FROM public.leads WHERE id = '00000000-0000-4000-8000-000000000699';
  GET DIAGNOSTICS affected = ROW_COUNT;
  IF affected <> 0 THEN RAISE EXCEPTION 'Regular user can delete leads'; END IF;
  BEGIN
    INSERT INTO public.user_roles (user_id, role) VALUES (auth.uid(), 'admin');
    RAISE EXCEPTION 'Regular user can assign admin role';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;

SELECT set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000697', true);
DO $$ DECLARE affected integer; BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Admin role not recognized'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.leads WHERE id = '00000000-0000-4000-8000-000000000699') THEN
    RAISE EXCEPTION 'Admin cannot read leads';
  END IF;
  UPDATE public.leads SET status = 'fechado' WHERE id = '00000000-0000-4000-8000-000000000699';
  GET DIAGNOSTICS affected = ROW_COUNT;
  IF affected <> 1 THEN RAISE EXCEPTION 'Admin cannot update lead'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.leads WHERE id = '00000000-0000-4000-8000-000000000699' AND status = 'fechado') THEN
    RAISE EXCEPTION 'Admin update did not persist';
  END IF;
  DELETE FROM public.leads WHERE id = '00000000-0000-4000-8000-000000000699';
  GET DIAGNOSTICS affected = ROW_COUNT;
  IF affected <> 1 THEN RAISE EXCEPTION 'Admin cannot delete lead'; END IF;
END $$;
ROLLBACK;
\echo 'PASS: public intake; non-admin denial; no self-promotion; admin read/update/delete.'