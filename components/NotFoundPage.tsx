import React from 'react';

const linkClass =
  'text-corporate-900 font-medium underline decoration-corporate-300 underline-offset-4 hover:decoration-corporate-900';

export const NotFoundPage: React.FC = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center">
    <p className="text-sm font-bold uppercase tracking-widest text-corporate-500 mb-4">404</p>
    <h1 className="text-3xl md:text-4xl font-serif text-corporate-900 mb-4">Page not found</h1>
    <p className="text-lg text-corporate-600 max-w-md mb-10 leading-relaxed">
      This address is not on our site. Explore office space in Mandaluyong or return to the homepage.
    </p>
    <nav className="flex flex-col sm:flex-row gap-4 text-sm uppercase tracking-wide font-semibold">
      <a href="/" className={linkClass}>
        Homepage
      </a>
      <a href="/office-space-mandaluyong" className={linkClass}>
        Office space in Mandaluyong
      </a>
      <a href="/units/facilities-centre" className={linkClass}>
        Facilities Centre
      </a>
      <a href="/units/summit-one" className={linkClass}>
        Summit One Tower
      </a>
    </nav>
  </div>
);