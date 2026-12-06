import { buildFaqPageSchema, buildPlaceSchema, buildSchemaGraph } from '../seo-schemas';

const SITE_ORIGIN = 'https://facilitiesinc.netlify.app';

export const MANDALUYONG_OFFICE_FAQS: { q: string; a: string }[] = [
  {
    q: 'Where can I find office space in Mandaluyong?',
    a: 'Facilities Inc lists office units in Summit One Tower at 530 Shaw Boulevard and Facilities Centre at 548 Shaw Boulevard, Mandaluyong City. Browse building pages or the Shaw Boulevard and office rental guides linked from this page.',
  },
  {
    q: 'Is Mandaluyong a good place for an office?',
    a: 'Mandaluyong sits between Ortigas and Makati with access via Shaw Boulevard and EDSA. It suits SMEs, corporate teams, and operations that want a central Metro Manila address without core-CBD pricing.',
  },
  {
    q: 'How much does office space cost in Mandaluyong?',
    a: 'Rates depend on building, floor area, fit-out, and lease terms. Our office rental guide for Mandaluyong notes that published inventory often starts around ₱500 per square meter per month, with wider ranges for grade and size. See the office rental in Mandaluyong page for pricing FAQs.',
  },
  {
    q: 'What office sizes are available in Mandaluyong through Facilities Inc?',
    a: 'Published inventory includes Facilities Centre units from approximately 37 sqm to 858 sqm (small to mid-size formats and larger plates per listings) and Summit One Tower units with larger floor plates (listings reference sizes from about 766 sqm upward on building pages). Confirm live availability on each building page.',
  },
  {
    q: 'What is included with office space along Shaw Boulevard?',
    a: 'Inclusions vary by unit and building. Facilities Centre listings note restroom inclusion and 24/7 security; both managed buildings are described on this site as PEZA-accredited where eligibility applies, with parking, security, and building-grade infrastructure as published on the homepage and building pages.',
  },
];

export const MANDALUYONG_OFFICE_SCHEMA = buildSchemaGraph([
  buildFaqPageSchema(MANDALUYONG_OFFICE_FAQS),
  buildPlaceSchema({
    name: 'Summit One Tower',
    streetAddress: '530 Shaw Boulevard',
    url: `${SITE_ORIGIN}/units/summit-one`,
    description:
      'Commercial office building on Shaw Boulevard, Mandaluyong — office units for lease through Facilities Inc, near MRT Shaw Station.',
    telephone: '+639335383815',
  }),
  buildPlaceSchema({
    name: 'Facilities Centre',
    streetAddress: '548 Shaw Boulevard',
    url: `${SITE_ORIGIN}/units/facilities-centre`,
    description:
      'PEZA-accredited commercial and office building on Shaw Boulevard, Mandaluyong — small to mid-size and larger office units for lease through Facilities Inc.',
    telephone: '+639335383815',
  }),
  {
    '@type': 'RealEstateAgent',
    name: 'Facilities, Inc',
    url: SITE_ORIGIN,
    telephone: '+639335383815',
    email: 'mercy.laurenciano@gmail.com',
    areaServed: {
      '@type': 'City',
      name: 'Mandaluyong City',
    },
  },
]);