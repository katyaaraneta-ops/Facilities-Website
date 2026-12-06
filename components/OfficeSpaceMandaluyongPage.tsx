import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { MANDALUYONG_OFFICE_FAQS } from '../content/mandaluyong-office-content';

const linkClass =
  'text-corporate-900 font-medium underline decoration-corporate-300 underline-offset-4 hover:decoration-corporate-900';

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
    sizes: 'Published inventory spans approximately 37 sqm to 858 sqm — small to mid-size formats and larger plates per listings.',
    href: '/units/facilities-centre',
  },
  {
    building: 'Summit One Tower',
    address: '530 Shaw Boulevard, Mandaluyong',
    sizes: 'Larger commercial floor plates; building pages reference sizes from about 766 sqm upward on current listings.',
    href: '/units/summit-one',
  },
];

const inclusionBullets = [
  'PEZA-accredited buildings where eligibility applies (per site copy)',
  'Facilities Centre listings note restroom inclusion and 24/7 security',
  'Building-grade infrastructure including parking and security context described on the homepage',
  'Monthly rent, association dues, and handover condition (e.g. Bare) shown per unit — enquire for formal quotations',
];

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
          <p className="text-lg text-corporate-600 leading-relaxed">
            Mandaluyong is a central business location in Metro Manila, with Shaw Boulevard linking Ortigas, EDSA, and
            wider Metro Manila routes. Facilities Inc leases office units in Summit One Tower and Facilities Centre on
            Shaw Boulevard — use this page to compare buildings, sizes, and access before you shortlist a viewing.
          </p>
        </div>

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
                46-storey commercial icon on Shaw Boulevard — larger floor plates for teams that want a flagship Shaw
                address with building-grade power and connectivity (per homepage copy).
              </p>
              <a href="/units/summit-one" className={`${linkClass} text-sm uppercase tracking-wide inline-block`}>
                View Summit One units →
              </a>
            </article>
            <article className="rounded-xl border border-corporate-200 bg-corporate-50/40 p-6 shadow-sm flex flex-col">
              <h3 className="text-xl font-serif text-corporate-900 mb-2">Facilities Centre</h3>
              <p className="text-corporate-600 text-base leading-relaxed flex-1 mb-4">
                PEZA-accredited hub at 548 Shaw Blvd with flexible sizes — practical for SMEs and teams that want Shaw
                frontage, parking, and security (per site copy).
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
                  <th className="p-3 border-b border-corporate-200">Published size range</th>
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
            Office rental rates in Mandaluyong vary by building grade, floor area, and lease terms. As a general guide,
            office space in this corridor may fall in a mid-range Metro Manila band; our{' '}
            <a href="/office-rental-mandaluyong" className={linkClass}>
              office rental in Mandaluyong
            </a>{' '}
            page covers published starting rates and pricing FAQs. For exact availability and quotations, explore building
            listings or enquire directly.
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