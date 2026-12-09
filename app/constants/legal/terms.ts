import { AVYRO_LEGAL_INFO, LEGAL_UPDATED_AT, LEGAL_UPDATED_ISO } from '~/constants/legal/company'
import { termsPart1 } from '~/constants/legal/termsPart1'
import { termsPart2 } from '~/constants/legal/termsPart2'
import { termsPart3 } from '~/constants/legal/termsPart3'
import type { LegalDocument } from '~/types/legal'

/** Documento consolidado de Termos de Uso da Avyro Growth Company. */
export const termsDocument: LegalDocument = {
  slug: 'termos-de-uso',
  path: '/termos-de-uso',
  badge: 'Termos e Condições Gerais · Meta & LGPD',
  title: 'Termos de Uso',
  seoTitle: `Termos de Uso | ${AVYRO_LEGAL_INFO.commercialName}`,
  seoDescription: 'Termos de Uso do site institucional, soluções digitais, plataformas SaaS e integrações oficiais Meta da Avyro Growth Company.',
  summary: 'Condições gerais de utilização do site, serviços sob medida, plataforma SaaS, políticas de uso do WhatsApp Business e integrações autorizadas da Avyro Growth Company.',
  updatedAt: LEGAL_UPDATED_AT,
  updatedIso: LEGAL_UPDATED_ISO,
  mailtoSubject: 'Dúvida sobre Termos de Uso - Avyro',
  sections: [
    ...termsPart1,
    ...termsPart2,
    ...termsPart3,
  ],
}
