import { AVYRO_LEGAL_INFO } from '~/constants/legal/company'
import type { LegalSection } from '~/types/legal'

/** Seções 11 a 15 da Política de Privacidade da Avyro Growth Company. */
export const privacyPart3: LegalSection[] = [
  {
    id: 'direitos-titulares',
    title: '11. Direitos dos Titulares (Art. 18 da LGPD)',
    paragraphs: [
      'Em conformidade com o art. 18 da Lei nº 13.709/2018 (LGPD), o titular de dados pessoais pode exercer, mediante requisição gratuita ao canal oficial da Avyro, os seguintes direitos:',
    ],
    bullets: [
      'Confirmação da existência de tratamento de seus dados pessoais;',
      'Acesso aos dados pessoais mantidos pela Avyro;',
      'Correção de dados incompletos, inexatos ou desatualizados;',
      'Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a LGPD;',
      'Portabilidade dos dados a outro fornecedor de serviço ou produto, observada a regulamentação da ANPD;',
      'Eliminação dos dados pessoais tratados com base no consentimento, ressalvadas as hipóteses legais de conservação (Art. 16);',
      'Informação sobre as entidades públicas e privadas com as quais houve uso compartilhado de dados;',
      'Informação sobre a possibilidade de não fornecer consentimento e sobre as consequências da negativa;',
      'Revogação do consentimento a qualquer momento;',
      'Oposição ao tratamento realizado com fundamento em outras bases legais em caso de descumprimento da LGPD;',
      'Revisão de decisões tomadas unicamente com base em tratamento automatizado, quando aplicável;',
      'Direito de peticionar perante a Autoridade Nacional de Proteção de Dados (ANPD) caso entenda haver violação a seus direitos.',
    ],
  },
  {
    id: 'cookies',
    title: '12. Cookies, Armazenamento Local e Rastreamento',
    paragraphs: [
      'Conforme verificação técnica do código da aplicação, utilizamos as seguintes categorias de armazenamento e rastreamento no navegador:',
    ],
    bullets: [
      'Essenciais e de sessão: armazenamento local (localStorage) e cookies de sessão do Supabase Auth para manter o usuário autenticado no painel, além da chave avyro-ads-consent-v1 para registrar a escolha de consentimento em campanhas.',
      'Analíticos e de usabilidade (Microsoft Clarity): a tag global do Microsoft Clarity (ID z0y9ky79tm) é carregada nas páginas do site para analisar interações, rolagem e usabilidade. O visitante pode restringir ou bloquear cookies e scripts analíticos diretamente nas configurações de seu navegador.',
      'Medição de publicidade (Google Ads): ativa somente em páginas de campanha quando configurada e exclusivamente após consentimento expresso no banner "Medição de anúncios", medindo apenas o clique para abertura do WhatsApp — com personalização de anúncios desativada e sem envio de conteúdo de mensagens. A preferência pode ser alterada a qualquer momento pelo botão "Preferências de cookies".',
      'Analytics próprio de perfis públicos: contabilização de visualizações (page_views) e cliques em links (link_clicks) com origem de plataforma e referrer para exibição de métricas ao titular do perfil.',
    ],
  },
  {
    id: 'ia-automacoes',
    title: '13. Inteligência Artificial e Automações',
    paragraphs: [
      'A transparência sobre o uso de automações e inteligência artificial segue estritamente o que existe na operação atual da Avyro:',
    ],
    bullets: [
      'Situação atual: a plataforma não envia dados pessoais de usuários, leads ou Dados da Plataforma da Meta para APIs externas de modelos de inteligência artificial (LLMs). As respostas automáticas existentes no módulo de Instagram funcionam por regras determinísticas de palavra-chave definidas pelo usuário.',
      'Uso criativo no desenvolvimento de sites: menções institucionais a IA no site referem-se ao apoio de ferramentas generativas pela equipe na etapa de concepção de layouts e textos, sem uso de dados privados de clientes finais sem autorização.',
      'Automações futuras com WhatsApp e IA: caso recursos de atendimento automatizado ou IA venham a ser incorporados futuramente, serão previamente documentados nesta Política com indicação de provedores e finalidades, respeitando as vedações da Meta quanto ao uso de Platform Data para treinamento de modelos e garantindo transferência clara e direta para atendimento humano.',
    ],
  },
  {
    id: 'incidentes',
    title: '14. Incidentes de Segurança',
    paragraphs: [
      'Caso seja identificado qualquer incidente de segurança envolvendo acesso não autorizado, destruição, perda, alteração ou vazamento de dados pessoais que possa acarretar risco ou dano relevante aos titulares, a Avyro adotará prontamente medidas de contenção, investigação e remediação.',
      'Observado o art. 48 da LGPD e a Resolução CD/ANPD nº 15/2024, a Avyro comunicará a ocorrência à ANPD e aos titulares afetados nos prazos e condições regulamentares aplicáveis, bem como reportará prontamente à Meta por meio do canal oficial de incidentes caso haja impacto sobre Dados da Plataforma ou sistemas integrados.',
    ],
  },
  {
    id: 'contato',
    title: '15. Atualizações desta Política e Contato',
    paragraphs: [
      'Esta Política de Privacidade pode ser atualizada a qualquer momento para refletir ajustes operacionais, novas integrações autorizadas ou atualizações legislativas e regulatórias, exibindo sempre a data da última revisão no topo do documento.',
      'Para exercer seus direitos previstos na LGPD, esclarecer dúvidas sobre esta Política ou enviar solicitações ao responsável pelo atendimento de privacidade, utilize os canais oficiais abaixo:',
    ],
    bullets: [
      `Marca comercial: ${AVYRO_LEGAL_INFO.commercialName} · Nome empresarial: ${AVYRO_LEGAL_INFO.legalName}`,
      `CNPJ: ${AVYRO_LEGAL_INFO.cnpj} (${AVYRO_LEGAL_INFO.legalNature} · Porte ${AVYRO_LEGAL_INFO.companySize}) · ${AVYRO_LEGAL_INFO.cityState}`,
      `E-mail de privacidade e suporte: ${AVYRO_LEGAL_INFO.email}`,
      `WhatsApp de atendimento: ${AVYRO_LEGAL_INFO.whatsappDisplay}`,
      'Documentos relacionados: /termos-de-uso e /exclusao-de-dados',
    ],
  },
]
