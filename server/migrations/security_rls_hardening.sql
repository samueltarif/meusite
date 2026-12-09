-- ═══════════════════════════════════════════════════════════════════
-- ENDURECIMENTO DE SEGURANÇA RLS E FUNÇÕES (NÃO DESTRUTIVO)
-- Aplicado via Supabase MCP em: mwrtluebbiyrmjrqwhut
-- Migrations: security_rls_hardening_policies + security_rls_revoke_grants
-- Rollback correspondente: server/migrations/security_rls_hardening_rollback.sql
-- ═══════════════════════════════════════════════════════════════════

-- 1. public.campanha_gmk_leads: acesso exclusivo ao backend (service_role)
ALTER TABLE public.campanha_gmk_leads ENABLE ROW LEVEL SECURITY;

-- 2. public.page_views: leitura restrita ao dono do perfil ou service_role; inserção restrita ao backend (service_role)
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;
ALTER POLICY "Permitir leitura publica/servico em page_views"
  ON public.page_views
  TO authenticated, service_role
  USING (auth.role() = 'service_role' OR auth.uid() = profile_id);
ALTER POLICY "Permitir insercao publica em page_views"
  ON public.page_views
  TO service_role
  WITH CHECK (true);

-- 3. public.link_clicks: habilitar RLS e restringir acesso ao backend (service_role)
ALTER TABLE public.link_clicks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role full access to link_clicks"
  ON public.link_clicks
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- 4. Endurecimento das funções SECURITY DEFINER (Security Advisor)
ALTER FUNCTION public.handle_new_user() SET search_path = '';

CREATE OR REPLACE FUNCTION public.increment_profile_view(target_profile_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  UPDATE public.profiles
  SET views_count = COALESCE(views_count, 0) + 1
  WHERE id = target_profile_id;
END;
$$;

-- increment_link_click mantém EXECUTE para anon/authenticated pois BioProfileView.vue a invoca na página pública
ALTER FUNCTION public.increment_link_click(uuid) SET search_path = '';

-- 5. Revogação de privilégios diretos desnecessários em tabelas e funções (security_rls_revoke_grants)
REVOKE ALL PRIVILEGES ON TABLE public.campanha_gmk_leads FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.campanha_gmk_leads TO service_role;

REVOKE ALL PRIVILEGES ON TABLE public.page_views FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.page_views TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.page_views TO service_role;

REVOKE ALL PRIVILEGES ON TABLE public.link_clicks FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.link_clicks TO service_role;

REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.increment_profile_view(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_profile_view(uuid) TO service_role;
