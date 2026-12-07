import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { MANDALUYONG_OFFICE_FAQS } from '../content/mandaluyong-office-content';
import {
  FACILITIES_CENTRE_INVENTORY_SUMMARY,
  FACILITIES_CENTRE_SIZE_RANGE,
  MANDALUYONG_ALL_PUBLISHED_SIZE_RANGE,
  MANDALUYONG_AVAILABLE_SIZE_RANGE,
  MANDALUYONG_INVENTORY_DATE_LABEL,
  MANDALUYONG_INVENTORY_UNITS,
  SUMMIT_ONE_INVENTORY_SUMMARY,
  SUMMIT_ONE_SIZE_RANGE,
} from '../content/inventory-facts.generated';
import { RENT_RATE_GUIDANCE } from '../content/rent-rates';

const linkClass =
  'text-corporate-900 font-medium underline decoration-corporate-300 underline-offset-4 hover:decoration-corporate-900';

/**
 * Open questions (Katya / SEO brief 2026-12-06 §13) — not on this page until confirmed:
 * all-in monthly cost tables, association dues, parking fees, move-in terms
 * (advance, deposit, post-dated checks), VAT treatment, Summit One unit 105 at ₱1,500/sqm.
 */

const whyMandaluyongBullets = [
  'Central location between Ortigas and Makati',
  'Accessible via Shaw Boulevard and EDSA',
  'Summit One Tower near MRT Shaw Station (per published building information)',
  'Suitable for SMEs, corporate offices, and support teams',
];

const unitTypeRows = [
  {
    building: 'Facilities Centre',
    address: '548 Shaw Boulevard, Mandaluyong',
    sizes: FACILITIES_CENTRE_INVENTORY_SUMMARY.summaryLine,
    href: '/units/facilities-centre',
  },
  {
    building: 'Summit One Tower',
    address: '530 Shaw Boulevard, Mandaluyong',
    sizes: SUMMIT_ONE_INVENTORY_SUMMARY.summaryLine,
    href: '/units/summit-one',
  },
];

const inclusionBullets = [
  'PEZA-accredited buildings where eligibility applies (per site copy)',
  'Facilities Centre listings note restroom inclusion and 24/7 security',
  'Building-grade infrastructure including parking and security context described on the homepage',
  'Monthly rent, association dues, and handover condition (e.g. Bare) shown per unit — enquire for formal quotations',
];

function statusBadgeClass(status: string): string {
  if (status.toLowerCase() === 'available') {
    return 'inline-block rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide';
  }
  if (status.toLowerCase() === 'rented') {
    return 'inline-block rounded-full bg-corporate-100 text-corporate-600 border border-corporate-200 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide';
  }
  return 'inline-block rounded-full bg-corporate-50 text-corporate-700 border border-corporate-200 px-2 py-0.5 text-xs font-semibold';
}

export const OfficeSpaceMandaluyongPage: React.FC<{ onBackHome: () => void }> = ({ onBackHome }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-20 pb-24">
      <div className="max-w-3xl mx-auto px-6 pt-12 space-y-16">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="flex items-center text-corporate-500 hover:text-corporate-900 transition-colors mb-8 text-sm font-medium tracking-wide uppercase group"
          >
            <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to homepage
          </button>

          <h1 className="text-4xl md:text-5xl font-serif text-corporate-900 leading-tight mb-6">
            Office Space for Rent in Mandaluyong
          </h1>
          <p className="text-lg text-corporate-600 leading-relaxed mb-6">
            Mandaluyong is a central business location in Metro Manila, with Shaw Boulevard linking Ortigas, EDSA, and
            wider Metro Manila routes. Facilities Inc leases office units in Summit One Tower and Facilities Centre on
            Shaw Boulevard — use this page to compare buildings, sizes, and access before you shortlist a viewing.
          </p>

          <div
            className="rounded-xl border border-corporate-200 bg-corporate-50/60 p-6 space-y-3"
            role="region"
            aria-labelledby="quick-answer-rent-heading"
          >
            <h2 id="quick-answer-rent-heading" className="text-lg font-serif text-corporate-900">
              How much is office space for rent in Mandaluyong?
            </h2>
            <p className="text-base text-corporate-600 leading-relaxed">
              Facilities Inc leases offices in Summit One Tower (530 Shaw Blvd) and The Facilities Centre (548 Shaw
              Blvd) on Shaw Boulevard, Mandaluyong. Asking rent is around ₱600 per sqm a month, negotiable, typically
              ₱500–₱1,200 depending on the unit and lease terms. At ₱600, a 100 sqm office is about ₱60,000 a month in
              base rent, before association dues and parking. Published units on this site span{' '}
              {MANDALUYONG_ALL_PUBLISHED_SIZE_RANGE.rangeLabel}; units marked Available now run from{' '}
              {MANDALUYONG_AVAILABLE_SIZE_RANGE.rangeLabel}. See the units table below for each unit&apos;s size and
              status (rented units stay listed as Rented).
            </p>
          </div>
        </div>

        <section className="space-y-6" aria-labelledby="units-and-sizes-heading">
          <h2
            id="units-and-sizes-heading"
            className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4"
          >
            Units and sizes (updated {MANDALUYONG_INVENTORY_DATE_LABEL})
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            Every published unit below is listed with its net size and current status. Rented units remain visible so you
            can see the full size range at each building; open a unit page for photos and asking rent where published.
          </p>
          <ul className="text-base text-corporate-600 space-y-2">
            <li>
              <strong className="text-corporate-900">Summit One Tower</strong> — {SUMMIT_ONE_INVENTORY_SUMMARY.summaryLine}
              .{' '}
              <a href="/units/summit-one" className={linkClass}>
                Building page
              </a>
            </li>
            <li>
              <strong className="text-corporate-900">Facilities Centre</strong> —{' '}
              {FACILITIES_CENTRE_INVENTORY_SUMMARY.summaryLine}.{' '}
              <a href="/units/facilities-centre" className={linkClass}>
                Building page
              </a>
            </li>
          </ul>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-corporate-600 border border-corporate-200">
              <thead>
                <tr className="bg-corporate-50 text-corporate-900 text-xs uppercase tracking-wide">
                  <th className="p-3 border-b border-corporate-200">Building</th>
                  <th className="p-3 border-b border-corporate-200">Unit</th>
                  <th className="p-3 border-b border-corporate-200">Floor</th>
                  <th className="p-3 border-b border-corporate-200">Net size</th>
                  <th className="p-3 border-b border-corporate-200">Status</th>
                  <th className="p-3 border-b border-corporate-200">Unit page</th>
                </tr>
              </thead>
              <tbody>
                {MANDALUYONG_INVENTORY_UNITS.map((row) => (
                  <tr key={`${row.buildingKey}-${row.unitNumber}`} className="border-b border-corporate-100">
                    <td className="p-3 font-medium text-corporate-900">{row.buildingName}</td>
                    <td className="p-3">{row.unitNumber}</td>
                    <td className="p-3">{row.floorLabel && row.floorLabel !== 'Uncategorized' ? row.floorLabel : '—'}</td>
                    <td className="p-3 whitespace-nowrap">{row.netAreaDisplay}</td>
                    <td className="p-3">
                      <span className={statusBadgeClass(row.status)}>{row.status}</span>
                    </td>
                    <td className="p-3">
                      <a href={row.unitPagePath} className={linkClass}>
                        View unit
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-corporate-500">
            Inventory figures are refreshed when the site is built from Facilities Inc&apos;s live unit listings (
            {SUMMIT_ONE_SIZE_RANGE.unitCount} Summit One + {FACILITIES_CENTRE_SIZE_RANGE.unitCount} Facilities Centre
            units with contract length on file). Availability changes when leasing updates a unit in the admin dashboard.
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="how-to-view-heading">
          <h2
            id="how-to-view-heading"
            className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4"
          >
            How to view a unit
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            Pick an Available unit in the table above or browse{' '}
            <a href="/units/summit-one" className={linkClass}>
              Summit One
            </a>{' '}
            and{' '}
            <a href="/units/facilities-centre" className={linkClass}>
              Facilities Centre
            </a>{' '}
            listings for photos and specs. To schedule an ocular inspection or get a quotation, contact our leasing team
            through the site — use the buttons below or the{' '}
            <a href="/#contact" className={linkClass}>
              contact section
            </a>{' '}
            on the homepage (phone, email, or WhatsApp).
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="location-access-heading">
          <h2
            id="location-access-heading"
            className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4"
          >
            Location and access
          </h2>
          <ul className="space-y-4 text-lg text-corporate-600 leading-relaxed">
            <li>
              <strong className="text-corporate-900">Summit One Tower</strong> — 530 Shaw Boulevard, Mandaluyong City.
              Published materials reference proximity to MRT Shaw Station and views toward Ortigas / Wack Wack.
            </li>
            <li>
              <strong className="text-corporate-900">Facilities Centre</strong> — 548 Shaw Boulevard, Mandaluyong City.
              Published copy highlights Shaw Boulevard frontage and PEZA accreditation.
            </li>
            <li>
              For corridor-specific context, see{' '}
              <a href="/office-space-shaw-boulevard" className={linkClass}>
                office space along Shaw Boulevard
              </a>{' '}
              and{' '}
              <a href="/office-space-near-ortigas" className={linkClass}>
                office space near Ortigas
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="space-y-6" aria-labelledby="available-buildings-heading">
          <h2 id="available-buildings-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Available office space in Mandaluyong
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <article className="rounded-xl border border-corporate-200 bg-corporate-50/40 p-6 shadow-sm flex flex-col">
              <h3 className="text-xl font-serif text-corporate-900 mb-2">Summit One Tower</h3>
              <p className="text-corporate-600 text-base leading-relaxed flex-1 mb-4">
                46-storey commercial icon on Shaw Boulevard — high-rise offices with building-grade power and connectivity
                (per homepage copy). {SUMMIT_ONE_INVENTORY_SUMMARY.summaryLine}.
              </p>
              <a href="/units/summit-one" className={`${linkClass} text-sm uppercase tracking-wide inline-block`}>
                View Summit One units →
              </a>
            </article>
            <article className="rounded-xl border border-corporate-200 bg-corporate-50/40 p-6 shadow-sm flex flex-col">
              <h3 className="text-xl font-serif text-corporate-900 mb-2">Facilities Centre</h3>
              <p className="text-corporate-600 text-base leading-relaxed flex-1 mb-4">
                PEZA-accredited hub at 548 Shaw Blvd with flexible sizes — practical for SMEs and teams that want Shaw
                frontage, parking, and security (per site copy). {FACILITIES_CENTRE_INVENTORY_SUMMARY.summaryLine}.
              </p>
              <a href="/units/facilities-centre" className={`${linkClass} text-sm uppercase tracking-wide inline-block`}>
                View Facilities Centre units →
              </a>
            </article>
          </div>
        </section>

        <section className="space-y-4" aria-labelledby="unit-types-heading">
          <h2
            id="unit-types-heading"
            className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4"
          >
            Unit types and sizes
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-base text-corporate-600 border border-corporate-200">
              <thead>
                <tr className="bg-corporate-50 text-corporate-900 text-sm uppercase tracking-wide">
                  <th className="p-3 border-b border-corporate-200">Building</th>
                  <th className="p-3 border-b border-corporate-200">Address</th>
                  <th className="p-3 border-b border-corporate-200">Published inventory</th>
                </tr>
              </thead>
              <tbody>
                {unitTypeRows.map((row) => (
                  <tr key={row.building} className="border-b border-corporate-100">
                    <td className="p-3 font-medium text-corporate-900">
                      <a href={row.href} className={linkClass}>
                        {row.building}
                      </a>
                    </td>
                    <td className="p-3">{row.address}</td>
                    <td className="p-3">{row.sizes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-corporate-500">
            Availability changes — open a building page for live unit cards, photos, and asking rates where published.
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="whats-included-heading">
          <h2
            id="whats-included-heading"
            className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4"
          >
            What is typically included
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-lg text-corporate-600 leading-relaxed">
            {inclusionBullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-6" aria-labelledby="nearby-locations-heading">
          <h2
            id="nearby-locations-heading"
            className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4"
          >
            Related Mandaluyong guides
          </h2>
          <ul className="space-y-3 text-lg text-corporate-600 leading-relaxed">
            <li>
              <a href="/office-space-shaw-boulevard" className={linkClass}>
                Office space along Shaw Boulevard
              </a>
            </li>
            <li>
              <a href="/office-space-near-ortigas" className={linkClass}>
                Office space near Ortigas (Mandaluyong addresses)
              </a>
            </li>
            <li>
              <a href="/office-rental-mandaluyong" className={linkClass}>
                Office rental in Mandaluyong — pricing &amp; FAQs
              </a>
            </li>
          </ul>
        </section>

        <section className="space-y-4" aria-labelledby="why-mandaluyong-heading">
          <h2 id="why-mandaluyong-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Why choose Mandaluyong
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-lg text-corporate-600 leading-relaxed">
            {whyMandaluyongBullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-4" aria-labelledby="rent-context-heading">
          <h2 id="rent-context-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Office rent context
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            {RENT_RATE_GUIDANCE} Our{' '}
            <a href="/office-rental-mandaluyong" className={linkClass}>
              office rental in Mandaluyong
            </a>{' '}
            page expands on pricing FAQs. For exact availability and quotations, explore building listings or enquire
            directly.
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Frequently asked questions
          </h2>
          <div className="border-t border-corporate-200">
            {MANDALUYONG_OFFICE_FAQS.map((item) => (
              <details key={item.q} className="border-b border-corporate-200">
                <summary className="cursor-pointer py-4 text-base font-semibold text-corporate-900 pr-4">
                  {item.q}
                </summary>
                <p className="pb-5 text-base text-corporate-600 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          className="rounded-xl border border-corporate-900 bg-corporate-900 text-white p-8 space-y-4"
          aria-labelledby="cta-heading"
        >
          <h2 id="cta-heading" className="text-2xl font-serif">
            Ready to view office space in Mandaluyong?
          </h2>
          <p className="text-corporate-100 leading-relaxed">
            Browse current units in Summit One Tower and Facilities Centre, or contact our leasing team for viewing
            options.
          </p>
          <MotionlessCta />
        </section>

        <section className="space-y-4" aria-labelledby="next-step-heading">
          <h2 id="next-step-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Next steps
          </h2>
          <ul className="space-y-3 text-lg text-corporate-600 leading-relaxed">
            <li>
              <a href="/#projects" className={linkClass}>
                Browse current units on the homepage
              </a>
            </li>
            <li>
              <a href="/#contact" className={linkClass}>
                Contact Facilities Inc
              </a>
            </li>
          </ul>
        </section>

        <p className="text-base text-corporate-600">
          Return to the{' '}
          <a href="/" className={linkClass}>
            Facilities Inc homepage
          </a>{' '}
          for an overview of our buildings and contact options.
        </p>
      </div>
    </div>
  );
};

/** CTA links usable without client handlers (crawler-friendly). */
const MotionlessCta: React.FC = () => (
  <div className="flex flex-col sm:flex-row gap-4">
    <a
      href="/units/summit-one"
      className="inline-block text-center px-8 py-4 bg-white text-corporate-900 text-xs font-bold uppercase tracking-widest"
    >
      Summit One listings
    </a>
    <a
      href="/units/facilities-centre"
      className="inline-block text-center px-8 py-4 border-2 border-white text-white text-xs font-bold uppercase tracking-widest"
    >
      Facilities Centre listings
    </a>
    <a
      href="/#contact"
      className="inline-block text-center px-8 py-4 border-2 border-corporate-300 text-white text-xs font-bold uppercase tracking-widest"
    >
      Contact leasing
    </a>
  </div>
);