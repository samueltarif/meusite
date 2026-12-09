import { AVYRO_LEGAL_INFO, LEGAL_UPDATED_AT, LEGAL_UPDATED_ISO } from '~/constants/legal/company'
import { dataDeletionPart1 } from '~/constants/legal/dataDeletionPart1'
import { dataDeletionPart2 } from '~/constants/legal/dataDeletionPart2'
import type { LegalDocument } from '~/types/legal'

/** Documento consolidado de Instruções para Exclusão de Dados da Avyro Growth Company. */
export const dataDeletionDocument: LegalDocument = {
  slug: 'exclusao-de-dados',
  path: '/exclusao-de-dados',
  badge: 'LGPD & Meta Data Deletion Instructions',
  title: 'Exclusão de Dados',
  seoTitle: `Instruções para Exclusão de Dados | ${AVYRO_LEGAL_INFO.commercialName}`,
  seoDescription: 'Saiba como solicitar a exclusão de seus dados pessoais, encerrar sua conta Avyro e desconectar integrações com Facebook, Instagram e WhatsApp Business.',
  summary: 'Orientações públicas e permanentes para exercer seus direitos de eliminação de dados pessoais (LGPD) e revogar integrações com a Meta.',
  updatedAt: LEGAL_UPDATED_AT,
  updatedIso: LEGAL_UPDATED_ISO,
  mailtoSubject: 'Solicitação de Exclusão de Dados - Avyro',
  sections: [
    ...dataDeletionPart1,
    ...dataDeletionPart2,
  ],
}
