/**
 * SEO metadata for Facilities Inc — canonical URLs use live /units/... routes only.
 * Homepage JSON-LD: RealEstateAgent with logo, image, sameAs, and full PostalAddress.
 */

import { MANDALUYONG_OFFICE_SCHEMA } from './content/mandaluyong-office-content';
import {
  FACILITIES_CENTRE_LISTING_DESCRIPTION,
  SUMMIT_ONE_LISTING_DESCRIPTION,
} from './content/inventory-facts.generated';
import { RENT_RATE_FAQ_ANSWER_MANDALUYONG, RENT_RATE_META_SNIPPET } from './content/rent-rates';
import { buildFaqPageSchema } from './seo-schemas';

export const SITE_ORIGIN = 'https://facilitiesinc.netlify.app';

/** Interim org logo URL (matches deployed /images/); replace with /logo.png when a dedicated logo asset is added to public/. */
const HOME_ORG_LOGO_AND_IMAGE = `${SITE_ORIGIN}/images/summit-one-tower.png`;

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  canonicalUrl: string;
  ogImage?: string;
  ogType?: string;
  schema?: Record<string, unknown>;
}

export const seoMetadata: Record<string, SEOMetadata> = {
  home: {
    title: 'Facilities Inc | Office Space for Rent in Mandaluyong',
    description:
      'Facilities Inc offers premium office spaces for rent along Shaw Boulevard, Mandaluyong City. Units available in Summit One Tower and Facilities Centre. Inquire today.',
    keywords: [
      'office space for rent Mandaluyong',
      'office space Shaw Boulevard',
      'commercial space Mandaluyong',
      'office lease Mandaluyong City',
      'Summit One Tower',
      'Facilities Centre',
    ],
    h1: 'Office Space for Rent in Mandaluyong — Facilities Inc',
    canonicalUrl: `${SITE_ORIGIN}/`,
    ogType: 'website',
    ogImage: `${SITE_ORIGIN}/images/summit-one-tower.png`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      name: 'Facilities, Inc',
      url: SITE_ORIGIN,
      logo: HOME_ORG_LOGO_AND_IMAGE,
      image: HOME_ORG_LOGO_AND_IMAGE,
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
      sameAs: [],
    },
  },

  summitOne: {
    title: 'Summit One Tower Office for Rent | 530 Shaw Blvd, Mandaluyong',
    description: SUMMIT_ONE_LISTING_DESCRIPTION,
    keywords: [
      'Summit One Tower office for rent',
      'office space 530 Shaw Boulevard',
      'office near MRT Shaw',
      'commercial space Summit One',
      'Mandaluyong office units',
    ],
    h1: 'Office Units for Rent in Summit One Tower, Shaw Boulevard',
    canonicalUrl: `${SITE_ORIGIN}/units/summit-one`,
    ogType: 'website',
    ogImage: `${SITE_ORIGIN}/images/summit-one-tower.png`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Place',
      name: 'Summit One Tower',
      description:
        'Commercial office tower at 530 Shaw Boulevard, Mandaluyong City — office units for lease through Facilities Inc, near MRT Shaw Station.',
      url: `${SITE_ORIGIN}/units/summit-one`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '530 Shaw Boulevard',
        addressLocality: 'Mandaluyong City',
        addressRegion: 'Metro Manila',
        addressCountry: 'PH',
      },
      telephone: '+639335383815',
    },
  },

  facilitiesCentre: {
    title: 'The Facilities Centre | 548 Shaw Blvd Office for Rent, Mandaluyong',
    description: FACILITIES_CENTRE_LISTING_DESCRIPTION,
    keywords: [
      'The Facilities Centre',
      'Facilities Centre Shaw Blvd',
      '548 Shaw Blvd Mandaluyong',
      'office space 548 Shaw Boulevard',
      'small office space Mandaluyong',
    ],
    h1: 'The Facilities Centre — Office for Rent at 548 Shaw Boulevard, Mandaluyong',
    canonicalUrl: `${SITE_ORIGIN}/units/facilities-centre`,
    ogType: 'website',
    ogImage: `${SITE_ORIGIN}/images/facilities-centre.png`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Place',
      name: 'Facilities Centre',
      alternateName: 'The Facilities Centre',
      description:
        'PEZA-accredited commercial and office building at 548 Shaw Boulevard, Mandaluyong City — office units for lease through Facilities Inc.',
      url: `${SITE_ORIGIN}/units/facilities-centre`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '548 Shaw Boulevard',
        addressLocality: 'Mandaluyong City',
        addressRegion: 'Metro Manila',
        addressCountry: 'PH',
      },
      telephone: '+639335383815',
    },
  },

  officeSpaceMandaluyong: {
    title: 'Office Space for Rent in Mandaluyong | Shaw Blvd | Facilities Inc',
    description:
      `Office space for rent in Mandaluyong along Shaw Boulevard — Summit One Tower & Facilities Centre. ${RENT_RATE_META_SNIPPET} Unit sizes, Ortigas & MRT Shaw access, FAQs.`,
    keywords: [
      'office spaces in mandaluyong',
      'office space for rent in Mandaluyong',
      'office space for rent Mandaluyong',
      'Shaw Boulevard office space',
      'Summit One Tower Mandaluyong',
      'Facilities Centre Mandaluyong',
    ],
    h1: 'Office Space for Rent in Mandaluyong',
    canonicalUrl: `${SITE_ORIGIN}/office-space-mandaluyong`,
    ogType: 'website',
    ogImage: `${SITE_ORIGIN}/images/summit-one-tower.png`,
    schema: MANDALUYONG_OFFICE_SCHEMA,
  },

  officeSpaceShawBoulevard: {
    title: 'Office Space for Rent Along Shaw Boulevard | Facilities Inc',
    description:
      'Explore office space for rent along Shaw Boulevard in Mandaluyong, including Summit One Tower and Facilities Centre. View available units and leasing options.',
    keywords: [
      'office space for rent along Shaw Boulevard',
      'Shaw Boulevard office space',
      'office for rent Shaw Boulevard Mandaluyong',
      'Summit One Tower',
      'Facilities Centre',
      'Mandaluyong office space',
    ],
    h1: 'Office Space for Rent Along Shaw Boulevard',
    canonicalUrl: `${SITE_ORIGIN}/office-space-shaw-boulevard`,
    ogType: 'website',
    ogImage: `${SITE_ORIGIN}/images/summit-one-tower.png`,
  },

  officeSpaceNearOrtigas: {
    title: 'Premium Office Space Near Ortigas | Mandaluyong / Shaw Blvd | Facilities Inc',
    description:
      'Office space near Ortigas CBD from Mandaluyong addresses on Shaw Boulevard — Summit One Tower and Facilities Centre. Compare nearby vs inside Ortigas and browse available units.',
    keywords: [
      'office space for rent near Ortigas',
      'office space near Ortigas CBD',
      'office for rent near Ortigas',
      'Mandaluyong office space',
      'Summit One Tower',
      'Facilities Centre',
    ],
    h1: 'Office Space for Rent Near Ortigas',
    canonicalUrl: `${SITE_ORIGIN}/office-space-near-ortigas`,
    ogType: 'website',
    ogImage: `${SITE_ORIGIN}/images/summit-one-tower.png`,
  },

  officeRentalMandaluyong: {
    title: 'Office Rental in Mandaluyong — Pricing & FAQs | Facilities Inc',
    description:
      `Office rental in Mandaluyong — ${RENT_RATE_META_SNIPPET} FAQs on what affects rent; Summit One Tower & Facilities Centre on Shaw Boulevard.`,
    keywords: [
      'office rental Mandaluyong',
      'office rent in Mandaluyong',
      'office for rent Mandaluyong',
      'Shaw Boulevard office rental',
      'Summit One Tower',
      'Facilities Centre',
    ],
    h1: 'Office Rental in Mandaluyong',
    canonicalUrl: `${SITE_ORIGIN}/office-rental-mandaluyong`,
    ogType: 'website',
    ogImage: `${SITE_ORIGIN}/images/summit-one-tower.png`,
    schema: buildFaqPageSchema([
      {
        q: 'How much does office rental cost in Mandaluyong?',
        a: RENT_RATE_FAQ_ANSWER_MANDALUYONG,
      },
      {
        q: 'What factors affect office rent in Mandaluyong?',
        a: 'Rent depends on building quality, size, lease terms, fit-out, and location within Mandaluyong. Negotiated rates reflect the unit and contract length.',
      },
      {
        q: 'Where can I find office rentals in Mandaluyong?',
        a: 'You can explore buildings such as Summit One Tower and Facilities Centre for available office units.',
      },
    ]),
  },

  login: {
    title: 'Login | Facilities Inc',
    description: 'Sign in to the Facilities Inc admin portal.',
    keywords: ['Facilities Inc', 'admin login'],
    h1: 'Admin Portal',
    canonicalUrl: `${SITE_ORIGIN}/login`,
    ogType: 'website',
  },

  resetPassword: {
    title: 'Reset Password | Facilities Inc',
    description: 'Set a new password for your Facilities Inc admin account.',
    keywords: ['Facilities Inc', 'password reset'],
    h1: 'Set New Password',
    canonicalUrl: `${SITE_ORIGIN}/reset-password`,
    ogType: 'website',
  },

  admin: {
    title: 'Admin Dashboard | Facilities Inc',
    description: 'Facilities Inc unit inventory and lead management.',
    keywords: ['Facilities Inc', 'admin'],
    h1: 'Management Console',
    canonicalUrl: `${SITE_ORIGIN}/admin`,
    ogType: 'website',
  },

  blogIndex: {
    title: 'Blog | Facilities Inc',
    description: 'Insights and updates on office space leasing and commercial real estate in Mandaluyong City.',
    keywords: ['Facilities Inc', 'blog', 'office space', 'commercial real estate', 'Mandaluyong'],
    h1: 'Blog',
    canonicalUrl: `${SITE_ORIGIN}/blog`,
    ogType: 'website',
  },
};

export function getSEOMetadata(route: keyof typeof seoMetadata | string, overrides?: Partial<SEOMetadata>): SEOMetadata {
  const base = seoMetadata[route as keyof typeof seoMetadata] ?? seoMetadata.home;
  return { ...base, ...overrides };
}

export interface UnitPageSEOInput {
  unit_number: string;
  area: string;
  building_name: string;
  condition: string;
  status: string;
  /** Raw `building` param from React Router — no normalization */
  buildingParam: string;
  /** Human-readable URL segment (`url_slug`), never a legacy UUID */
  unitSlug: string;
}

/** Section 4.4 template; canonical uses slug segment (not legacy UUID) */
export interface BlogPostSEOInput {
  slug: string;
  title: string;
  excerpt?: string;
  coverImageUrl?: string;
}

export function buildBlogPostSEO(input: BlogPostSEOInput): SEOMetadata {
  const canonicalUrl = `${SITE_ORIGIN}/blog/${input.slug}`;
  const description = input.excerpt || 'Read more on the Facilities Inc blog.';
  
  return {
    title: `${input.title} | Facilities Inc Blog`,
    description: description.length > 160 ? `${description.slice(0, 157)}…` : description,
    keywords: [input.title, 'Facilities Inc', 'blog', 'commercial real estate'],
    h1: input.title,
    canonicalUrl,
    ogType: 'article',
    ogImage: input.coverImageUrl || `${SITE_ORIGIN}/images/summit-one-tower.png`,
  };
}

function unitIsRented(status: string): boolean {
  return /\brented\b/i.test(status || '');
}

export function buildUnitPageSEO(input: UnitPageSEOInput): SEOMetadata {
  const canonicalUrl = `${SITE_ORIGIN}/units/${input.buildingParam}/${input.unitSlug}`;
  const rented = unitIsRented(input.status);
  const statusLabel = input.status?.trim() || (rented ? 'Rented' : 'Available');

  const title = rented
    ? `Unit ${input.unit_number} — ${input.area} sqm Office (Rented) | ${input.building_name}, Mandaluyong`
    : `Unit ${input.unit_number} — ${input.area} sqm Office for Rent | ${input.building_name}, Mandaluyong`;

  const h1 = rented
    ? `Unit ${input.unit_number} — ${input.area} sqm at ${input.building_name} (Rented)`
    : `Unit ${input.unit_number} — ${input.area} sqm Office for Rent, ${input.building_name}, Mandaluyong`;

  const conditionPart = input.condition?.trim() ? `${input.condition.trim()}. ` : '';

  let description = rented
    ? `Unit ${input.unit_number} (${input.area} sqm) at ${input.building_name}, Shaw Boulevard, Mandaluyong — status: Rented. ${conditionPart}See other units on the building page or contact Facilities Inc.`
    : `${input.area} sqm office unit ${input.unit_number} available for rent at ${input.building_name}, Shaw Boulevard, Mandaluyong. ${conditionPart}Status: ${statusLabel}. Contact Facilities Inc to schedule a viewing.`;

  if (description.length > 160) {
    description = `${description.slice(0, 157).trimEnd()}…`;
  }

  const keywords = [
    rented
      ? `Unit ${input.unit_number} ${input.building_name} Mandaluyong`
      : `Unit ${input.unit_number} office for rent Mandaluyong`,
    `${input.area} sqm office Shaw Boulevard`,
    `${input.building_name} ${input.unit_number}`,
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: h1,
    url: canonicalUrl,
    offers: {
      '@type': 'Offer',
      availability: rented ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
    },
  };

  return {
    title,
    description,
    keywords,
    h1,
    canonicalUrl,
    ogType: 'website',
    ogImage: `${SITE_ORIGIN}/images/summit-one-tower.png`,
    schema,
  };
}
