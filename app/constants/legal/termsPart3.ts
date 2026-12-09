import { AVYRO_LEGAL_INFO } from '~/constants/legal/company'
import type { LegalSection } from '~/types/legal'

/** Seções 11 a 15 dos Termos de Uso da Avyro Growth Company. */
export const termsPart3: LegalSection[] = [
  {
    id: 'responsabilidades',
    title: '11. Responsabilidades e Limitações',
    paragraphs: [
      'Cada parte responde pelos atos que der causa na medida de sua atuação contratual e legal, observados o Código Civil brasileiro e, quando houver relação de consumo, as normas de ordem pública do Código de Defesa do Consumidor.',
    ],
    bullets: [
      'Responsabilidade da Avyro: prestar os serviços técnicos contratados com diligência, transparência e segurança compatível com os recursos implementados, sem excluir garantias legais inderrogáveis.',
      'Responsabilidade do cliente: responder pelo conteúdo inserido em seus sites, catálogos e mensagens; pela regularidade jurídica de sua atividade comercial; pelo cumprimento das políticas da Meta e demais terceiros; e pela obtenção de bases legais válidas para dados tratados sob sua instrução.',
      'Limitações proporcionais: na máxima extensão permitida pela legislação brasileira, a Avyro não se responsabiliza por lucros cessantes decorrentes de uso indevido pelo usuário, falhas exclusivas de conexão do usuário, bloqueios de contas aplicados pela Meta por violação de políticas pelo cliente ou instabilidades de provedores terceiros fora do controle direto da Avyro.',
    ],
  },
  {
    id: 'privacidade',
    title: '12. Privacidade e Proteção de Dados',
    paragraphs: [
      'O tratamento de dados pessoais realizado no âmbito do site institucional, das plataformas SaaS, das campanhas e das integrações autorizadas é regido integralmente pela Política de Privacidade da Avyro e pelas orientações publicadas na página de Exclusão de Dados.',
      'Quando a Avyro tratar dados pessoais em nome de clientes empresariais (como em páginas de campanha de parceiros ou integrações autorizadas), atuará como Operadora nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), observando as instruções lícitas do respectivo Controlador.',
    ],
    links: [
      { label: 'Ler Política de Privacidade completa', to: '/politica-de-privacidade' },
      { label: 'Acessar Instruções de Exclusão de Dados', to: '/exclusao-de-dados' },
    ],
  },
  {
    id: 'suspensao-encerramento',
    title: '13. Suspensão e Encerramento',
    paragraphs: [
      'O usuário ou cliente pode encerrar o uso dos serviços, cancelar assinaturas contratadas ou solicitar a exclusão de sua conta e dados pelos canais oficiais da Avyro.',
    ],
    bullets: [
      'Suspensão ou encerramento pela Avyro: a Avyro poderá suspender ou encerrar contas e integrações em caso de violação destes Termos, fraude, spam, inadimplência persistente, ordem judicial/administrativa ou exigência de provedores externos (como a Meta).',
      'Desconexão de contas externas: o usuário pode desconectar integrações a qualquer momento pelo painel ou pelas configurações do provedor externo. A desconexão interrompe novas sincronizações, mas a eliminação de históricos armazenados segue o procedimento descrito na página de Exclusão de Dados.',
      'Tratamento pós-encerramento: encerrada a relação, os dados pessoais serão eliminados mediante solicitação válida ou encerramento da finalidade, ressalvadas as hipóteses legais de retenção obrigatória (Art. 16 da LGPD e Art. 15 do Marco Civil da Internet).',
    ],
  },
  {
    id: 'alteracoes',
    title: '14. Alterações nos Termos',
    paragraphs: [
      'A Avyro pode atualizar estes Termos de Uso periodicamente para refletir evoluções tecnológicas, novos serviços, mudanças em integrações oficiais (como a ativação de recursos da Meta) ou exigências legais e regulatórias.',
      'A data da última atualização ficará sempre visível no topo desta página. Em caso de alterações relevantes que impactem direitos ou obrigações de clientes ativos, a Avyro envidará esforços razoáveis para comunicá-las pelos canais cadastrados ou por aviso no site/painel.',
    ],
  },
  {
    id: 'legislacao-contato',
    title: '15. Legislação Aplicável, Foro e Contato',
    paragraphs: [
      'Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil, incluindo a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018), o Marco Civil da Internet (Lei nº 12.965/2014), o Código Civil (Lei nº 10.406/2002) e, quando aplicável, o Código de Defesa do Consumidor (Lei nº 8.078/1990).',
      'Eventuais controvérsias observarão as regras legais de competência territorial vigentes no Brasil, assegurado ao consumidor, quando aplicável, o foro de seu domicílio.',
      'Para dúvidas contratuais, suporte técnico ou solicitações relacionadas a estes Termos, utilize os canais oficiais abaixo:',
    ],
    bullets: [
      `Marca comercial: ${AVYRO_LEGAL_INFO.commercialName} · Nome empresarial: ${AVYRO_LEGAL_INFO.legalName}`,
      `CNPJ: ${AVYRO_LEGAL_INFO.cnpj} (${AVYRO_LEGAL_INFO.legalNature} · Porte ${AVYRO_LEGAL_INFO.companySize}) · ${AVYRO_LEGAL_INFO.cityState}`,
      `E-mail oficial: ${AVYRO_LEGAL_INFO.email}`,
      `WhatsApp de suporte: ${AVYRO_LEGAL_INFO.whatsappDisplay}`,
      `Endereço digital: ${AVYRO_LEGAL_INFO.siteUrl}`,
    ],
  },
]
