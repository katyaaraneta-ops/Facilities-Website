import React from 'react';
import type { SEOMetadata } from '../seo-metadata';

const linkClass =
  'text-corporate-900 font-medium underline decoration-corporate-300 underline-offset-4';

export const UnitPrerender: React.FC<{
  seo: SEOMetadata;
  buildingKey: string;
  unit: {
    unit_number: string;
    area: string | number;
    building_name: string;
    condition?: string;
    status?: string;
    price?: number | string;
  };
}> = ({ seo, buildingKey, unit }) => (
  <div className="min-h-screen bg-white pt-20 pb-24">
    <div className="max-w-3xl mx-auto px-6 pt-12 space-y-8">
      <nav className="text-sm uppercase tracking-wide text-corporate-500">
        <a href="/" className={linkClass}>
          Homepage
        </a>
        {' · '}
        <a href={`/units/${buildingKey}`} className={linkClass}>
          {unit.building_name}
        </a>
      </nav>
      <h1 className="text-3xl font-serif text-corporate-900">{seo.h1}</h1>
      <dl className="grid gap-3 text-corporate-600">
        <div>
          <dt className="font-semibold text-corporate-900">Building</dt>
          <dd>{unit.building_name}</dd>
        </div>
        <div>
          <dt className="font-semibold text-corporate-900">Floor area</dt>
          <dd>{unit.area} sqm</dd>
        </div>
        {unit.condition ? (
          <div>
            <dt className="font-semibold text-corporate-900">Handover</dt>
            <dd>{unit.condition}</dd>
          </div>
        ) : null}
        {unit.status ? (
          <div>
            <dt className="font-semibold text-corporate-900">Status</dt>
            <dd>{unit.status}</dd>
          </div>
        ) : null}
        {unit.price != null && unit.price !== '' ? (
          <div>
            <dt className="font-semibold text-corporate-900">Monthly rent (published)</dt>
            <dd>₱{Number(unit.price).toLocaleString()}</dd>
          </div>
        ) : null}
      </dl>
      <p>
        <a href={`/units/${buildingKey}`} className={linkClass}>
          Back to all {unit.building_name} units
        </a>
        {' · '}
        <a href="/#contact" className={linkClass}>
          Enquire
        </a>
      </p>
    </div>
  </div>
);