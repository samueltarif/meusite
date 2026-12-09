/** Tipos compartilhados para os documentos jurídicos institucionais da Avyro. */

export interface LegalRouteItem {
  label: string
  shortLabel: string
  to: string
  description: string
}

export type LegalCalloutTone = 'info' | 'meta' | 'future' | 'warning'

export interface LegalCallout {
  tone: LegalCalloutTone
  title: string
  items?: string[]
  text?: string
}

export interface LegalTable {
  caption?: string
  headers: string[]
  rows: string[][]
}

export interface LegalSubsection {
  title: string
  paragraphs?: string[]
  bullets?: string[]
  ordered?: string[]
}

export interface LegalLinkItem {
  label: string
  to?: string
  href?: string
  note?: string
}

export interface LegalSection {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  ordered?: string[]
  subsections?: LegalSubsection[]
  table?: LegalTable
  callout?: LegalCallout
  links?: LegalLinkItem[]
}

export interface LegalDocument {
  slug: 'termos-de-uso' | 'politica-de-privacidade' | 'exclusao-de-dados'
  path: '/termos-de-uso' | '/politica-de-privacidade' | '/exclusao-de-dados'
  badge: string
  title: string
  seoTitle: string
  seoDescription: string
  summary: string
  updatedAt: string
  updatedIso: string
  mailtoSubject: string
  sections: LegalSection[]
}

export interface LegalCompanyInfo {
  commercialName: string
  brandName: string
  legalName: string
  cnpj: string
  legalNature: string
  companySize: string
  cityState: string
  domain: string
  siteUrl: string
  email: string
  whatsappDisplay: string
  whatsappUrl: string
}
