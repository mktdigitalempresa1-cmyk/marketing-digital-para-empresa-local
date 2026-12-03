\set ON_ERROR_STOP on
-- Live database assertions runnable with a read-only diagnostics connection.
SELECT 1 / CASE WHEN count(*) = 3 AND bool_and(
  roles = ARRAY['authenticated']::name[]
  AND qual LIKE '%has_role%'
  AND qual LIKE '%admin%'
  AND (cmd <> 'UPDATE' OR (with_check LIKE '%has_role%' AND with_check LIKE '%admin%'))
) THEN 1 ELSE 0 END AS admin_only_select_update_delete
FROM pg_policies WHERE schemaname = 'public' AND tablename = 'leads' AND cmd IN ('SELECT', 'UPDATE', 'DELETE', 'ALL');

SELECT 1 / CASE WHEN count(*) = 1 AND bool_and(
  roles @> ARRAY['anon','authenticated']::name[] AND with_check = 'true'
) THEN 1 ELSE 0 END AS public_intake_preserved
FROM pg_policies WHERE schemaname = 'public' AND tablename = 'leads' AND cmd = 'INSERT';

SELECT 1 / CASE WHEN count(*) = 0 THEN 1 ELSE 0 END AS no_self_promotion
FROM information_schema.role_table_grants
WHERE table_schema = 'public' AND table_name = 'user_roles'
  AND grantee IN ('anon', 'authenticated', 'PUBLIC') AND privilege_type IN ('INSERT', 'UPDATE', 'DELETE');

SELECT 1 / CASE WHEN count(*) = 2 AND bool_and(relrowsecurity) THEN 1 ELSE 0 END AS rls_enabled
FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public' AND c.relname IN ('leads', 'user_roles');
\echo 'PASS: admin-only management, public intake, protected roles, RLS enabled.'