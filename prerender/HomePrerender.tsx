import React from 'react';
import { getSEOMetadata } from '../seo-metadata';

const linkClass =
  'text-corporate-900 font-medium underline decoration-corporate-300 underline-offset-4';

export const HomePrerender: React.FC = () => {
  const { h1 } = getSEOMetadata('home');
  const home = getSEOMetadata('home');
  const schema = home.schema as {
    telephone?: string;
    email?: string;
    address?: { streetAddress?: string };
  };

  return (
    <div className="min-h-screen bg-corporate-50">
      <header className="border-b border-corporate-200 px-6 py-6 max-w-5xl mx-auto">
        <p className="text-sm uppercase tracking-widest text-corporate-500 mb-2">Facilities Inc</p>
        <h1 className="font-serif text-4xl text-corporate-900">{h1}</h1>
        <p className="mt-4 text-lg text-corporate-600 leading-relaxed">
          Premium office space for lease along Shaw Boulevard, Mandaluyong — Summit One Tower and Facilities Centre.
        </p>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-10 text-lg text-corporate-600 leading-relaxed">
        <section aria-labelledby="buildings-prerender">
          <h2 id="buildings-prerender" className="text-2xl font-serif text-corporate-900 mb-4">
            Office buildings
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <a href="/units/summit-one" className={linkClass}>
                Summit One Tower — 530 Shaw Boulevard
              </a>
            </li>
            <li>
              <a href="/units/facilities-centre" className={linkClass}>
                Facilities Centre — 548 Shaw Boulevard
              </a>
            </li>
          </ul>
        </section>
        <section aria-labelledby="guides-prerender">
          <h2 id="guides-prerender" className="text-2xl font-serif text-corporate-900 mb-4">
            Location guides
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <a href="/office-space-mandaluyong" className={linkClass}>
                Office space for rent in Mandaluyong
              </a>
            </li>
            <li>
              <a href="/office-rental-mandaluyong" className={linkClass}>
                Office rental in Mandaluyong — pricing &amp; FAQs
              </a>
            </li>
            <li>
              <a href="/office-space-shaw-boulevard" className={linkClass}>
                Office space along Shaw Boulevard
              </a>
            </li>
            <li>
              <a href="/office-space-near-ortigas" className={linkClass}>
                Office space near Ortigas
              </a>
            </li>
            <li>
              <a href="/blog" className={linkClass}>
                Blog
              </a>
            </li>
          </ul>
        </section>
        <section aria-labelledby="contact-prerender">
          <h2 id="contact-prerender" className="text-2xl font-serif text-corporate-900 mb-4">
            Contact
          </h2>
          <p>
            Leasing inquiries:{' '}
            {schema.telephone ? (
              <a href={`tel:${schema.telephone.replace(/\s/g, '')}`} className={linkClass}>
                {schema.telephone}
              </a>
            ) : (
              'see homepage contact form'
            )}
            {schema.email ? (
              <>
                {' '}
                ·{' '}
                <a href={`mailto:${schema.email}`} className={linkClass}>
                  {schema.email}
                </a>
              </>
            ) : null}
          </p>
          {schema.address?.streetAddress ? (
            <p className="mt-2 text-base">Published address context: {schema.address.streetAddress}, Mandaluyong City.</p>
          ) : null}
          <p className="mt-4">
            <a href="/#contact" className={linkClass}>
              Open the contact section on the homepage
            </a>
          </p>
        </section>
      </main>
    </div>
  );
};