# Auditoria Jurídica, LGPD e Prontidão para Meta Developers / App Review — Avyro Growth Company

- **Escopo:** Operação integral sob a marca comercial **Avyro Growth Company** (`https://www.avyro.com.br` / domínio `avyro.com.br`), vinculada nos documentos institucionais ao cadastro empresarial **63.224.466 RAQUEL BARRETOS TARIF** (CNPJ `63.224.466/0001-90`, Empresário Individual, Porte ME, Município São Paulo – SP), sujeita às confirmações e pendências cadastrais registradas na Seção 12.
- **Data da auditoria e atualização cadastral:** 09 de dezembro de 2026
- **Branch / Base analisada:** `main` (commit base `2c1aae7`)
- **Observação sobre MCPs do ambiente:** Foram utilizados `Context7 MCP` (`/nuxt/nuxt/v4.4.8`) e `Fetch MCP` (consulta ao site `avyro.com.br`, documentações oficiais da Meta, WhatsApp e legislação federal). Os MCPs `Supabase` e `shadcn/ui` não estão configurados neste ambiente; portanto, a auditoria de banco de dados e políticas RLS foi realizada diretamente sobre os arquivos SQL em `server/migrations/` e `docs/sql/` e o código dos endpoints em `server/api/`.

---

## 1. Diagnóstico Inicial do Site

### 1.1. Arquitetura e Stack Verificada
- **Framework:** Nuxt 4 (`nuxt@^4.4.8`, `compatibilityVersion: 4`, SSR/Nitro `node-server`), Vue 3.5, Tailwind CSS (`@nuxtjs/tailwindcss`), Pinia, `@vueuse/nuxt`.
- **Banco de Dados e Autenticação:** Supabase (`@supabase/supabase-js`) com autenticação cliente/servidor e políticas RLS declaradas em migrations SQL.
- **Armazenamento de Mídia:** Cloudflare R2 (`@aws-sdk/client-s3`) com redirecionamento 301 de `/images/**`, `/videos/**` e `/datasheets/**` para `https://media.avyro.com.br/...` em `nuxt.config.ts` e `server/middleware/r2-redirect.ts`.
- **Pagamentos:** Stripe (`stripe@^22.3.1`) implementado em `server/api/stripe/checkout.post.ts`, `server/api/stripe/webhook.post.ts` e `server/api/coupons/redeem.post.ts`.
- **Analytics e Rastreamento:** Microsoft Clarity (ID `z0y9ky79tm`) carregado globalmente via `nuxt.config.ts` e `app/plugins/clarity.client.ts`; Google Ads (`app/plugins/ads.client.ts` e `app/components/campaign/AdsConsent.vue`) condicionado a variáveis de ambiente atualmente vazias em `nuxt.config.ts` (`googleAdsId: ''`, `googleAdsConversionLabel: ''`) e consentimento explícito em rotas de campanha; analytics interno em `server/api/analytics/*`.

### 1.2. Módulos e Superfícies Identificadas no Projeto
1. **Site Institucional e Páginas Comerciais (`layout: 'marketing'`):**
   - Home (`app/pages/index.vue`), modelos (`app/pages/modelos-site.vue`), soluções por segmento (`app/pages/criacao-de-sites/index.vue` e `[segmento].vue`), landing pages (`app/pages/criacao-de-landing-pages.vue`), manutenção (`app/pages/manutencao-de-sites.vue`), painéis administrativos (`app/pages/sites-com-painel-administrativo.vue`) e 14 demonstrações setoriais (`app/pages/exemplos/*`).
   - Cabeçalho `app/components/campaign/Header.vue` e rodapé `app/components/campaign/Footer.vue`.
2. **Plataforma SaaS Link-in-Bio e Automações (`layout: 'default'` e `/dashboard/*`):**
   - Landing SaaS (`app/pages/link-in-bio.vue`), perfis públicos (`/@[username]`, `/[username]`, `/bio/[username]`), cadastro (`app/pages/register.vue`), login (`app/pages/login.vue`), confirmação/recuperação de senha (`app/pages/auth/*`), painel principal (`app/pages/dashboard/index.vue`), analytics (`app/pages/dashboard/analytics.vue`) e integração Instagram (`app/pages/dashboard/instagram.vue`).
3. **Integração Meta / Instagram (`server/api/instagram/*`, `server/utils/instagram*.ts`):**
   - Fluxo OAuth oficial `Instagram Login for Business` (`instagram_business_basic`, `instagram_business_manage_messages`, `instagram_business_manage_comments`), condicionado por `INSTAGRAM_OAUTH_ENABLED` (default `false` no código quando ausente no ambiente).
   - Webhook em `server/api/instagram/webhook.ts` com modo seguro por `INSTAGRAM_AUTO_REPLY_ENABLED` (default `false` se não habilitado).
4. **Campanha Comercial de Parceiro (`app/pages/campanha/telas-mosquiteiras/*`):**
   - Landing page da campanha GMK Telas Mosquiteiras (`index.vue`), documentos próprios da campanha (`politica-de-privacidade.vue` e `termos-de-servico.vue`), dashboard de leads (`app/pages/campanha/dashboard.vue`) e endpoints em `server/api/campanha/*` + `server/utils/campanha-leads.ts` (persistência Supabase + fallback `.data/campanha/leads.json`).
5. **CRM Interno de Prospecção (`app/pages/prospeccao/*` e `server/api/prospecting/*`):**
   - Área restrita protegida por middleware (`app/middleware/prospecting-auth.ts`) e verificação de membro (`server/api/prospecting/auth.get.ts`) para gestão de leads B2B.
6. **Integração Futura Planejada (WhatsApp Business Cloud API):**
   - **Status:** `PENDENTE` — não há código de produção implementado no repositório para WhatsApp Cloud API, Embedded Signup ou atendimento WhatsApp; o projeto atualmente direciona contatos via links públicos `https://wa.me/5511951372631`.

### 1.3. Status Inicial dos Documentos Jurídicos Antes desta Adequação
| Rota | Situação Inicial | Classificação Inicial |
| :--- | :--- | :--- |
| `/termos-de-uso` | **Inexistente** (existia apenas `/termos-de-servico` resumido de 111 linhas, com menções genéricas e sem regras de Meta/WhatsApp). | **PENDENTE** |
| `/politica-de-privacidade` | **Existente** (213 linhas), porém desatualizada, restrita ao Link-in-Bio/Instagram, com layout divergente e inconsistências técnicas graves. | **PARCIALMENTE ATENDIDO** |
| `/exclusao-de-dados` | **Inexistente** como URL dedicada (havia apenas âncora `#exclusao-de-dados` dentro da Política de Privacidade). | **PENDENTE** |
| Seção **Legal** nos rodapés | Rodapés possuíam apenas 1 link (`Política de privacidade`), sem `Termos de Uso` nem `Exclusão de Dados`. | **PENDENTE** |

---

## 2. Problemas Identificados na Política de Privacidade Anterior

A auditoria direta do arquivo anterior `app/pages/politica-de-privacidade.vue` (comparada ao código real e ao site ao vivo) revelou 8 inconformidades relevantes:

1. **Omissão total do Microsoft Clarity:** O código anterior declarava usar apenas cookies essenciais de sessão e medição opcional de campanhas, omitindo completamente a tag global do **Microsoft Clarity** (`z0y9ky79tm`), ativa em todas as páginas via `nuxt.config.ts` e `app/plugins/clarity.client.ts` sem bloqueio por consentimento.
2. **Declaração falsa/inexata de provedor de pagamento:** O texto afirmava que pagamentos eram processados via *"Stripe e Mercado Pago"*, mas o pacote `mercadopago` no `package.json` não possui nenhuma referência nos diretórios `app/` ou `server/`; apenas **Stripe** está efetivamente integrado.
3. **Divergência sobre revogação e limpeza de tokens no Instagram:** A política afirmava que ao clicar em *Desconectar* em `/dashboard/instagram`, *"Os tokens de acesso serão invalidados e desativados imediatamente"*. Na prática, `server/api/instagram/disconnect.post.ts` apenas atualiza `is_active: false` e `connection_status: 'disconnected'`, mantendo o valor de `access_token` gravado na tabela `instagram_accounts` e mantendo todo o histórico em `instagram_webhook_events`, sem chamada de revogação à API da Meta.
4. **Afirmações técnicas imprecisas sobre segurança:** O texto mencionava *"tokens... criptografados"* e *"isolamento multi-tenant absoluto"*, porém `access_token` é gravado como `TEXT` puro na tabela `instagram_accounts` (dependendo de TLS em trânsito, criptografia em repouso gerenciada pelo Supabase e RLS), enquanto tabelas como `campanha_gmk_leads` e `page_views` apresentam políticas `FOR SELECT USING (true)` em suas migrations SQL.
5. **Promessa de prazo sem automação operacional comprovada:** Prometia atendimento definitivo de exclusão em *"no prazo máximo de 5 dias úteis"* sem existir fluxo automatizado no sistema ou procedimento de validação formal documentado para diferentes controladores.
6. **Escopo parcial (apenas Link-in-Bio/Instagram):** Não cobria o site institucional `avyro.com.br`, os serviços de criação de sites sob medida, landing pages, catálogos, manutenção, painéis administrativos, CRM de prospecção, uploads R2, nem disposições condicionais para WhatsApp Business Cloud API.
7. **Ausência de elementos obrigatórios da LGPD e ANPD:** Faltavam associação estruturada de finalidades às bases legais (Art. 7º da LGPD), distinção de papéis (Controlador, Operador e Suboperadores), capítulo de transferência internacional (Art. 33 LGPD + Resolução CD/ANPD nº 19/2024), gestão e comunicação de incidentes (Art. 48 LGPD + Resolução CD/ANPD nº 15/2024), transparência sobre IA/automações e enumeração completa dos direitos do Art. 18 da LGPD.
8. **Inconsistência visual e de navegação:** Usava o layout `default` (cabeçalho flutuante escuro `LayoutHeader` sobreposto ao banner do próprio documento), enquanto toda a área institucional da Avyro utiliza o layout `marketing`.

---

## 3. Documentações Oficiais Consultadas (URLs e Datas)

Todas as consultas às fontes oficiais foram realizadas em **09 de dezembro de 2026** via `Fetch MCP`, `search_web` e `Context7 MCP`:

### Meta & WhatsApp
| Documento Oficial | URL Consultada | Data de Atualização Oficial Observada | Data da Consulta |
| :--- | :--- | :--- | :--- |
| Meta Platform Terms (Termos da Plataforma) | https://developers.facebook.com/terms/ | 03 de fevereiro de 2026 | 09/12/2026 |
| Meta Developer Policies (Políticas do Desenvolvedor) | https://developers.facebook.com/devpolicy/ | 01 de dezembro de 2026 | 09/12/2026 |
| Meta App Review (Processo de Análise do App) | https://developers.facebook.com/docs/app-review/ (redireciona para `/documentation/resp-plat-initiatives/individual-processes/app-review`) | 20 de novembro de 2026 | 09/12/2026 |
| Meta Privacy Policy Expectations | https://developers.facebook.com/documentation/development/terms-and-policies/privacy-policy | 03 de fevereiro de 2025 | 09/12/2026 |
| Meta Data Deletion Callback | https://developers.facebook.com/docs/development/create-an-app/app-dashboard/data-deletion-callback/ | 07 de novembro de 2025 | 09/12/2026 |
| WhatsApp Business Platform Overview | https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/ | Vigente em 09/12/2026 | 09/12/2026 |
| WhatsApp Business Messaging Policy | https://business.whatsapp.com/policy (redireciona para `https://whatsappbusiness.com/pt-br/policy/`) | 23 de setembro de 2026 | 09/12/2026 |
| WhatsApp Legal Resources | https://www.whatsapp.com/legal | 2026 (vigente) | 09/12/2026 |

### Legislação Brasileira e ANPD
| Norma / Referência | URL / Fonte Consultada | Escopo Aplicado | Data da Consulta |
| :--- | :--- | :--- | :--- |
| LGPD — Lei nº 13.709/2018 | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm | Bases legais (Art. 7º), término/conservação (Arts. 15–16), direitos (Art. 18), prazos (Art. 19), transferência internacional (Arts. 33–36), incidentes (Art. 48). | 09/12/2026 |
| Marco Civil da Internet — Lei nº 12.965/2014 | https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm | Direitos dos usuários (Art. 7º), guarda de registros de acesso a aplicações (Art. 15). | 09/12/2026 |
| CDC — Lei nº 8.078/1990 & Código Civil — Lei nº 10.406/2002 | Referência legal brasileira aplicável | Direito de arrependimento (Art. 49 CDC), transparência contratual, competência/foro e responsabilidade civil proporcional. | 09/12/2026 |
| Resoluções CD/ANPD nº 15/2024, nº 18/2024, nº 19/2024 e Lei nº 15.352/2026 | Consulta normativa ANPD (web search) | Comunicação de incidentes (Res. 15/2024), atuação do Encarregado/DPO (Res. 18/2024), Transferência Internacional e Cláusulas-Padrão (Res. 19/2024) e competência da ANPD. | 09/12/2026 |

### Stack Técnica
- **Context7 MCP (`/nuxt/nuxt/v4.4.8`):** Validado uso de `useSeoMeta`, `useHead`, `definePageMeta` e `routeRules` com redirecionamento 301.

---

## 4. Alterações Implementadas

1. **Arquitetura Modular Jurídica (`app/types/legal.ts`, `app/constants/legal/*`, `app/composables/useLegalSeo.ts`):**
   - Dados institucionais e cadastrais (extraídos do comprovante oficial da Receita Federal) centralizados em `AVYRO_LEGAL_INFO` e `LEGAL_ROUTES` (`63.224.466 RAQUEL BARRETOS TARIF`, CNPJ `63.224.466/0001-90`, Empresário Individual, Porte ME, Município São Paulo – SP, marca comercial utilizada no site `Avyro Growth Company`, sem declarar a marca como nome fantasia registrado), garantindo propagação única e consistente nos 3 documentos, rodapés e páginas da campanha GMK, substituindo integralmente o CNPJ anterior (`66.818.617/0001-27`).
   - Composable `useLegalSeo` gerando `title`, `description`, `robots: 'index, follow'`, Open Graph, `canonical` (`https://www.avyro.com.br/...`) e JSON-LD (`WebPage` e `BreadcrumbList`, com `legalName`, `taxID` e `PostalAddress` em São Paulo – SP), sem interferir na tag global do Microsoft Clarity (`z0y9ky79tm`).
   - Adicionados `legalName` e `taxID` também ao JSON-LD (`Organization`) da página inicial (`app/pages/index.vue`).
2. **Interface Institucional Reutilizável (`app/components/legal/*`):**
   - `LegalDocumentLayout.vue`: banner institucional `#101c35`, `<h1>` único, navegação cruzada entre os 3 documentos, grid responsivo (mobile/tablet/desktop) e destaque ativo de seção via `IntersectionObserver`.
   - `LegalTableOfContents.vue`: índice colapsável (`<details>`) para mobile/tablet e índice sticky lateral no desktop.
   - `LegalSectionCard.vue`: renderização semântica com links de âncora (`#id`), listas, subseções, tabelas responsivas (`overflow-x-auto`) e callouts diferenciados (`info`, `meta`, `future`, `warning`).
   - `LegalContactCard.vue`: bloco oficial de atendimento (e-mail com assunto pré-preenchido e WhatsApp) e links para documentos relacionados.
3. **Três Páginas Jurídicas Públicas, Permanentes e Sem Login:**
   - `/termos-de-uso` (`app/pages/termos-de-uso.vue`): 15 seções contemplando integralmente os itens 6.1 a 6.15 (incluindo seções dedicadas a integrações Meta/Instagram/WhatsApp e regras da Política de Mensagens do WhatsApp Business).
   - `/politica-de-privacidade` (`app/pages/politica-de-privacidade.vue`): reescrita completa em 15 seções contemplando os itens 7.1 a 7.15, corrigindo todas as inconsistências da versão anterior e preservando a âncora `#exclusao-de-dados`.
   - `/exclusao-de-dados` (`app/pages/exclusao-de-dados.vue`): 9 seções com instruções práticas de revogação Meta/Instagram/Facebook/WhatsApp, solicitação por canal oficial, verificação de identidade, prazos legais, exceções de retenção e distinção clara entre desconexão e exclusão.
4. **Compatibilidade de Rota Legada (`/termos-de-servico` -> `/termos-de-uso`):**
   - Redirecionamento HTTP `301` configurado em `nuxt.config.ts` (`routeRules`) e redirect client-side em `app/pages/termos-de-servico.vue`.
5. **Atualização dos Rodapés e Formulários:**
   - Adicionada seção **Legal** (com `Termos de Uso`, `Política de Privacidade` e `Exclusão de Dados`) em `app/components/campaign/Footer.vue` (layout `marketing`) e `app/components/layout/LayoutFooter.vue` (layout `default`).
   - Adicionados avisos informativos discretos com links aos documentos jurídicos em `app/pages/register.vue`, `app/pages/login.vue` e `app/components/sections/SectionLeadForm.vue` (sem inserção de caixas de consentimento genéricas ou obrigatórias).
6. **Preservação de Escopo e Limpeza de Campanhas Legadas:** Em atualização subsequente documentada em `docs/auditorias/AUDITORIA_REMOCAO_CAMPANHAS_LEGADAS.md`, as páginas públicas legadas da campanha GMK (`/campanha/telas-mosquiteiras/*` e `/campanha/telas-mosquiteiras-antiga`) e o endpoint exclusivo `server/api/campanha/click.post.ts` foram removidos, ajustando-se pontualmente os trechos correspondentes em `termsPart1.ts`, `privacyPart1.ts` e `privacyPart2.ts`. Foram integralmente preservados o dashboard `/campanha/dashboard`, o histórico de leads em `campanha_gmk_leads` / `.data/campanha/leads.json`, o Cloudflare R2, a Home e páginas institucionais, `/dashboard/**`, `server/api/instagram/**`, `sitemap.xml.ts` e as disposições da Meta/WhatsApp Business Cloud API.

---

## 5. Arquivos Criados

| Arquivo | Linhas | Limite | Finalidade |
| :--- | :---: | :---: | :--- |
| `app/types/legal.ts` | 69 | 200 | Interfaces TypeScript dos documentos jurídicos e dados cadastrais |
| `app/constants/legal/company.ts` | 40 | 200 | Metadados institucionais/cadastrais RFB e rotas legais |
| `app/composables/useLegalSeo.ts` | 67 | 200 | SEO, canonical e JSON-LD (incluindo `legalName`, `taxID` e endereço) |
| `app/constants/legal/termsPart1.ts` | 91 | 200 | Termos de Uso — Seções 1 a 5 |
| `app/constants/legal/termsPart2.ts` | 83 | 200 | Termos de Uso — Seções 6 a 10 |
| `app/constants/legal/termsPart3.ts` | 65 | 200 | Termos de Uso — Seções 11 a 15 |
| `app/constants/legal/terms.ts` | 23 | 200 | Consolidação de `termsDocument` |
| `app/constants/legal/privacyPart1.ts` | 123 | 200 | Política de Privacidade — Seções 1 a 5 |
| `app/constants/legal/privacyPart2.ts` | 81 | 200 | Política de Privacidade — Seções 6 a 10 |
| `app/constants/legal/privacyPart3.ts` | 74 | 200 | Política de Privacidade — Seções 11 a 15 |
| `app/constants/legal/privacy.ts` | 23 | 200 | Consolidação de `privacyDocument` |
| `app/constants/legal/dataDeletionPart1.ts` | 90 | 200 | Exclusão de Dados — Seções 1 a 5 |
| `app/constants/legal/dataDeletionPart2.ts` | 70 | 200 | Exclusão de Dados — Seções 6 a 9 |
| `app/constants/legal/dataDeletion.ts` | 21 | 200 | Consolidação de `dataDeletionDocument` |
| `app/components/legal/LegalTableOfContents.vue` | 59 | 500 | Índice responsivo mobile/desktop |
| `app/components/legal/LegalSectionCard.vue` | 156 | 500 | Renderização modular de seção jurídica |
| `app/components/legal/LegalContactCard.vue` | 76 | 500 | Cartão de contato oficial, dados RFB e links relacionados |
| `app/components/legal/LegalDocumentLayout.vue` | 98 | 500 | Layout completo reutilizável das páginas legais |
| `app/pages/termos-de-uso.vue` | 9 | 500 | Página pública `/termos-de-uso` |
| `app/pages/exclusao-de-dados.vue` | 9 | 500 | Página pública `/exclusao-de-dados` |
| `scripts/verify-legal-pages.mjs` | 113 | 200 | Testes automatizados das rotas, CNPJ RFB, 404 das legadas, dashboard e limites |
| `docs/auditorias/AUDITORIA_JURIDICA_META_LGPD.md` | N/A | Isento | Este relatório de auditoria |
| `docs/auditorias/AUDITORIA_REMOCAO_CAMPANHAS_LEGADAS.md` | N/A | Isento | Auditoria da remoção controlada das páginas de campanha legadas |

---

## 6. Arquivos Modificados

| Arquivo | Linhas | Limite | Resumo da Alteração |
| :--- | :---: | :---: | :--- |
| `app/pages/politica-de-privacidade.vue` | 9 | 500 | Atualizada para usar `LegalDocumentLayout` e `privacyDocument` no layout `marketing` |
| `app/pages/termos-de-servico.vue` | 9 | 500 | Convertida em redirect client-side para `/termos-de-uso` |
| `nuxt.config.ts` | 98 | 200 | Adicionado redirect 301 `/termos-de-servico` -> `/termos-de-uso` em `routeRules` |
| `app/components/campaign/Footer.vue` | 34 | 500 | Adicionada seção **Legal** com os 3 links jurídicos e identificação RFB |
| `app/components/layout/LayoutFooter.vue` | 48 | 500 | Adicionada seção **Legal** com os 3 links jurídicos e identificação RFB |
| `app/pages/index.vue` | 21 | 500 | Adicionados `legalName` e `taxID` ao JSON-LD (`Organization`) |
| `app/pages/register.vue` | 177 | 500 | Adicionado aviso informativo com links para os 3 documentos jurídicos |
| `app/pages/login.vue` | 117 | 500 | Adicionados links discretos no rodapé do card de login |
| `app/components/sections/SectionLeadForm.vue` | 155 | 500 | Atualizada nota informativa sob o formulário com links legais e transparência de envio ao WhatsApp |

---

## 7. Dados Pessoais Identificados

| Origem / Módulo | Dados Coletados | Armazenamento / Destino | Status |
| :--- | :--- | :--- | :--- |
| Cadastro e Login (`/register`, `/login`, `/auth/*`) | E-mail, senha (hash gerenciado), `@username`, tokens de sessão (`localStorage` / cookies) | Supabase Auth + tabela `profiles` | Ativo |
| Perfil Público Link-in-Bio (`/dashboard`) | Título/bio, avatar, links, ícones, arquivos de mídia | Supabase (`profiles`, `links`) + Cloudflare R2 (`/api/upload`) | Ativo |
| Analytics Link-in-Bio (`/api/analytics/*`) | `profileId`, `linkId`, `platform`, `referrer`, timestamps | Supabase (`page_views`, `link_clicks`) | Ativo |
| Pagamentos SaaS (`/api/stripe/*`, `/api/coupons/*`) | E-mail, `userId`, `stripe_customer_id`, `stripe_subscription_id`, status/plano | Stripe + Supabase (`profiles`) | Ativo |
| Integração Instagram (`/api/instagram/*`) | `instagram_account_id`, `instagram_username`, `access_token`, `sender_id`, `recipient_id`, texto/mídia de DMs e comentários, `raw_payload` | Supabase (`instagram_accounts`, `instagram_webhook_events`, `instagram_auto_replies`) | Parcial / OAuth condicionado a env |
| Formulário da Home (`SectionLeadForm.vue`) | Nome, e-mail, telefone/WhatsApp, serviço selecionado | Encaminhado no cliente para `https://wa.me/5511951372631` (sem gravação em BD próprio) | Ativo |
| Histórico Campanha GMK (`/campanha/dashboard` e `/api/campanha/leads`) | Nome, telefone, tipo/quantidade de vão, bairro/cidade, UTM/`gclid`/`gbraid`/`wbraid`, `notes`, `value` | Supabase (`campanha_gmk_leads`) + fallback `.data/campanha/leads.json` *(landing pública removida; histórico preservado)* | Somente histórico / Dashboard |
| Prospecção CRM (`/prospeccao`, `/api/prospecting/*`) | Nome de empresa, contato, cidade, segmento, telefone, e-mail, site/Instagram/Maps, histórico de interações | Supabase (`prospecting_leads`, `prospecting_interactions`) | Ativo (acesso restrito) |
| Rastreamento Global (`clarity.client.ts`, `nuxt.config.ts`) | Eventos de interface, cliques, rolagem, metadados de sessão/navegador | Microsoft Clarity (`z0y9ky79tm`) | Ativo |
| Medição Google Ads (`ads.client.ts`, `AdsConsent.vue`) | Cliques no botão WhatsApp e consentimento (`avyro-ads-consent-v1`) | Google Ads (`gtag.js` apenas após consentimento; atualmente sem ID configurado) | Condicionado a env + consentimento |
| WhatsApp Business Cloud API | WABA ID, Phone Number ID, contatos, conteúdo/mídia de mensagens, templates, status de entrega/leitura | Não implementado ainda | **Planejado / Futuro** |

---

## 8. Fornecedores e Integrações Identificados

| Fornecedor / Biblioteca | Situação Verificada no Código | Papel / Uso |
| :--- | :--- | :--- |
| **Supabase** (`@supabase/supabase-js`) | **Ativo** | Autenticação, banco PostgreSQL e RLS |
| **Cloudflare R2** (`@aws-sdk/client-s3`) | **Ativo** | Armazenamento de mídias e distribuição via `media.avyro.com.br` |
| **Stripe** (`stripe`) | **Ativo** | Checkout de assinaturas, webhook e resgate de cupons |
| **Meta / Instagram Graph API** | **Implementado (OAuth/Auto-Reply sob flags)** | OAuth `Instagram Login for Business` e Webhooks |
| **Microsoft Clarity** (`z0y9ky79tm`) | **Ativo globalmente** | Telemetria de navegação e mapas de calor |
| **Google Fonts & Google Ads** | **Fonts ativo / Ads condicionado a ID + consentimento** | Tipografia e medição de conversão em campanhas |
| **Pexels / Unsplash / Giphy** | **Ativo no servidor** (`/api/pexels`, `/api/unsplash`, `/api/giphy`) | Busca sob demanda de imagens e GIFs para o editor |
| **Vercel** | **Declarado anteriormente / inferido** | Hosting serverless (**NECESSITA VALIDAÇÃO** formal da infraestrutura em produção) |
| **Mercado Pago** (`mercadopago`) | **Instalado em `package.json`, SEM USO no código** | Removido da Política de Privacidade para evitar declaração inverídica |
| **Meta / WhatsApp Business Cloud API** | **Planejado / Futuro** | Integração pretendida sujeita a implementação e App Review |

---

## 9. Medidas de Segurança Verificadas e Lacunas Técnicas Encontradas

### Controles Efetivamente Verificados e Correções Aplicadas (Verificação Pré-Publicação)
- HTTPS/TLS no domínio público e integrações externas;
- Autenticação via Supabase Auth com verificação server-side (`server/utils/auth.ts` `getAuthenticatedUser`);
- **Endurecimento administrativo de `/campanha/dashboard` e `/api/campanha/leads*`:** criado `server/utils/admin-auth.ts` (`requireAdminUser`, 36 linhas) exigindo sessão Supabase Auth (`401`) e filiação na tabela `prospecting_members` (`403`) em todos os métodos (`GET`, `POST`, `PATCH`, `DELETE`) de `server/api/campanha/leads.ts` e `server/api/campanha/leads/[id].ts`; `app/middleware/dashboard-auth.global.ts` (32 linhas) protege `/campanha/dashboard` e `/dashboard/**` no navegador sem bloquear páginas públicas ou jurídicas, com propagação de `Authorization: Bearer` em `app/pages/campanha/dashboard.vue` e redirecionamento seguro em `app/pages/prospeccao/login.vue`;
- **Endurecimento de `/dashboard/instagram` e endpoints `/api/instagram/*`:**
  - `server/utils/meta-signature.ts` (52 linhas) + `server/api/instagram/webhook.ts` (77 linhas): validação obrigatória *fail-closed* de `X-Hub-Signature-256` com HMAC-SHA256 e `timingSafeEqual` (retorna `401` sem assinatura válida) e remoção do log de payload bruto;
  - `server/utils/instagram-oauth.ts` (90 linhas) + `server/api/instagram/callback.get.ts` (57 linhas): parâmetro `state` OAuth assinado e verificado via HMAC-SHA256 com TTL de 15 minutos;
  - `server/api/instagram/auto-replies.post.ts` (53 linhas): valida propriedade do `instagram_account_id` contra `user.id` (`403` em tentativa IDOR);
  - `server/api/instagram/human-reply.post.ts` (99 linhas): removido fallback inseguro para `INSTAGRAM_ACCESS_TOKEN` global;
  - `server/api/instagram/disconnect.post.ts` (30 linhas): limpa efetivamente `access_token: null` e `token_expires_at: null` na desconexão;
  - `server/api/instagram/events.get.ts` (69 linhas): adiciona filtro `.eq('user_id', user.id)` na consulta de regras `instagram_auto_replies`;
  - Armazenamento de tokens OAuth apenas no servidor (`instagram_accounts`) sem retorno ao frontend em `/api/instagram/account`;
- **Isolamento de Analytics e Webhook Stripe:**
  - `server/api/analytics/overview.get.ts` (128 linhas, com `server/utils/analytics-helpers.ts`, 19 linhas) + `app/pages/dashboard/analytics.vue` (387 linhas): exige `getAuthenticatedUser(event)` (`401`) e bloqueia IDOR com `403` se `query.userId !== user.id`;
  - `server/api/stripe/webhook.post.ts` (67 linhas): removidos retorno silencioso `200 { status: 'configuration_error' }` e fallback `JSON.parse` sem assinatura (exige `stripe-signature` `400` e segredos configurados `500`);
- **Endurecimento de Banco de Dados e RLS aplicados diretamente no Supabase (`mwrtluebbiyrmjrqwhut`) via MCP:**
  - Aplicadas as migrações não destrutivas `security_rls_hardening_policies` e `security_rls_revoke_grants` (espelhadas em `server/migrations/security_rls_hardening.sql`, com rollback pronto em `server/migrations/security_rls_hardening_rollback.sql`):
    - **`public.campanha_gmk_leads`:** RLS confirmado ativo (`ALL TO service_role`) e privilégios revogados de `PUBLIC`, `anon` e `authenticated` (`anonStatus: 401` em PostgREST);
    - **`public.page_views`:** política de leitura alterada para `(auth.role() = 'service_role' OR auth.uid() = profile_id)` em `TO authenticated, service_role`, inserção restrita a `service_role` e `REVOKE ALL` para `PUBLIC`/`anon` (`anonStatus` corrigido de `200/105` para `401/null`);
    - **`public.link_clicks`:** erro crítico `rls_disabled_in_public` corrigido com `ENABLE ROW LEVEL SECURITY`, política `Service role full access to link_clicks` (`TO service_role`) e `REVOKE ALL` de `PUBLIC`/`anon`/`authenticated` (`anonStatus: 401`);
    - **Funções `SECURITY DEFINER`:** `search_path = ''` fixado em `handle_new_user()`, `increment_profile_view(uuid)` e `increment_link_click(uuid)`; revogado `EXECUTE` de `PUBLIC`/`anon`/`authenticated` em `handle_new_user()` e `increment_profile_view(uuid)` (concedido a `service_role`), preservando `increment_link_click(uuid)` para cliques em páginas públicas (`BioProfileView.vue`).
- Políticas RLS restritivas ativas no Supabase para `prospecting_leads`, `prospecting_interactions`, `prospecting_settings` e `prospecting_members` (confirmado `HTTP 401` anônimo) e isolamento `auth.uid()` em `instagram_accounts`, `instagram_webhook_events` e `instagram_auto_replies` (confirmado `HTTP 200` com `anonCount: 0`);
- Deduplicação de `message_id`/`comment_id` e proteção anti-loop em `server/utils/instagram.ts`, validação Zod e rate limiting em memória em `server/utils/campanha-leads.ts`.

### Lacunas Técnicas Reais Pendentes (Requerem Ação Administrativa/Dashboard ou Refatoração Própria)
1. **Proteção contra senhas vazadas (*Leaked Password Protection*) no Supabase Auth:** o Security Advisor apontou `auth_leaked_password_protection` desativado (`WARN`); recomendação oficial em `https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection`.
2. **Endpoints acoplados ao painel legado `app/pages/dashboard/index.vue` (3.822 linhas, fora deste escopo para evitar regressões sem refatoração dedicada):** `/api/upload` (`server/api/upload.post.ts`), `/api/profiles/secondary` (`server/api/profiles/secondary.post.ts`), `/api/coupons/redeem` (`server/api/coupons/redeem.post.ts`) e `/api/stripe/checkout` (`server/api/stripe/checkout.post.ts`) são chamados por `dashboard/index.vue` sem cabeçalho `Authorization: Bearer` e permanecem pendentes de endurecimento em tarefa própria.
3. **`server/migrations/instagram_auto_reply.sql` armazena `access_token` em `TEXT` sem criptografia em nível de aplicação** (acesso restrito ao servidor/RLS).
4. **Consentimento para Microsoft Clarity:** A tag é carregada incondicionalmente sem bloqueio prévio no banner de consentimento.
5. **Execução HTTP em staging/CI com `SUPABASE_SERVICE_ROLE_KEY`:** Como `.env` local não contém `SUPABASE_SERVICE_ROLE_KEY`, os Perfis 3 e 4 foram provados diretamente no PostgreSQL via `SET LOCAL ROLE` + JWT claims em transação *rolled-back*, restando apenas a reexecução HTTP ponta a ponta em staging/CI com a chave de serviço configurada.

---

## 10. Requisitos Documentais da Meta — Matriz de Conformidade

| Requisito Meta Developers / App Review | Evidência no Projeto | Classificação |
| :--- | :--- | :---: |
| URL pública de Política de Privacidade ativa, sem login, HTTP 200, sem geobloqueio | `/politica-de-privacidade` validada com HTTP 200 sem autenticação | **ATENDIDO** |
| Política de Privacidade própria identificando empresa responsável e práticas reais | Identifica `Avyro Growth Company`, CNPJ, fornecedores reais e dados reais | **ATENDIDO** |
| Explicação clara de coleta, uso, finalidade, compartilhamento e exclusão de dados | Seções 3, 4, 5, 7, 10 e 11 de `/politica-de-privacidade` | **ATENDIDO** |
| Seção dedicada a Platform Data (Instagram/Meta Graph API e futuro WhatsApp Business Cloud API) | Seção 5 de `/politica-de-privacidade` + Seções 6 e 7 de `/termos-de-uso` | **ATENDIDO** |
| URL pública de Termos de Uso/Serviço acessível sem login e HTTP 200 | `/termos-de-uso` (HTTP 200) + redirect 301 de `/termos-de-servico` | **ATENDIDO** |
| Regras específicas para WhatsApp Business (opt-in, templates, janela 24h, opt-out, anti-spam, IA permitida) | Seção 7 de `/termos-de-uso` alinhada à política de 23/09/2026 | **ATENDIDO** |
| Ausência de afirmações falsas de parceria, certificação ou aprovação prévia pela Meta | Callout explícito na Seção 6 de `/termos-de-uso` e Seção 5 da Política | **ATENDIDO** |
| Página pública com instruções claras de exclusão de dados e revogação Meta | `/exclusao-de-dados` validada com HTTP 200 e linkada nos rodapés | **ATENDIDO** |
| Links jurídicos visíveis no rodapé institucional | Seção **Legal** adicionada em `CampaignFooter` e `LayoutFooter` | **ATENDIDO** |
| Endpoint técnico automatizado de *Data Deletion Callback* (`POST signed_request`) | Não implementado; documentada exclusão via canal oficial | **PENDENTE** |
| Fluxo operacional automatizado completo de exclusão no banco/R2 | Exclusão assistida via e-mail; `disconnect.post.ts` agora anula `access_token`/`token_expires_at`, mas expurgo completo de eventos/R2 segue manual | **PENDENTE** |
| Implementação técnica das APIs WhatsApp (`whatsapp_business_messaging`, `whatsapp_business_management`, `business_management`) | Fora do escopo desta entrega documental | **PENDENTE** |
| Verificação da Empresa (Business Verification), Tech Provider e submissão de App Review | Depende de envio e análise externa no Meta Developers | **PENDENTE** |

---

## 11. Requisitos Pendentes (Operacionais, Técnicos e Regulatórios)

1. **Implementar fluxo operacional completo de exclusão definitiva de eventos históricos e mídias** (`disconnect.post.ts` já limpa `access_token` e `token_expires_at`; resta automatizar expurgo opcional de `instagram_webhook_events` + mídia no R2).
2. **Avaliar implementação de endpoint Meta Data Deletion Callback (`POST signed_request`)** retornando `{ url, confirmation_code }` conforme especificação de 07/11/2025, caso exigido/recomendado no painel do App Meta para Login/Tech Provider.
3. **Concluir endurecimentos remanescentes em painel legado e Auth:** ativar *Leaked Password Protection* no painel do Supabase Auth, executar `scripts/verify-security-auth.mjs` em staging/CI com `SUPABASE_SERVICE_ROLE_KEY` (para cobrir Perfis 3 e 4 via HTTP Nuxt além do teste já comprovado no Postgres) e endurecer `/api/upload`, `/api/profiles/secondary`, `/api/coupons/redeem` e `/api/stripe/checkout` em conjunto com `app/pages/dashboard/index.vue`.
4. **Avaliar integração do Microsoft Clarity ao controle de preferências de cookies/consentimento**, alinhando o carregamento analítico ao banner de preferências já existente para Google Ads.
5. **Concluir etapas futuras fora deste escopo:** implementação da WhatsApp Business Cloud API, Embedded Signup, gravação de evidências (screencasts), Business Verification no Meta Business Portfolio e submissão ao Meta App Review (`whatsapp_business_messaging`, `whatsapp_business_management` e, se devidamente justificada para gestão de ativos de clientes, `business_management`).

---

## 12. Informações Empresariais que Necessitam de Confirmação

As lacunas abaixo **não foram inventadas** no código nem nos textos jurídicos e devem ser validadas pelo responsável da Avyro antes da submissão ao Meta App Review:

| Item | Situação Atual no Projeto | Status |
| :--- | :--- | :---: |
| **Vinculação da empresa `63.224.466 RAQUEL BARRETOS TARIF` à operação Avyro** | Os documentos foram atualizados com o nome empresarial `63.224.466 RAQUEL BARRETOS TARIF` e CNPJ `63.224.466/0001-90` (Empresário Individual · Porte ME · São Paulo – SP), substituindo o CNPJ anterior (`66.818.617/0001-27`). **A vinculação formal desta empresa à operação comercial da Avyro deve ser confirmada pelo responsável antes da publicação.** | **NECESSITA VALIDAÇÃO** |
| **CNAE cadastrado na Receita Federal** | O comprovante cadastral apresenta atualmente o CNAE `52.11-7/02 — Guarda-móveis`, **sem atividades secundárias cadastradas** — divergente das atividades de desenvolvimento de sites, SaaS, automações e marketing digital. **Pendência cadastral em aberto; regularização junto à contabilidade/RFB ainda não comprovada.** | **PENDENTE** |
| **Nome fantasia / Marca `Avyro Growth Company`** | `Avyro Growth Company` é utilizada apenas como marca comercial no site e **não consta atualmente como nome fantasia no comprovante cadastral da RFB** (não foi declarada como registrada). | **NECESSITA VALIDAÇÃO** |
| **Endereço completo da sede (logradouro/CEP)** | Consta apenas o município (`São Paulo – SP`); caso exigido no Meta Business Verification ou em suporte comercial completo, validar inclusão do endereço completo constante do Cartão CNPJ. | **NECESSITA VALIDAÇÃO** |
| **E-mail corporativo institucional** | Utiliza `samuel.tarif@gmail.com` em todas as referências atuais; recomenda-se e-mail no domínio `@avyro.com.br` (ex.: `contato@` ou `privacidade@`). | **NECESSITA VALIDAÇÃO** |
| **Encarregado pelo Tratamento de Dados (DPO)** | Não há nome completo de pessoa física ou jurídica nomeada formalmente, nem registro formal de eventual dispensa pela Resolução CD/ANPD nº 2/2022 e nº 18/2024. | **NECESSITA VALIDAÇÃO** |
| **Provedor de hospedagem web em produção** | Política anterior citava Vercel; `nuxt.config.ts` não fixa provedor (usa preset padrão `node-server`). | **NECESSITA VALIDAÇÃO** |
| **Foro de eleição empresarial** | Mantida redação compatível com a legislação brasileira e domicílio do consumidor; validar se deve citar expressamente o foro da comarca de São Paulo – SP para relações estritamente B2B. | **NECESSITA VALIDAÇÃO** |
| **Política comercial de cancelamento e reembolso** | Referenciada às propostas individuais e ao CDC por não haver documento comercial padronizado no repositório. | **NECESSITA VALIDAÇÃO** |

---

## 13. Riscos Jurídicos e Técnicos

| Severidade | Risco Identificado | Origem | Recomendação |
| :---: | :--- | :--- | :--- |
| **BAIXA (Mitigado)** | RLS de `campanha_gmk_leads`, `page_views` (`anonCount` reduzido de `105` para `401`) e `link_clicks` (`rls_disabled_in_public` resolvido) + funções `SECURITY DEFINER` com `search_path` mutável | Supabase (`mwrtluebbiyrmjrqwhut`) | **Corrigido e verificado no banco** via migrações `security_rls_hardening_policies` e `security_rls_revoke_grants` (com rollback em `security_rls_hardening_rollback.sql`) |
| **MÉDIA** | Endpoints ligados ao painel legado `app/pages/dashboard/index.vue` (`/api/upload`, `/api/profiles/secondary`, `/api/coupons/redeem`, `/api/stripe/checkout`) aceitam requisições sem cabeçalho `Authorization: Bearer` | `dashboard/index.vue` e rotas correspondentes | Planejar refatoração dedicada em `dashboard/index.vue` e exigir `getAuthenticatedUser(event)` nessas quatro rotas |
| **BAIXA** | *Leaked Password Protection* (HaveIBeenPwned) desativado no Supabase Auth (`auth_leaked_password_protection`) | Configuração Auth Supabase | Ativar no painel **Authentication → Providers / Security** (`https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection`) |
| **BAIXA (Mitigado)** | Rotas administrativas `/campanha/dashboard`, `/api/campanha/leads*`, `/dashboard/instagram`, `/api/instagram/*`, `/api/analytics/overview` e `/api/stripe/webhook` anteriormente abertas ou sem validação de assinatura | Módulos `campanha`, `instagram`, `analytics`, `stripe` | **Corrigido e verificado** (`401`/`403`/`500` para acessos inválidos/não assinados; Perfis 3 e 4 validados no Postgres RLS, restando apenas reexecução HTTP com `SUPABASE_SERVICE_ROLE_KEY` em staging) |
| **MÉDIA** | Tokens OAuth em `instagram_accounts.access_token` armazenados em coluna `TEXT` sem criptografia em nível de aplicação (embora limpos na desconexão e protegidos por RLS) | `instagram_auto_reply.sql` | Avaliar criptografia em nível de aplicação com chave dedicada em rota de evolução futura |
| **MÉDIA** | Carregamento global do Microsoft Clarity sem bloqueio prévio por consentimento | `nuxt.config.ts`, `clarity.client.ts` | Avaliar inclusão do Clarity em mecanismo unificado de preferências de cookies |
| **ALTA** | Divergência cadastral entre o CNAE atual (`52.11-7/02 — Guarda-móveis`, sem secundários) / ausência de nome fantasia `Avyro Growth Company` no CNPJ `63.224.466/0001-90` e a operação real de software/SaaS para verificação da empresa na Meta | Comprovante cadastral RFB | Regularizar CNAE e nome fantasia junto à contabilidade antes do *Business Verification* na Meta e confirmar vinculação antes da publicação |
| **BAIXA** | Uso de e-mail pessoal `@gmail.com` e ausência de logradouro/CEP completo nos documentos para Meta Review | `company.ts` | Substituir por caixa corporativa `@avyro.com.br` e validar inclusão de endereço completo do Cartão CNPJ |

---

## 14. Resultados dos Testes Executados

| Verificação | Comando / Método | Resultado Real Observado | Classificação |
| :--- | :--- | :--- | :---: |
| **Build de Produção** | `npm run build` (`BypassSandbox: true` por `EPERM` no Nitro `realpath`) | Exit `0`. Gerou `.output/` completo (`12 MB`, `3.03 MB` gzip) após todas as correções de código. | **ATENDIDO** |
| **Migrações Supabase MCP (`mwrtluebbiyrmjrqwhut`)** | `apply_migration`: `security_rls_hardening_policies` + `security_rls_revoke_grants` | Ambas retornaram `{"success":true}`. Confirmadas em `pg_tables`, `pg_policies` e `role_table_grants`. | **ATENDIDO** |
| **Supabase Security Advisor (`get_advisors`)** | Antes vs Depois da migração (`project_id: mwrtluebbiyrmjrqwhut`) | **Antes:** 1 `ERROR` (`rls_disabled_in_public` em `link_clicks`) e 11 `WARN` (`function_search_path_mutable` x3, `anon_security_definer` x3, `authenticated_security_definer` x4, `auth_leaked_password_protection`). **Depois:** **0 `ERROR`s**, `function_search_path_mutable` reduzido a **0**, apenas **4 `WARN`s** esperados (`increment_link_click` x2 intencional para `BioProfileView.vue`, `is_prospecting_member` x1 intencional para RLS, `auth_leaked_password_protection` x1 no painel Auth). | **ATENDIDO** |
| **Testes Reais de Isolamento RLS no Postgres (`execute_sql` rolled-back)** | `SET LOCAL ROLE` (`anon`, `authenticated` comum, dono real de `page_views`, membro real de `prospecting_members`) | **14/14 verificações aprovadas (zero PII retornado):** `anon` e `authenticated` comum receberam `DENIED_42501` em `campanha_gmk_leads` e `link_clicks`; `anon` recebeu `DENIED_42501` em `page_views` e `prospecting_leads`, `0` linhas em `instagram_accounts`, e acesso preservado (`PUBLIC_OK`) em `profiles` e `links`; `authenticated` comum viu `0` linhas em `page_views`, `prospecting_leads` (`is_member=false`) e `instagram_accounts`; dono real de `page_views` viu somente próprios registros (`own_gt_0=true, other_rows=0`); membro de `prospecting_members` obteve `is_member=true` e acesso liberado. | **ATENDIDO** |
| **Auditoria RLS ao Vivo no Supabase PostgREST (`anon`, `HEAD/count`)** | `node scripts/verify-security-auth.mjs` (`BypassSandbox: true` contra `mwrtluebbiyrmjrqwhut.supabase.co`) | `campanha_gmk_leads`, `page_views` *(antes `200/105`)*, `link_clicks`, `prospecting_leads`, `prospecting_interactions`, `prospecting_settings`, `prospecting_members`: todos **`HTTP 401` (`anonCount: null`)**. `instagram_accounts`, `instagram_webhook_events`, `instagram_auto_replies`: **`HTTP 200` / `anonCount: 0`**. | **ATENDIDO** |
| **Autorização HTTP API + Webhooks + Páginas Jurídicas** | `node scripts/verify-security-auth.mjs` contra `.output/server/index.mjs` | Exit `0`. **Perfis 1 e 2 (sem auth e JWT inválido):** todos os **17 endpoints** protegidos retornaram `HTTP 401`; `POST /api/instagram/webhook` sem assinatura retornou `401`; `POST /api/stripe/webhook` sem assinatura/segredos retornou `500` (bloqueado); `/termos-de-uso`, `/politica-de-privacidade` e `/exclusao-de-dados` retornaram **`HTTP 200` públicos**. **Perfis 3 e 4 via HTTP Nuxt:** `SKIP` local por ausência de `SUPABASE_SERVICE_ROLE_KEY` no `.env` *(cobertos em nível de banco via Postgres `execute_sql`)*. | **PARCIALMENTE ATENDIDO** *(HTTP 3/4 depende de `SUPABASE_SERVICE_ROLE_KEY` local)* |
| **Verificação Legal, SEO & Remoção** | `node scripts/verify-legal-pages.mjs` contra `node .output/server/index.mjs` | Exit `0`. HTTP `200` nas 3 rotas jurídicas, `301` de `/termos-de-servico` para `/termos-de-uso`, `404` nas 4 rotas legadas removidas, `GET /api/campanha/leads` sem auth retorna `401`, `/campanha/dashboard` e `/dashboard/instagram` protegidos no client-side, Clarity ativo (`z0y9ky79tm`), CNPJ `63.224.466/0001-90` e limites de linhas validados. | **ATENDIDO** |
| **Regressão SEO Comercial** | `node scripts/verify-marketing-seo.mjs` contra `.output/server/index.mjs` (`BypassSandbox: true`) | Exit `0`. *"17 commercial pages, metadata, sitemap, 404 and tracking guards passed."* | **ATENDIDO** |
| **Regressão Páginas Campanha** | `node scripts/verify-campaign.mjs` contra `.output/server/index.mjs` *(auditoria inicial)* | Todas as **15 rotas HTML** (`/`, `/modelos-site`, `/exemplos/*`) retornaram HTTP `200` (`Page OK`). Encerramento exit `1` apenas ao buscar arquivo local `public/images/campaign/gdr.png` (`ENOENT`, pré-existente após migração para R2 no commit `6f1f3cc`). | **PARCIALMENTE ATENDIDO** |
| **Typecheck** | `npx nuxi typecheck` *(auditoria inicial)* | Exit `1`: projeto não possui `vue-tsc` nem `golar` instalados em `package.json`. | **NÃO APLICÁVEL** *(ferramenta ausente no projeto)* |
| **Lint** | `npx eslint ...` *(auditoria inicial)* | Exit `2`: projeto não possui `eslint.config.(js|mjs|cjs)`. | **NÃO APLICÁVEL** *(configuração ausente no projeto)* |
| **Limites de Linhas** | Contagem exata via PowerShell + `verify-legal-pages.mjs` | Arquivos `.ts`/`.mjs`/`.sql`: máximo **164 linhas** em `scripts/verify-security-auth.mjs` e **128 linhas** em `server/api/analytics/overview.get.ts` (limite `200`). Arquivos `.vue` alterados: máximo **387 linhas** em `app/pages/dashboard/analytics.vue` e **302 linhas** em `app/pages/campanha/dashboard.vue` (limite `500`). | **ATENDIDO** |
| **Segurança de Escopo** | `Select-String`, `git status -sb` e verificação MCP | Zero exposições de segredos ou PII nos logs/scripts, zero alterações destrutivas no Supabase ou R2 e nenhum deploy executado na Vercel. | **ATENDIDO** |

---

## 15. Pendências para Revisão Jurídica Profissional

1. Validação por advogado especialista em Direito Digital / LGPD das cláusulas de **responsabilidade, limitação proporcional e foro** nos Termos de Uso considerando os contratos B2B e eventual incidência do CDC.
2. Revisão dos **contratos / propostas comerciais** e aditivos de processamento de dados (**DPA**) firmados com clientes empresariais que utilizarão futuras integrações com a WhatsApp Business Cloud API (papel de *Tech Provider* da Meta e responsabilidade pelo opt-in/templates).
3. Verificação formal da **necessidade de nomeação de Encarregado (DPO)** ou registro de dispensa aplicável à Avyro conforme Resolução CD/ANPD nº 2/2022 e Resolução CD/ANPD nº 18/2024.
4. Validação das **Cláusulas-Padrão Contratuais** aplicáveis às transferências internacionais de dados conforme Resolução CD/ANPD nº 19/2024.
5. Revisão da **política comercial de cancelamento, reembolso e SLA** para planos de assinatura SaaS e contratos de manutenção mensal.

---

## 16. URLs Finais para Preenchimento no Meta Developers

Utilize exatamente os seguintes endereços públicos (todos retornando HTTP `200`, sem autenticação e com HTTPS em produção):

- **URL da Política de Privacidade (Privacy Policy URL):**
  `https://www.avyro.com.br/politica-de-privacidade`
- **URL dos Termos de Serviço / Uso (Terms of Service URL):**
  `https://www.avyro.com.br/termos-de-uso`
- **URL de Instruções de Exclusão de Dados (User Data Deletion URL):**
  `https://www.avyro.com.br/exclusao-de-dados`

*(Nota de compatibilidade: a rota legada `https://www.avyro.com.br/termos-de-servico` redireciona permanentemente com status HTTP `301` para `https://www.avyro.com.br/termos-de-uso`.)*

---

## 17. Parecer Final de Segurança para Publicação

- **Publicação das páginas institucionais, páginas jurídicas (`/termos-de-uso`, `/politica-de-privacidade`, `/exclusao-de-dados`), remoção das campanhas legadas, proteção de `/campanha/dashboard`, `/api/campanha/leads*`, `/dashboard/instagram`, `/api/instagram/*`, `/api/analytics/overview`, `/api/stripe/webhook` e endurecimento RLS no Supabase (`mwrtluebbiyrmjrqwhut`):** **APROVADO COM RESSALVAS NÃO BLOQUEANTES PARA ESTE ESCOPO.**
- **Justificativa técnica:** Todos os erros críticos no banco (`rls_disabled_in_public` em `link_clicks` e leitura pública de `page_views` / `campanha_gmk_leads`) e todas as falhas de autorização/assinatura/IDOR nos módulos escopo desta revisão foram corrigidos e comprovados ao vivo com **0 ERRORs** no Security Advisor e **14/14 verificações RLS** aprovadas no PostgreSQL.
- **Ressalvas registradas para acompanhamento:**
  1. Ativar *Leaked Password Protection* no painel do Supabase Auth.
  2. Rodar `node scripts/verify-security-auth.mjs` em staging/CI com `SUPABASE_SERVICE_ROLE_KEY` para validar também a camada Nuxt com usuários autenticados reais (Perfis 3 e 4).
  3. Planejar refatoração própria para autenticar os 4 endpoints ainda acoplados ao painel legado `app/pages/dashboard/index.vue` (`/api/upload`, `/api/profiles/secondary`, `/api/coupons/redeem`, `/api/stripe/checkout`).
  4. Confirmar as pendências cadastrais da Seção 12 (vinculação da empresa `63.224.466 RAQUEL BARRETOS TARIF` e regularização do CNAE `52.11-7/02`) antes do *Meta Business Verification*.
