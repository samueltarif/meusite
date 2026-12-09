-- ═══════════════════════════════════════════════════════════════════
-- ROLLBACK DAS MIGRAÇÕES security_rls_hardening_policies + security_rls_revoke_grants
-- Restaura as políticas, privilégios e definições anteriores
-- observados antes da aplicação no projeto mwrtluebbiyrmjrqwhut.
-- Usar apenas em caso de emergência / incompatibilidade.
-- ═══════════════════════════════════════════════════════════════════

-- 1. Reverter privilégios de public.campanha_gmk_leads
GRANT SELECT, INSERT, UPDATE, DELETE, REFERENCES, TRIGGER, TRUNCATE
  ON TABLE public.campanha_gmk_leads TO anon, authenticated, service_role;

-- 2. Reverter políticas e privilégios de public.page_views
GRANT SELECT, INSERT, UPDATE, DELETE, REFERENCES, TRIGGER, TRUNCATE
  ON TABLE public.page_views TO anon, authenticated, service_role;

ALTER POLICY "Permitir insercao publica em page_views"
  ON public.page_views
  TO public
  WITH CHECK (true);

ALTER POLICY "Permitir leitura publica/servico em page_views"
  ON public.page_views
  TO public
  USING (true);

-- 3. Reverter public.link_clicks
DROP POLICY IF EXISTS "Service role full access to link_clicks" ON public.link_clicks;
ALTER TABLE IF EXISTS public.link_clicks DISABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE, REFERENCES, TRIGGER, TRUNCATE
  ON TABLE public.link_clicks TO anon, authenticated, service_role;

-- 4. Reverter funções SECURITY DEFINER
ALTER FUNCTION public.handle_new_user() RESET search_path;
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO PUBLIC, anon, authenticated;

ALTER FUNCTION public.increment_profile_view(uuid) RESET search_path;
GRANT EXECUTE ON FUNCTION public.increment_profile_view(uuid) TO PUBLIC, anon, authenticated;

ALTER FUNCTION public.increment_link_click(uuid) RESET search_path;
