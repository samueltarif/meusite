import { AVYRO_LEGAL_INFO } from '~/constants/legal/company'
import type { LegalSection } from '~/types/legal'

/** Seções 1 a 5 da Política de Privacidade da Avyro Growth Company. */
export const privacyPart1: LegalSection[] = [
  {
    id: 'identificacao',
    title: '1. Identificação do Responsável pelo Tratamento',
    paragraphs: [
      `A operação digital identificada pela marca comercial ${AVYRO_LEGAL_INFO.commercialName} ("Avyro", "nós" ou "nosso"), vinculada ao nome empresarial ${AVYRO_LEGAL_INFO.legalName}, inscrita no CNPJ sob o nº ${AVYRO_LEGAL_INFO.cnpj} (${AVYRO_LEGAL_INFO.legalNature}, Porte ${AVYRO_LEGAL_INFO.companySize}, município de ${AVYRO_LEGAL_INFO.cityState}) e operadora do domínio ${AVYRO_LEGAL_INFO.domain}, zela pela privacidade, transparência e proteção dos dados pessoais tratados em suas plataformas e serviços.`,
      'Este documento foi elaborado em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018), o Marco Civil da Internet (Lei nº 12.965/2014), as regulamentações vigentes da Autoridade Nacional de Proteção de Dados (ANPD) e os Termos da Plataforma e Políticas do Desenvolvedor da Meta.',
    ],
    bullets: [
      `Marca comercial utilizada no site: ${AVYRO_LEGAL_INFO.commercialName}`,
      `Nome empresarial: ${AVYRO_LEGAL_INFO.legalName} · CNPJ ${AVYRO_LEGAL_INFO.cnpj} (${AVYRO_LEGAL_INFO.legalNature} · Porte ${AVYRO_LEGAL_INFO.companySize})`,
      `Município: ${AVYRO_LEGAL_INFO.cityState}`,
      `Canal oficial de privacidade e suporte (LGPD): ${AVYRO_LEGAL_INFO.email}`,
      `Atendimento complementar via WhatsApp: ${AVYRO_LEGAL_INFO.whatsappDisplay}`,
      `Site institucional: ${AVYRO_LEGAL_INFO.siteUrl}`,
    ],
  },
  {
    id: 'abrangencia',
    title: '2. Abrangência desta Política',
    paragraphs: [
      'Esta Política de Privacidade aplica-se a todo o ecossistema digital operado pela Avyro em avyro.com.br, e não apenas a páginas isoladas de campanha. Isso inclui:',
    ],
    bullets: [
      'O site institucional da Avyro, páginas de serviços por segmento, exemplos demonstrativos e formulários de solicitação de orçamento;',
      'A plataforma SaaS de criação e gestão de perfis e links (Link-in-Bio), incluindo autenticação, editor, upload de mídias e relatórios de cliques/visualizações;',
      'Painéis administrativos, registros históricos de leads e módulos internos de gestão comercial restritos à equipe autorizada;',
      'Landing pages e soluções digitais contratadas sob medida por clientes corporativos;',
      'Integrações atuais com a Meta (Instagram Login for Business / Meta Graph API) e disposições condicionais aplicáveis à futura integração com a WhatsApp Business Cloud API oficial da Meta.',
    ],
  },
  {
    id: 'categorias-dados',
    title: '3. Categorias de Dados Tratados',
    paragraphs: [
      'Distinguimos abaixo os dados efetivamente tratados nas funcionalidades atualmente em operação daqueles que somente serão tratados após implementação e aprovação de integrações futuras:',
    ],
    subsections: [
      {
        title: '3.1. Dados tratados nas funcionalidades atualmente ativas',
        bullets: [
          'Cadastro e autenticação (Supabase Auth): e-mail, senha protegida por hash gerenciado pelo provedor de autenticação, nome de usuário (handle), tokens de sessão e logs de autenticação.',
          'Perfil público e mídia: nome/título do perfil, biografia, links personalizados, temas visuais, avatar e arquivos de imagem ou mídia enviados para o repositório de armazenamento (Cloudflare R2).',
          'Contato e captação de leads: nome, e-mail, telefone/WhatsApp, tipo de serviço solicitado e informações de orçamento ou atendimento comercial (incluindo registros históricos conservados em painéis internos de gestão).',
          'Navegação, dispositivo e telemetria: endereço IP, agente de navegador, URL de origem (referrer), páginas acessadas, cliques em links, parâmetros de campanha (UTM, gclid, gbraid, wbraid) e interações coletadas via Microsoft Clarity e analytics interno.',
          'Assinaturas e cobrança: e-mail, identificadores de cliente e assinatura na Stripe (stripe_customer_id e stripe_subscription_id), tipo de plano e status da assinatura. A Avyro não armazena dados completos de cartão de crédito.',
          'Integrações Instagram e dados comerciais B2B: identificador da conta Instagram, nome de usuário, token OAuth mantido em servidor, eventos recebidos via webhook (sender_id, mensagens/comentários, IDs de mídia), regras de resposta configuradas e dados empresariais de prospecção (razão/nome comercial, telefone/e-mail corporativo e histórico de contato no CRM interno).',
        ],
      },
      {
        title: '3.2. Dados condicionais para futura integração com WhatsApp Business Cloud API',
        bullets: [
          'Somente após implementação técnica, autorização válida do cliente e aprovação aplicável pela Meta poderão ser tratados: identificador da conta WhatsApp Business (WABA ID), identificador de número (Phone Number ID), identificadores de mensagens, nome/telefone de contatos, conteúdo de mensagens enviadas e recebidas, modelos (templates), arquivos de mídia e status de envio, entrega e leitura.',
        ],
      },
    ],
  },
  {
    id: 'finalidades-bases-legais',
    title: '4. Finalidades e Bases Legais (LGPD)',
    paragraphs: [
      'Cada atividade de tratamento realizada pela Avyro apoia-se em uma base legal específica prevista no art. 7º da Lei nº 13.709/2018 (LGPD), evitando o uso genérico ou indiscriminado do consentimento:',
    ],
    table: {
      headers: ['Atividade de tratamento', 'Finalidade principal', 'Base legal (LGPD)'],
      rows: [
        [
          'Cadastro, login e manutenção de contas SaaS',
          'Autenticar usuários, hospedar páginas e operar recursos contratados',
          'Execução de contrato ou procedimentos preliminares (Art. 7º, V)',
        ],
        [
          'Formulários de orçamento e atendimento comercial',
          'Responder solicitações, elaborar propostas e agendar atendimentos',
          'Procedimentos preliminares / execução contratual (Art. 7º, V)',
        ],
        [
          'Cobrança e gestão de assinaturas via Stripe',
          'Processar planos pagos, cupons e prevenir fraudes financeiras',
          'Execução de contrato (Art. 7º, V) e obrigação legal (Art. 7º, II)',
        ],
        [
          'Integrações autorizadas Meta (Instagram / futuro WhatsApp)',
          'Executar automações, respostas e atendimento conforme instruções do cliente',
          'Execução de contrato (Art. 7º, V) mediante autorização da conta',
        ],
        [
          'Analytics interno, usabilidade (Clarity) e segurança de logs',
          'Medir acessos, diagnosticar falhas, evitar abusos e proteger aplicações',
          'Legítimo interesse (Art. 7º, IX) e obrigação legal (Art. 7º, II)',
        ],
        [
          'Medição de conversão Google Ads em páginas de campanha',
          'Atribuir cliques no WhatsApp a campanhas publicitárias quando ativo',
          'Consentimento prévio do visitante (Art. 7º, I)',
        ],
      ],
    },
  },
  {
    id: 'dados-meta',
    title: '5. Tratamento de Dados Provenientes da Meta (Platform Data)',
    paragraphs: [
      'A Avyro utiliza ou planeja utilizar interfaces oficiais da Meta — atualmente Instagram Login for Business / Meta Graph API com Webhooks e, futuramente mediante aprovação, WhatsApp Business Cloud API, Meta Business Login e Embedded Signup — exclusivamente para viabilizar as funcionalidades solicitadas pelos usuários e empresas clientes.',
    ],
    bullets: [
      'Quais dados são acessados: na integração Instagram, ID e nome de usuário da conta, comentários e mensagens diretas encaminhadas via webhook; na futura integração WhatsApp Business (quando aprovada e ativa), WABA ID, Phone Number ID, contatos, conteúdo de mensagens, templates, mídias e status de entrega/leitura.',
      'Como a autorização é concedida: mediante fluxo oficial OAuth da Meta ou Embedded Signup acionado voluntariamente pelo titular ou administrador autorizado da conta empresarial, sem jamais solicitar senha da conta Meta.',
      'Por que são necessários e como são usados: exclusivamente para exibir eventos no painel autenticado, executar regras de resposta configuradas pelo usuário, viabilizar atendimento comercial e sincronizar o status da integração.',
      'Onde são armazenados: em banco de dados gerenciado no Supabase (e, quando aplicável a arquivos de mídia enviados, no armazenamento Cloudflare R2), com tokens mantidos em ambiente server-side sem envio ao navegador.',
      'Compartilhamento restrito: Dados da Plataforma são compartilhados apenas com suboperadores estritamente necessários à operação técnica ou mediante instrução expressa do cliente e exigência legal, nunca sendo vendidos, licenciados ou usados para vigilância, discriminação ou treinamento de modelos de IA.',
      'Exclusão e revogação: o acesso pode ser revogado pelo painel da Avyro ou nas configurações da Meta, e a exclusão dos registros armazenados pode ser solicitada a qualquer momento conforme a página /exclusao-de-dados.',
    ],
    callout: {
      tone: 'meta',
      title: 'Conformidade com os Termos da Plataforma da Meta',
      text: 'As disposições referentes à WhatsApp Business Cloud API e ao papel de Tech Provider aplicam-se de forma condicional e somente produzirão efeito operacional após implementação técnica completa e aprovação formal da Meta no App Review / Advanced Access.',
    },
  },
]
