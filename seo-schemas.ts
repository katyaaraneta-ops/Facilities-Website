/** JSON-LD helpers for Facilities Inc public pages. */

export interface FaqItem {
  q: string;
  a: string;
}

export function buildFaqPageSchema(faqs: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildPlaceSchema(input: {
  name: string;
  streetAddress: string;
  url: string;
  description: string;
  telephone?: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: input.name,
    description: input.description,
    url: input.url,
    address: {
      '@type': 'PostalAddress',
      streetAddress: input.streetAddress,
      addressLocality: 'Mandaluyong City',
      addressRegion: 'Metro Manila',
      addressCountry: 'PH',
    },
    ...(input.telephone ? { telephone: input.telephone } : {}),
  };
}

export function buildSchemaGraph(parts: Record<string, unknown>[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': parts,
  };
}