import { buildPlaceSchema, buildSchemaGraph, faqPageEntity } from '../seo-schemas';
import { facilitiesOrgEntity } from './facilities-org';
import { MANDALUYONG_SIZES_FAQ_ANSWER } from './inventory-facts.generated';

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
    a: `Facilities Inc's offices on Shaw Boulevard, Mandaluyong, are asking around ₱600 per sqm per month, negotiable, and typically ₱500–₱1,200 per sqm depending on the unit and lease terms. At ₱600, a 100 sqm office is about ₱60,000 a month in base rent, before association dues and parking. Published unit cards show asking figures where available; enquire for a formal quotation. See the office rental in Mandaluyong page for more pricing FAQs.`,
  },
  {
    q: 'What office sizes are available in Mandaluyong through Facilities Inc?',
    a: MANDALUYONG_SIZES_FAQ_ANSWER,
  },
  {
    q: 'What is included with office space along Shaw Boulevard?',
    a: 'Inclusions vary by unit and building. Facilities Centre listings note restroom inclusion and 24/7 security; both managed buildings are described on this site as PEZA-accredited where eligibility applies, with parking, security, and building-grade infrastructure as published on the homepage and building pages.',
  },
];

export const MANDALUYONG_OFFICE_SCHEMA = buildSchemaGraph([
  facilitiesOrgEntity(),
  faqPageEntity(MANDALUYONG_OFFICE_FAQS),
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
      'PEZA-accredited commercial and office building on Shaw Boulevard, Mandaluyong — office units for lease through Facilities Inc (see listings for current sizes).',
    telephone: '+639335383815',
  }),
]);