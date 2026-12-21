/** JSON-LD helpers for Facilities Inc public pages. */

import { facilitiesOrgEntity } from './content/facilities-org';
import {
  FACILITIES_CENTRE_SIZE_RANGE,
  SUMMIT_ONE_SIZE_RANGE,
} from './content/inventory-facts.generated';
import { RENT_RATE_GUIDANCE } from './content/rent-rates';

export interface FaqItem {
  q: string;
  a: string;
}

const SITE_ORIGIN = 'https://facilitiesinc.netlify.app';

export function faqPageEntity(faqs: FaqItem[]): Record<string, unknown> {
  return {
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

export function buildFaqPageSchema(faqs: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    ...faqPageEntity(faqs),
  };
}

export function buildBreadcrumbList(
  crumbs: { name: string; url: string }[]
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}

export function buildRentAggregateOffer(): Record<string, unknown> {
  return {
    '@type': 'AggregateOffer',
    priceCurrency: 'PHP',
    lowPrice: 600,
    highPrice: 1200,
    unitText: 'sqm per month',
    description: RENT_RATE_GUIDANCE,
    seller: { '@id': `${SITE_ORIGIN}/#organization` },
  };
}

export function buildPlaceSchema(input: {
  name: string;
  streetAddress: string;
  url: string;
  description: string;
  telephone?: string;
  alternateName?: string;
  postalCode?: string;
  minSqm?: number;
  maxSqm?: number;
}): Record<string, unknown> {
  const floorSize =
    input.minSqm != null && input.maxSqm != null
      ? {
          '@type': 'QuantitativeValue',
          minValue: input.minSqm,
          maxValue: input.maxSqm,
          unitCode: 'MTK',
          unitText: 'sqm',
        }
      : undefined;

  return {
    '@type': 'Place',
    name: input.name,
    ...(input.alternateName ? { alternateName: input.alternateName } : {}),
    description: input.description,
    url: input.url,
    address: {
      '@type': 'PostalAddress',
      streetAddress: input.streetAddress,
      ...(input.postalCode ? { postalCode: input.postalCode } : {}),
      addressLocality: 'Mandaluyong City',
      addressRegion: 'Metro Manila',
      addressCountry: 'PH',
    },
    ...(input.telephone ? { telephone: input.telephone } : {}),
    ...(floorSize ? { floorSize } : {}),
  };
}

export type BuildingSchemaKey = 'summit-one' | 'facilities-centre';

export function buildBuildingListingSchema(input: {
  buildingKey: BuildingSchemaKey;
  name: string;
  alternateName?: string;
  streetAddress: string;
  url: string;
  description: string;
  faqs: FaqItem[];
}): Record<string, unknown> {
  const sizeRange =
    input.buildingKey === 'summit-one' ? SUMMIT_ONE_SIZE_RANGE : FACILITIES_CENTRE_SIZE_RANGE;
  const place = buildPlaceSchema({
    name: input.name,
    alternateName: input.alternateName,
    streetAddress: input.streetAddress,
    url: input.url,
    description: input.description,
    telephone: '+639335383815',
    postalCode: input.buildingKey === 'summit-one' ? '1552' : undefined,
    minSqm: sizeRange.minSqm,
    maxSqm: sizeRange.maxSqm,
  });
  return buildSchemaGraph([
    facilitiesOrgEntity(),
    { ...place, offers: buildRentAggregateOffer() },
    faqPageEntity(input.faqs),
    buildBreadcrumbList([
      { name: 'Home', url: SITE_ORIGIN },
      { name: input.name, url: input.url },
    ]),
  ]);
}

export function buildUnitListingSchema(input: {
  canonicalUrl: string;
  h1: string;
  unitNumber: string;
  areaSqm: string;
  buildingName: string;
  buildingUrl: string;
  rented: boolean;
  monthlyRent?: number | string | null;
}): Record<string, unknown> {
  const areaNum = parseFloat(String(input.areaSqm).replace(/,/g, ''));
  const floorSize = Number.isFinite(areaNum)
    ? {
        '@type': 'QuantitativeValue',
        value: areaNum,
        unitCode: 'MTK',
        unitText: 'sqm',
      }
    : undefined;

  const itemOffered = {
    '@type': 'Accommodation',
    name: `Unit ${input.unitNumber}`,
    ...(floorSize ? { floorSize } : {}),
  };

  const offer = input.rented
    ? {
        '@type': 'Offer',
        availability: 'https://schema.org/SoldOut',
        itemOffered,
      }
    : {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceCurrency: 'PHP',
        ...(input.monthlyRent != null && String(input.monthlyRent).trim() !== ''
          ? { price: String(input.monthlyRent) }
          : {}),
        description: RENT_RATE_GUIDANCE,
        itemOffered,
        seller: { '@id': `${SITE_ORIGIN}/#organization` },
      };

  return buildSchemaGraph([
    facilitiesOrgEntity(),
    {
      '@type': 'RealEstateListing',
      name: input.h1,
      url: input.canonicalUrl,
      offers: offer,
    },
    buildBreadcrumbList([
      { name: 'Home', url: SITE_ORIGIN },
      { name: input.buildingName, url: input.buildingUrl },
      { name: `Unit ${input.unitNumber}`, url: input.canonicalUrl },
    ]),
  ]);
}

export function buildBlogPostSchema(input: {
  title: string;
  canonicalUrl: string;
  description: string;
  imageUrl: string;
  publishedAt?: string | null;
  updatedAt?: string | null;
}): Record<string, unknown> {
  const datePublished = input.publishedAt || undefined;
  const dateModified = input.updatedAt || input.publishedAt || undefined;

  return buildSchemaGraph([
    facilitiesOrgEntity(),
    {
      '@type': 'BlogPosting',
      headline: input.title,
      description: input.description,
      url: input.canonicalUrl,
      image: input.imageUrl,
      ...(datePublished ? { datePublished } : {}),
      ...(dateModified ? { dateModified } : {}),
      author: { '@id': `${SITE_ORIGIN}/#organization` },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
    buildBreadcrumbList([
      { name: 'Home', url: SITE_ORIGIN },
      { name: 'Blog', url: `${SITE_ORIGIN}/blog` },
      { name: input.title, url: input.canonicalUrl },
    ]),
  ]);
}

export function buildBlogIndexSchema(): Record<string, unknown> {
  return buildSchemaGraph([
    facilitiesOrgEntity(),
    buildBreadcrumbList([
      { name: 'Home', url: SITE_ORIGIN },
      { name: 'Blog', url: `${SITE_ORIGIN}/blog` },
    ]),
  ]);
}

export function buildSchemaGraph(parts: Record<string, unknown>[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': parts,
  };
}