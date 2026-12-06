/** NAP + org JSON-LD facts — must match visible site contact copy only. */

const SITE_ORIGIN = 'https://facilitiesinc.netlify.app';

export const FACILITIES_ORG_ID = `${SITE_ORIGIN}/#organization`;

const ORG_LOGO = `${SITE_ORIGIN}/images/summit-one-tower.png`;

/** Entity node for @graph (no @context). */
export function facilitiesOrgEntity(): Record<string, unknown> {
  return {
    '@type': 'RealEstateAgent',
    '@id': FACILITIES_ORG_ID,
    name: 'Facilities, Inc',
    url: SITE_ORIGIN,
    logo: ORG_LOGO,
    image: ORG_LOGO,
    description:
      'Office space for lease in Mandaluyong, Philippines — Facilities, Inc. offers premium office units in Summit One Tower and Facilities Centre along Shaw Boulevard.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '23/F Summit One Tower, 530 Shaw Blvd',
      addressLocality: 'Mandaluyong City',
      postalCode: '1552',
      addressRegion: 'Metro Manila',
      addressCountry: 'PH',
    },
    telephone: '+639335383815',
    email: 'mercy.laurenciano@gmail.com',
    areaServed: 'Metro Manila',
  };
}