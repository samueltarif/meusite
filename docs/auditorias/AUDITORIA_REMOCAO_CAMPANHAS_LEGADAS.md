# Auditoria de Remoção Controlada das Páginas Antigas de Campanha — Avyro

- **Data:** 09 de dezembro de 2026
- **Escopo:** Remoção exclusiva das landing pages antigas de campanha publicitária e captação de leads pelo Google Ads (campanha GMK de telas mosquiteiras) e seus artefatos exclusivos, preservando integralmente o site institucional (`avyro.com.br`), o dashboard `/campanha/dashboard`, registros históricos, banco de dados Supabase, Cloudflare R2, integrações Meta/Instagram, Microsoft Clarity (`z0y9ky79tm`) e a preparação documental para WhatsApp Business Cloud API / Meta App Review / Tech Provider.
- **Observação sobre MCPs do ambiente:** `Context7 MCP` e `Fetch MCP` disponíveis; `Supabase MCP` e `shadcn/ui MCP` não estão configurados no ambiente (auditoria de banco realizada via código e migrations SQL em `server/migrations/`).

---

## 1. Páginas Removidas

Todas as 4 páginas públicas legadas da campanha GMK de telas mosquiteiras (incluindo formulário/quiz exclusivo, tela embutida de agradecimento `#obrigado`, política de privacidade específica e termos de serviço específicos) foram removidas:

| Arquivo Removido | Rota Anterior | Conteúdo / Função Anterior |
| :--- | :--- | :--- |
| `app/pages/campanha/telas-mosquiteiras/index.vue` | `/campanha/telas-mosquiteiras` | Landing page Google Ads GMK, quiz de orçamento, tela de agradecimento embutida, WhatsApp `5511945697592` e tag `AW-18161119290` |
| `app/pages/campanha/telas-mosquiteiras/politica-de-privacidade.vue` | `/campanha/telas-mosquiteiras/politica-de-privacidade` | Política de Privacidade exclusiva da campanha GMK |
| `app/pages/campanha/telas-mosquiteiras/termos-de-servico.vue` | `/campanha/telas-mosquiteiras/termos-de-servico` | Termos de Serviço exclusivos da campanha GMK |
| `app/pages/campanha/telas-mosquiteiras-antiga.vue` | `/campanha/telas-mosquiteiras-antiga` | Versão legada anterior da landing page GMK (`noindex, nofollow`) |

*(O diretório vazio `app/pages/campanha/telas-mosquiteiras/` também foi removido.)*

---

## 2. Componentes, Endpoints e Rastreamentos Removidos vs. Preservados

### 2.1. Removido
- `server/api/campanha/click.post.ts` (`POST /api/campanha/click`): endpoint de rastreamento de clique de WhatsApp com código `Ref:` que era invocado **exclusivamente** por `app/pages/campanha/telas-mosquiteiras/index.vue` (linha 345). Zero referências no dashboard ou em qualquer outra rota do sistema.
- Código de rastreamento Google Ads exclusivo da campanha GMK (`googleAdsId: 'AW-18161119290'`, labels `3ARcCJOM6JwdELrg8tND` e `0PVGCPKo5pwdELrg8tND` e `sessionStorage` `'gmk-tracking'`), que residia integralmente dentro das páginas removidas `telas-mosquiteiras/index.vue` e `telas-mosquiteiras-antiga.vue`.

### 2.2. Preservados por Uso Ativo em Outras Áreas
Nenhum componente compartilhado ou utilizado pelo dashboard ou pelo site institucional foi removido:

| Item Preservado | Motivo Técnico da Preservação |
| :--- | :--- |
| `app/pages/campanha/dashboard.vue` | Rota `/campanha/dashboard` obrigatória preservada (280 linhas). |
| `app/components/campanha/Icon.vue` | Utilizado por `dashboard.vue` e `LeadCard.vue`. |
| `app/components/campanha/LeadCard.vue` | Utilizado por `dashboard.vue` para exibição e gestão dos leads históricos. |
| `app/components/campanha/WhatsappIcon.vue` | Utilizado por `LeadCard.vue`. |
| `app/constants/campanha.ts` e `app/utils/campanha.ts` | Tipos, status, formatação e helpers utilizados por `dashboard.vue` e `LeadCard.vue`. |
| `app/components/campaign/*` | Componentes do site institucional da própria Avyro (`/`, `/criacao-de-sites/*`, `/modelos-site`, `/exemplos/*` e layouts jurídicos), sem relação com a campanha GMK. |
| `app/plugins/ads.client.ts`, `app/composables/useAdsConsent.ts`, `app/utils/ads.ts`, `app/components/campaign/AdsConsent.vue` | Sistema de medição e consentimento do site institucional da Avyro (`avyro.com.br`), validado por `scripts/verify-marketing-seo.mjs`. |
| `app/plugins/clarity.client.ts` e script global em `nuxt.config.ts` | Rastreamento Microsoft Clarity (`z0y9ky79tm`) ativo globalmente conforme regra do repositório (`AGENTS.md`). |
| `app/components/sections/SectionLeadForm.vue` | Formulário institucional da Avyro. |

---

## 3. Arquivos Modificados

| Arquivo | Linhas | Limite | Alteração Realizada |
| :--- | :---: | :---: | :--- |
| `app/constants/legal/termsPart1.ts` | 91 | 200 | Removida referência à página ativa *"campanha de Telas Mosquiteiras GMK"* nas Seções 1 e 2, preservando todo o restante dos Termos de Uso. |
| `app/constants/legal/privacyPart1.ts` | 123 | 200 | Removidas menções à página ativa *"GMK Telas Mosquiteiras"* nas Seções 2 e 3.1, mantendo referência controlada a registros históricos em painéis internos. |
| `app/constants/legal/privacyPart2.ts` | 81 | 200 | Removido exemplo `(ex.: Campanha GMK)` na Seção 6, preservando a definição do papel de Operadora da Avyro. |
| `scripts/verify-legal-pages.mjs` | 113 | 200 | Atualizado para validar HTTP `404` nas 4 rotas removidas, HTTP `200` em `/campanha/dashboard` e `/api/campanha/leads`, ausência de `/campanha/` em `/sitemap.xml` e manutenção das cláusulas Meta/WhatsApp. |
| `docs/auditorias/AUDITORIA_JURIDICA_META_LGPD.md` | N/A | Isento | Atualizado com os resultados pós-remoção das páginas de campanha legadas. |

---

## 4. Dependências, Banco de Dados e Armazenamento Preservados (Sem Operações Destrutivas)

Em atendimento integral às restrições de preservação de dados:
- **Banco de Dados Supabase:** Nenhuma tabela, política RLS ou registro foi alterado ou excluído. A tabela `campanha_gmk_leads` e suas migrations (`server/migrations/campanha_gmk_leads.sql` e `campanha_gmk_leads_whatsapp.sql`) permanecem intactas.
- **Registros Históricos Locais:** O arquivo `.data/campanha/leads.json` permanece intacto e legível pelo dashboard.
- **API de Leads Preservada:** `server/api/campanha/leads.ts`, `server/api/campanha/leads/[id].ts` e `server/utils/campanha-leads.ts` permanecem preservados para operação do `/campanha/dashboard`.
- **Cloudflare R2 e Redirects:** Nenhum arquivo ou bucket do Cloudflare R2 foi removido. O middleware `server/middleware/r2-redirect.ts` (incluindo o prefixo `/imagens campanha gmk/`) foi preservado porque o próprio `/campanha/dashboard` ainda utiliza a URL `https://media.avyro.com.br/imagens%20campanha%20gmk/otimizadas/logo-gmk.webp`.

### Estruturas Legadas Documentadas (Mantidas Sem Remoção)
- `POST /api/campanha/leads`: mantido no mesmo arquivo de `GET /api/campanha/leads` (`server/api/campanha/leads.ts`) e protegido contra abuso por rate limiting e Zod; caso não haja mais captura externa futura para esse funil, recomenda-se desabilitar apenas o método `POST` em uma manutenção futura de segurança.
- `scripts/setup-campanha-supabase.mjs`: script utilitário de diagnóstico/setup da tabela `campanha_gmk_leads` preservado para referência.
- `scripts/verify-campaign.mjs`: script legado de verificação das páginas demonstrativas/modelos (não exclusivo da campanha GMK) mantido sem alterações; observa-se que ele já apresentava `ENOENT` pré-existente ao checar `public/images/campaign/gdr.png` após a migração de mídias para o R2 no commit `6f1f3cc`.
- Pasta de relatórios históricos na raiz (`relatório campanha tela mosquiteira de outra empresa/`) e `docs/campaign-redesign.md` / `docs/campaign-assets.json`: mantidos como documentação/histórico fora da aplicação pública.

---

## 5. Rotas Descontinuadas e Validação de Sitemap

| Rota Descontinuada | Status HTTP Verificado Pós-Build | Presença no `/sitemap.xml` |
| :--- | :---: | :---: |
| `/campanha/telas-mosquiteiras` | **404** | Ausente |
| `/campanha/telas-mosquiteiras/politica-de-privacidade` | **404** | Ausente |
| `/campanha/telas-mosquiteiras/termos-de-servico` | **404** | Ausente |
| `/campanha/telas-mosquiteiras-antiga` | **404** | Ausente |

*(O arquivo `server/routes/sitemap.xml.ts` não continha rotas `/campanha/*` e permaneceu inalterado.)*

---

## 6. Alterações nos Documentos Jurídicos e Preservação Meta/WhatsApp

Os documentos institucionais em `/termos-de-uso`, `/politica-de-privacidade` e `/exclusao-de-dados` foram revisados apenas nos trechos que mencionavam a campanha GMK como página pública ativa, **preservando integralmente**:
- **Dados empresariais atualizados:** `Avyro Growth Company` (marca comercial utilizada no site), nome empresarial `63.224.466 RAQUEL BARRETOS TARIF`, CNPJ `63.224.466/0001-90`, Empresário Individual, Porte ME, Município `São Paulo – SP`.
- **Disposições para Meta / WhatsApp Business Cloud API:** Seções 6 e 7 dos Termos de Uso e Seção 5 da Política de Privacidade preservadas com cobertura para **WhatsApp Business Cloud API**, **Meta App Review**, **Tech Provider**, **Embedded Signup**, gerenciamento de múltiplos números (WABA ID / Phone Number ID), templates, webhooks, automação de mensagens, atendimento comercial e regras de opt-in/opt-out/IA.
- **Clarity e Links Legais:** Microsoft Clarity (`z0y9ky79tm`) ativo e divulgado; seção **Legal** nos rodapés preservada.

---

## 7. Campanhas Ativas Externas Identificadas (Ação Obrigatória Antes do Deploy)

Na auditoria de `app/pages/campanha/telas-mosquiteiras/index.vue` antes da remoção, foi identificada configuração explícita de conta ativa do Google Ads vinculada à URL removida:
- **URL de destino removida:** `https://www.avyro.com.br/campanha/telas-mosquiteiras`
- **Google Ads ID encontrado:** `AW-18161119290`
- **Rótulos de conversão encontrados:** `3ARcCJOM6JwdELrg8tND` (Clique WhatsApp) e `0PVGCPKo5pwdELrg8tND` (Lead enviado)
- **WhatsApp de destino da campanha:** `5511945697592`
- **Ação obrigatória:** Verificar imediatamente no painel do **Google Ads** se há campanhas ou grupos de anúncios ativos apontando para `https://www.avyro.com.br/campanha/telas-mosquiteiras` e pausá-los/atualizá-los **antes** de publicar esta remoção em produção, evitando desperdício de verba e reprovação por destino quebrado (HTTP 404).

---

## 8. Resultados dos Testes

| Verificação | Comando / Método | Resultado Real Observado |
| :--- | :--- | :--- |
| **Build de Produção** | `npm run build` (`BypassSandbox: true` após erro `EPERM` do Windows sandbox no `realpath` do Nitro) | **Exit 0** — `.output/` gerado (`12 MB`, `3.02 MB` gzip). |
| **Páginas Jurídicas, Rotas 404, Dashboard & Sitemap** | `node scripts/verify-legal-pages.mjs` contra `.output/server/index.mjs` | **Exit 0** — HTTP `200` nas 3 páginas jurídicas (com CNPJ `63.224.466/0001-90`, Clarity `z0y9ky79tm` e cláusulas Meta/WhatsApp), HTTP `301` de `/termos-de-servico` -> `/termos-de-uso`, HTTP `404` nas 4 rotas removidas, HTTP `200` em `/campanha/dashboard` e `/api/campanha/leads`, `/sitemap.xml` sem `/campanha/`, e limites de linhas validados (`<= 123` em `.ts`/`.mjs`, `<= 280` em `.vue`). |
| **SEO Comercial Institucional** | `node scripts/verify-marketing-seo.mjs` contra `.output/server/index.mjs` (`BypassSandbox: true` para DNS R2) | **Exit 0** — *"17 commercial pages, metadata, sitemap, 404 and tracking guards passed."* |
| **Painel Instagram / Integrações** | `GET /dashboard/instagram` no servidor de produção | **HTTP 200**. |
| **Referências Órfãs** | `Select-String` em `app/` e `server/` | Zero imports ou links quebrados para `/campanha/telas-mosquiteiras` ou `/api/campanha/click`. |

---

## 9. Riscos e Pendências Identificados

1. **Pausar anúncios externos no Google Ads (`AW-18161119290`):** Se a campanha para `/campanha/telas-mosquiteiras` ainda estiver ativa no Google Ads após o deploy, gerará cliques para página 404.
2. **Controle de acesso ao `/campanha/dashboard` e `POST /api/campanha/leads`:** Conforme já apontado na auditoria de segurança, `assertDashboardAccess` em `server/utils/campanha-leads.ts` permanece aberto e o endpoint `POST /api/campanha/leads` continua acessível; avaliar autenticação administrativa para `/campanha/dashboard` e eventual desativação do `POST` caso o histórico passe a ser somente leitura.
3. **Pendências cadastrais já registradas (CNPJ `63.224.466/0001-90`):** Manter acompanhamento da regularização do CNAE (`52.11-7/02 — Guarda-móveis` sem secundários), nome fantasia e confirmação formal de vinculação antes do Meta Business Verification / App Review.
