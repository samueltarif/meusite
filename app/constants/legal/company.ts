import type { LegalCompanyInfo, LegalRouteItem } from '~/types/legal'

/** Data oficial de revisão documental verificada no repositório. */
export const LEGAL_UPDATED_AT = '09 de dezembro de 2026'
export const LEGAL_UPDATED_ISO = '2026-12-09'

/** Dados institucionais e cadastrais (comprovante RFB) aplicados aos documentos da Avyro. */
export const AVYRO_LEGAL_INFO: LegalCompanyInfo = {
  commercialName: 'Avyro Growth Company',
  brandName: 'Avyro',
  legalName: '63.224.466 RAQUEL BARRETOS TARIF',
  cnpj: '63.224.466/0001-90',
  legalNature: 'Empresário Individual',
  companySize: 'ME',
  cityState: 'São Paulo – SP',
  domain: 'avyro.com.br',
  siteUrl: 'https://www.avyro.com.br',
  email: 'samuel.tarif@gmail.com',
  whatsappDisplay: '(11) 95137-2631',
  whatsappUrl: 'https://wa.me/5511951372631',
}

/** Rotas públicas permanentes que compõem a seção Legal do site. */
export const LEGAL_ROUTES: LegalRouteItem[] = [
  {
    label: 'Termos de Uso',
    shortLabel: 'Termos de Uso',
    to: '/termos-de-uso',
    description: 'Condições de uso do site, plataformas SaaS, serviços e integrações Meta.',
  },
  {
    label: 'Política de Privacidade',
    shortLabel: 'Política de Privacidade',
    to: '/politica-de-privacidade',
    description: 'Tratamento de dados pessoais, LGPD, cookies, segurança e Platform Data.',
  },
  {
    label: 'Exclusão de Dados',
    shortLabel: 'Exclusão de Dados',
    to: '/exclusao-de-dados',
    description: 'Instruções públicas para remoção de dados e desconexão de contas Meta.',
  },
]
