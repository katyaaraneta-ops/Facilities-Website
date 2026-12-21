import React from 'react';
import { BuildingListingSeoSections } from '../components/BuildingListingSeoSections';
import type { BuildingListingKey } from '../components/BuildingListingSeoSections';
import type { SEOMetadata } from '../seo-metadata';

const linkClass =
  'text-corporate-900 font-medium underline decoration-corporate-300 underline-offset-4';

export interface PrerenderUnitRow {
  url_slug: string;
  unit_number: string;
  area: string | number;
  status?: string;
}

export const ListingPrerender: React.FC<{
  seo: SEOMetadata;
  buildingKey: BuildingListingKey;
  units: PrerenderUnitRow[];
}> = ({ seo, buildingKey, units }) => (
  <div className="min-h-screen bg-white pt-20 pb-24">
    <div className="max-w-7xl mx-auto px-6 pt-12">
      <nav className="mb-8 text-sm uppercase tracking-wide">
        <a href="/" className={linkClass}>
          Homepage
        </a>
        {' · '}
        <a href="/office-space-mandaluyong" className={linkClass}>
          Mandaluyong office space
        </a>
      </nav>
      <h1 className="text-3xl md:text-4xl font-serif text-corporate-900 tracking-tight mb-6">{seo.h1}</h1>
      {buildingKey === 'summit-one' ? (
        <p className="text-base text-corporate-600 mb-4">
          530 Shaw Boulevard, Mandaluyong City, Metro Manila 1552
        </p>
      ) : null}
      <p className="text-corporate-600 mb-10">
        {units.length} published unit{units.length === 1 ? '' : 's'} in our inventory (availability may change).
      </p>
      <section aria-labelledby="unit-list-prerender" className="mb-16">
        <h2 id="unit-list-prerender" className="text-xl font-serif text-corporate-900 mb-6 border-b border-corporate-200 pb-3">
          Available units
        </h2>
        <ul className="space-y-3">
          {units.map((u) => (
            <li key={u.url_slug}>
              <a href={`/units/${buildingKey}/${u.url_slug}`} className={linkClass}>
                Unit {u.unit_number} — {u.area} sqm
              </a>
              {u.status ? ` (${u.status})` : null}
            </li>
          ))}
        </ul>
        {units.length === 0 ? (
          <p className="text-corporate-500 italic">No public units are listed at build time — open the live site for current inventory.</p>
        ) : null}
      </section>
      <BuildingListingSeoSections buildingKey={buildingKey} />
    </div>
  </div>
);