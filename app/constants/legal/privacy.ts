import { AVYRO_LEGAL_INFO, LEGAL_UPDATED_AT, LEGAL_UPDATED_ISO } from '~/constants/legal/company'
import { privacyPart1 } from '~/constants/legal/privacyPart1'
import { privacyPart2 } from '~/constants/legal/privacyPart2'
import { privacyPart3 } from '~/constants/legal/privacyPart3'
import type { LegalDocument } from '~/types/legal'

/** Documento consolidado da Política de Privacidade da Avyro Growth Company. */
export const privacyDocument: LegalDocument = {
  slug: 'politica-de-privacidade',
  path: '/politica-de-privacidade',
  badge: 'Conformidade LGPD, ANPD & Meta Platform Terms',
  title: 'Política de Privacidade',
  seoTitle: `Política de Privacidade | ${AVYRO_LEGAL_INFO.commercialName}`,
  seoDescription: 'Política de Privacidade da Avyro Growth Company. Detalhes sobre coleta, bases legais LGPD, cookies, segurança, fornecedores e integrações Meta.',
  summary: 'Transparência sobre dados pessoais tratados no site institucional, plataforma SaaS, campanhas e integrações autorizadas da Avyro em conformidade com a LGPD e a Meta.',
  updatedAt: LEGAL_UPDATED_AT,
  updatedIso: LEGAL_UPDATED_ISO,
  mailtoSubject: 'Privacidade e LGPD - Avyro Growth Company',
  sections: [
    ...privacyPart1,
    ...privacyPart2,
    ...privacyPart3,
  ],
}
