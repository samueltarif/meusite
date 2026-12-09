import { AVYRO_LEGAL_INFO } from '~/constants/legal/company'
import type { LegalDocument } from '~/types/legal'

/** Configura metadados SEO, Open Graph, canonical e dados estruturados sem sobrescrever scripts globais (como o Clarity). */
export function useLegalSeo(doc: LegalDocument) {
  const baseUrl = AVYRO_LEGAL_INFO.siteUrl.replace(/\/$/, '')
  const canonicalUrl = `${baseUrl}${doc.path}`
  const socialImage = `${baseUrl}/images/avyro-social.png`

  useSeoMeta({
    title: doc.seoTitle,
    description: doc.seoDescription,
    robots: 'index, follow',
    ogTitle: doc.seoTitle,
    ogDescription: doc.seoDescription,
    ogUrl: canonicalUrl,
    ogType: 'website',
    ogLocale: 'pt_BR',
    ogSiteName: AVYRO_LEGAL_INFO.commercialName,
    ogImage: socialImage,
    twitterCard: 'summary_large_image',
    twitterTitle: doc.seoTitle,
    twitterDescription: doc.seoDescription,
    twitterImage: socialImage,
  })

  useHead({
    link: [{ rel: 'canonical', href: canonicalUrl }],
    script: [
      {
        key: `legal-webpage-${doc.slug}`,
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: doc.title,
          description: doc.seoDescription,
          url: canonicalUrl,
          inLanguage: 'pt-BR',
          dateModified: doc.updatedIso,
          publisher: {
            '@type': 'Organization',
            name: AVYRO_LEGAL_INFO.commercialName,
            legalName: AVYRO_LEGAL_INFO.legalName,
            taxID: AVYRO_LEGAL_INFO.cnpj,
            url: `${baseUrl}/`,
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'São Paulo',
              addressRegion: 'SP',
              addressCountry: 'BR',
            },
          },
        }),
      },
      {
        key: `legal-breadcrumbs-${doc.slug}`,
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Avyro', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: doc.title, item: canonicalUrl },
          ],
        }),
      },
    ],
  })
}
