import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SHAW_BOULEVARD_BUILDINGS_FAQS } from '../content/shaw-boulevard-buildings-faqs';
import { RENT_RATE_GUIDANCE } from '../content/rent-rates';

const linkClass =
  'text-corporate-900 font-medium underline decoration-corporate-300 underline-offset-4 hover:decoration-corporate-900';

const extLinkClass = `${linkClass} break-words`;

const faqs = SHAW_BOULEVARD_BUILDINGS_FAQS;

type UnitRow = { href: string; label: string; size: string; status: 'Available' | 'Rented' };

const SUMMIT_UNITS: UnitRow[] = [
  { href: '/units/summit-one/604c', label: '604C', size: '30.05', status: 'Rented' },
  { href: '/units/summit-one/23h', label: '23H', size: '42.3', status: 'Available' },
  { href: '/units/summit-one/23d', label: '23D', size: '42.3', status: 'Available' },
  { href: '/units/summit-one/105', label: '105', size: '45.1', status: 'Available' },
  { href: '/units/summit-one/24b', label: '24B', size: '51.8', status: 'Rented' },
  { href: '/units/summit-one/23g', label: '23G', size: '56.41', status: 'Available' },
  { href: '/units/summit-one/23e', label: '23E', size: '56.41', status: 'Rented' },
  { href: '/units/summit-one/24i', label: '24I', size: '69.3', status: 'Rented' },
  { href: '/units/summit-one/3604', label: '3604', size: '138.28', status: 'Available' },
  { href: '/units/summit-one/3601', label: '3601', size: '138.28', status: 'Available' },
  { href: '/units/summit-one/3602', label: '3602', size: '151.56', status: 'Available' },
  { href: '/units/summit-one/1001', label: '1001', size: '175.93', status: 'Available' },
  { href: '/units/summit-one/703', label: '703', size: '176.76', status: 'Available' },
  { href: '/units/summit-one/701', label: '701', size: '223.21', status: 'Rented' },
  { href: '/units/summit-one/702', label: '702', size: '235.98', status: 'Available' },
];

const FACILITIES_UNITS: UnitRow[] = [
  { href: '/units/facilities-centre/fcb-d-mezz', label: 'FCB-D Mezz', size: '47.95', status: 'Rented' },
  { href: '/units/facilities-centre/fcb-r', label: 'FCB-R', size: '130.95', status: 'Rented' },
  { href: '/units/facilities-centre/fcb-a1', label: 'FCB-A1', size: '312', status: 'Available' },
];

const sources: { href: string; label: string }[] = [
  { href: 'https://www.vistaland.com.ph/contact-us/', label: 'Vista Land, Contact Us' },
  { href: 'https://documents.starmalls.com.ph/corporate-center.php', label: 'Starmalls, Corporate Center' },
  { href: 'https://savillsph.com/building/worldwide-corporate-center/', label: 'Savills, Worldwide Corporate Center (updated 1 December 2026)' },
  {
    href: 'https://www.colliers.com/en-ph/properties/worldwide-corporate-center-office-spaces-for-lease-in-shaw-boulevard-mandaluyong/phl-shaw-boulevard-corner-edsa-shaw-boulevard-mandaluyong-city-metro-manila-philippines/phl22001399',
    label: 'Colliers, Worldwide Corporate Center',
  },
  { href: 'https://shangproperties.com/news-updates/10661/', label: 'Shang Properties, The City Inside the Office (7 October 2026; Inquirer, 26 September 2026)' },
  { href: 'https://savillsph.com/building/one-shang-central-2/', label: 'Savills, One Shang Central (updated 6 November 2026)' },
  { href: 'https://sunplazaph.com/', label: 'Sun Plaza Development Corp.' },
  { href: 'https://www.lionunion.com/property/cityland-shaw-tower/', label: 'Lionunion, Cityland Shaw Tower (updated 11 July 2023)' },
  { href: 'https://www.hoppler.com.ph/mandaluyong-ortigas-center-cityland-shaw-tower-cr0824273', label: 'Hoppler, Cityland Shaw Tower office listing (updated 13 June 2025)' },
  { href: 'https://www.lobiengroup.com/properties/aster-business-center', label: 'Lobien Realty, The Aster Business Center' },
  { href: 'https://www.officepro.ph/buildings/aster-business-center', label: 'OfficePro, Aster Business Center' },
  { href: 'https://savillsph.com/building/cbc-corporate-center-2/', label: 'Savills, CBC Corporate Center (updated 23 November 2026)' },
  { href: 'https://amberland.com.ph/projects/one-corporate-center/', label: 'Amberland, One Corporate Center' },
];

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={extLinkClass} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function UnitTable({ rows }: { rows: UnitRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-base text-corporate-600 border-collapse">
        <thead>
          <tr className="border-b border-corporate-200">
            <th className="py-2 pr-4 font-semibold text-corporate-900">Unit</th>
            <th className="py-2 pr-4 font-semibold text-corporate-900 text-right">Size (sqm)</th>
            <th className="py-2 font-semibold text-corporate-900">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.href} className="border-b border-corporate-100">
              <td className="py-2 pr-4">
                <a href={row.href} className={linkClass}>
                  {row.label}
                </a>
              </td>
              <td className="py-2 pr-4 text-right tabular-nums">{row.size}</td>
              <td className="py-2">{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const ShawBoulevardOfficeBuildingsPage: React.FC<{ onBackHome: () => void }> = ({ onBackHome }) => {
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
            Shaw Boulevard office buildings: a tenant's guide
          </h1>
          <p className="text-lg text-corporate-600 leading-relaxed">
            Shaw Boulevard in Mandaluyong has a mix of large office complexes, mixed-use towers and smaller commercial
            buildings. The names tenants most often compare include <strong>Worldwide Corporate Center</strong> at Shaw
            Boulevard corner EDSA, <strong>Cityland Shaw Tower</strong> at St. Francis Street corner Shaw Boulevard,{' '}
            <strong>One Shang Central</strong> at Shang Central (EDSA corner Shaw Boulevard), which Shang Properties has
            targeted for completion in the first quarter of 2027, and <strong>Sun Plaza</strong> at Shaw Boulevard corner
            Princeton Street. <strong>Summit One Tower</strong> (530 Shaw Boulevard) and <strong>The Facilities Centre</strong>{' '}
            (548 Shaw Boulevard) sit on the mid-Shaw stretch near Princeton Street.
          </p>
          <p className="text-lg text-corporate-600 leading-relaxed mt-6">
            As of <strong>7 December 2026</strong>, Summit One has <strong>15 published units from 30.05 to 235.98 sqm</strong>,{' '}
            <strong>10 of them available</strong>, and Facilities Centre has{' '}
            <strong>3 published units from 47.95 to 312 sqm</strong>, with <strong>one available: the 312 sqm unit FCB-A1</strong>.
            Rent at both Facilities Inc buildings is <strong>₱600–₱1,200 per sqm per month, negotiable</strong>. Figures for
            other buildings below are taken from public pages opened on 7 December 2026 and are attributed; they are not our
            measurements.
          </p>
        </div>

        <section className="space-y-6" aria-labelledby="glance-heading">
          <h2 id="glance-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            The buildings at a glance
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            This table summarises what public pages support. Where sources disagree, both figures are shown. We have not
            included asking rents or vacancy for buildings we do not lease.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-corporate-600 border-collapse min-w-[40rem]">
              <thead>
                <tr className="border-b border-corporate-200">
                  <th className="py-2 pr-3 font-semibold text-corporate-900 align-bottom">Building</th>
                  <th className="py-2 pr-3 font-semibold text-corporate-900 align-bottom">Address (as published)</th>
                  <th className="py-2 pr-3 font-semibold text-corporate-900 align-bottom">Type / grade (as sourced)</th>
                  <th className="py-2 font-semibold text-corporate-900 align-bottom">What is publicly known</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-corporate-100 align-top">
                  <td className="py-3 pr-3 font-medium text-corporate-900">Worldwide Corporate Center</td>
                  <td className="py-3 pr-3">Shaw Boulevard corner EDSA, Mandaluyong City</td>
                  <td className="py-3 pr-3">Office / commercial. Savills lists it as Grade B.</td>
                  <td className="py-3">
                    Starmalls: five-storey PEZA-registered IT building (Proclamation No. 1258, 23 March 2007), 110,000 sqm
                    gross floor area. Savills listing updated 1 Dec 2026: four storeys plus one basement, completed 2006,
                    70,288.06 sqm gross leasable area.
                  </td>
                </tr>
                <tr className="border-b border-corporate-100 align-top">
                  <td className="py-3 pr-3 font-medium text-corporate-900">Cityland Shaw Tower</td>
                  <td className="py-3 pr-3">St. Francis Street corner Shaw Boulevard, Mandaluyong</td>
                  <td className="py-3 pr-3">Mixed-use condominium with office and retail space (listing)</td>
                  <td className="py-3">
                    Lionunion (updated 11 July 2023): developed by Cityland, 32 residential levels, completed 2000. Office
                    space in the building has been advertised. No official Cityland project page was opened.
                  </td>
                </tr>
                <tr className="border-b border-corporate-100 align-top">
                  <td className="py-3 pr-3 font-medium text-corporate-900">One Shang Central</td>
                  <td className="py-3 pr-3">
                    Shang Central, EDSA corner Shaw Boulevard, Mandaluyong. Savills lists 253 Shaw Boulevard.
                  </td>
                  <td className="py-3 pr-3">New office tower (Shang Properties). Savills lists it as Premium. Under construction.</td>
                  <td className="py-3">
                    Official: 29 office floors, 33,510.38 sqm gross leasable area, 238 metres, LEED Gold Pre-Certified
                    (Core &amp; Shell), targeted for completion in the first quarter of 2027. Designed by Skidmore, Owings
                    &amp; Merrill.
                  </td>
                </tr>
                <tr className="border-b border-corporate-100 align-top">
                  <td className="py-3 pr-3 font-medium text-corporate-900">Sun Plaza</td>
                  <td className="py-3 pr-3">Shaw Boulevard corner Princeton Street, Mandaluyong</td>
                  <td className="py-3 pr-3">22-storey PEZA-registered office building with retail on the ground and mezzanine</td>
                  <td className="py-3">
                    Official: 1,257 sqm lot, 27,000 sqm gross floor area; offices on levels 2–22. The same developer also
                    publishes Shaw Plaza One &amp; Two (a 5-storey and a 6-storey building along Shaw Boulevard).
                  </td>
                </tr>
                <tr className="border-b border-corporate-100 align-top">
                  <td className="py-3 pr-3 font-medium text-corporate-900">Aster Business Center</td>
                  <td className="py-3 pr-3">Mandala Park, Shaw Boulevard, Pleasant Hills, Mandaluyong</td>
                  <td className="py-3 pr-3">Commercial / office and retail. Listings describe it as Grade B or Class B.</td>
                  <td className="py-3">
                    Lobien and OfficePro listings: six storeys, completion 2019, typical floor area 683 sqm, developed by
                    Litton and Co. Inc. (Lobien).
                  </td>
                </tr>
                <tr className="border-b border-corporate-100 align-top">
                  <td className="py-3 pr-3 font-medium text-corporate-900">CBC Corporate Center</td>
                  <td className="py-3 pr-3">Shaw Boulevard, Mandaluyong (street number not stated on the page opened)</td>
                  <td className="py-3 pr-3">Office. Savills lists it as Grade B.</td>
                  <td className="py-3">
                    Savills listing updated 23 Nov 2026: 6 storeys, year built 2016, 5,720 sqm gross leasable area.
                  </td>
                </tr>
                <tr className="border-b border-corporate-100 align-top">
                  <td className="py-3 pr-3 font-medium text-corporate-900">
                    <a href="/units/summit-one" className={linkClass}>
                      Summit One Tower
                    </a>
                  </td>
                  <td className="py-3 pr-3">530 Shaw Boulevard, Mandaluyong City</td>
                  <td className="py-3 pr-3">Facilities Inc office building; PEZA-accredited where eligibility applies</td>
                  <td className="py-3">
                    15 published units, 30.05–235.98 sqm; 10 available as of 7 Dec 2026. Near MRT Shaw Station, per our
                    published building information.
                  </td>
                </tr>
                <tr className="border-b border-corporate-100 align-top">
                  <td className="py-3 pr-3 font-medium text-corporate-900">
                    <a href="/units/facilities-centre" className={linkClass}>
                      The Facilities Centre
                    </a>
                  </td>
                  <td className="py-3 pr-3">548 Shaw Boulevard, Mandaluyong City</td>
                  <td className="py-3 pr-3">Facilities Inc office building; PEZA-accredited</td>
                  <td className="py-3">
                    3 published units, 47.95–312 sqm; 1 available as of 7 Dec 2026 (312 sqm, FCB-A1). Parking, security and
                    ground-floor retail as described on our homepage.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4" aria-labelledby="wcc-heading">
          <h2 id="wcc-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Worldwide Corporate Center
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            Worldwide Corporate Center is the large commercial complex at <strong>Shaw Boulevard corner EDSA</strong> in
            Mandaluyong. Vista Land lists its office at the UGF, Worldwide Corporate Center, Shaw Boulevard, 1552
            Mandaluyong City.
          </p>
          <p className="text-lg text-corporate-600 leading-relaxed">
            The Starmalls corporate-center page describes WCC as a PEZA-registered IT building pursuant to Presidential
            Proclamation No. 1258 dated 23 March 2007, a five-storey structure with retail on the lower and upper ground
            floors, 110,000 sqm of gross floor area, 24/7 operations, and walking distance from MRT Shaw Boulevard Station
            (that walking-distance claim is Starmalls’ wording, not a distance we have measured).
          </p>
          <p className="text-lg text-corporate-600 leading-relaxed">
            A Savills listing updated 1 December 2026 describes the same building as Grade B, four storeys plus one
            basement, completed in 2006, with 70,288.06 sqm of gross leasable area, and names Manuela Corporation as the
            developer. A Colliers listing describes a 4-floor building developed by Vista Land with a property gross area
            of 72,450 sqm. Those figures do not all match. We have left the differences in view rather than choosing one.
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="cityland-heading">
          <h2 id="cityland-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Cityland Shaw Tower
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            Cityland Shaw Tower stands at <strong>St. Francis Street corner Shaw Boulevard</strong>, on the Mandaluyong
            edge of Ortigas Center. A Lionunion page last updated 11 July 2023 describes it as a mixed-use high-rise
            condominium by Cityland, with residential units plus office and retail space, 32 residential levels, and a
            completion year of 2000. Office space in the building has been advertised; a Hoppler listing last updated 13
            June 2025, for example, offers an office unit at Cityland Shaw Tower, Ortigas Center, Mandaluyong.
          </p>
          <p className="text-lg text-corporate-600 leading-relaxed">
            We did not find an official Cityland project page to confirm floors or the completion year, so those details
            should be treated as listing information.
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="shang-heading">
          <h2 id="shang-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            One Shang Central
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            One Shang Central Manila is Shang Properties’ new office tower at{' '}
            <strong>Shang Central, EDSA corner Shaw Boulevard</strong>, Mandaluyong City. A Savills listing updated 6
            November 2026 gives the street address as <strong>253 Shaw Boulevard</strong> and describes the building as
            under construction.
          </p>
          <p className="text-lg text-corporate-600 leading-relaxed">
            According to Shang Properties (published 7 October 2026; the piece first appeared in the Inquirer on 26
            September 2026), the tower is designed by Skidmore, Owings &amp; Merrill, rises 238 metres, will have{' '}
            <strong>29 office floors</strong> and <strong>33,510.38 sqm</strong> of gross leasable area, typical floor
            plates of about 1,110 sqm in the low zone and 1,247 sqm in the high zone, a weather-protected walkway to
            Shangri-La Plaza, 100 percent generator backup, twelve lifts, a 2.8-metre ceiling height, and{' '}
            <strong>LEED Gold Pre-Certified</strong> status for Core and Shell. Shang Properties has targeted completion
            for the <strong>first quarter of 2027</strong>. It is not an occupied building today.
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="sun-plaza-heading">
          <h2 id="sun-plaza-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Sun Plaza
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            Sun Plaza (also called The Sun Plaza Centre on the developer’s site) is a{' '}
            <strong>22-storey, PEZA-registered</strong> building at <strong>Shaw Boulevard corner Princeton Street</strong>,
            Mandaluyong City. Sun Plaza Development Corporation says the building sits on a 1,257 sqm lot, has 27,000 sqm
            of gross floor area, uses the ground and mezzanine floors for commercial and retail, and places corporate
            offices on levels 2 to 22. The administration office is listed at the ground floor of Sun Plaza Building, 1507
            Wack Wack, Mandaluyong City 1555.
          </p>
          <p className="text-lg text-corporate-600 leading-relaxed">
            The same official site also lists <strong>Shaw Plaza One and Two</strong> as a 5-storey and a 6-storey pair of
            buildings along Shaw Boulevard, part of the Sun Plaza Campus, with a 1,300 sqm building footprint on a 2,746
            sqm lot and about 8,000 sqm of leasable space.
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="other-heading">
          <h2 id="other-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Other buildings on the corridor
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            <strong>Aster Business Center</strong> is listed at Mandala Park on Shaw Boulevard in Pleasant Hills,
            Mandaluyong — further west than the EDSA and Princeton stretch. Lobien Realty describes a six-storey commercial
            building developed by Litton and Co. Inc., Grade B, completed in 2019, with a 683 sqm floor area and 24/7
            operations. OfficePro likewise lists it as Class B, six floors, typical floor plate 683 sqm, year of completion
            2019, and not PEZA-accredited. These are broker listings, not an official developer page.
          </p>
          <p className="text-lg text-corporate-600 leading-relaxed">
            <strong>CBC Corporate Center</strong> is described by Savills (listing updated 23 November 2026) as a 6-storey
            Grade B office building on Shaw Boulevard, Mandaluyong, completed in 2016, with 5,720 sqm of gross leasable
            area. The page we opened does not give a street number.
          </p>
          <p className="text-lg text-corporate-600 leading-relaxed">
            This is not a complete directory of every structure on Shaw Boulevard. If you are comparing a building that is
            not listed here, ask us and we can help you place it against the two we lease.
          </p>
        </section>

        <section className="space-y-6" aria-labelledby="our-buildings-heading">
          <h2 id="our-buildings-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Where Facilities Centre and Summit One fit
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            <a href="/units/summit-one" className={linkClass}>
              Summit One Tower
            </a>{' '}
            at <strong>530 Shaw Boulevard</strong> and{' '}
            <a href="/units/facilities-centre" className={linkClass}>
              The Facilities Centre
            </a>{' '}
            at <strong>548 Shaw Boulevard</strong> are neighbouring Facilities Inc buildings on the mid-Shaw stretch, at
            or near Shaw and Princeton — the same junction Sun Plaza uses as its published address. They are a short
            corridor hop from the EDSA end (Worldwide Corporate Center and Shang Central) and from the St. Francis end
            (Cityland Shaw Tower). We have not measured walking times.
          </p>
          <p className="text-lg text-corporate-600 leading-relaxed">
            Both buildings offer PEZA-accredited office space where eligibility applies. Summit One is described on our
            building page as near MRT Shaw Station, per our published building information. Facilities Centre is described
            as having Shaw Boulevard frontage, with parking, security and ground-floor retail as set out on our homepage.
          </p>
          <p className="text-lg text-corporate-600 leading-relaxed">
            {RENT_RATE_GUIDANCE} Availability changes, so confirm before you decide.
          </p>

          <h3 className="text-xl font-serif text-corporate-900 pt-2">
            Summit One Tower — published inventory as of 7 December 2026
          </h3>
          <p className="text-lg text-corporate-600 leading-relaxed">
            15 units, 30.05–235.98 sqm. <strong>10 available.</strong>
          </p>
          <UnitTable rows={SUMMIT_UNITS} />

          <h3 className="text-xl font-serif text-corporate-900 pt-2">
            The Facilities Centre — published inventory as of 7 December 2026
          </h3>
          <p className="text-lg text-corporate-600 leading-relaxed">
            3 units, 47.95–312 sqm. <strong>1 available.</strong>
          </p>
          <UnitTable rows={FACILITIES_UNITS} />

          <p className="text-lg text-corporate-600 leading-relaxed">
            Browse all current listings on the{' '}
            <a href="/units/summit-one" className={linkClass}>
              Summit One
            </a>{' '}
            and{' '}
            <a href="/units/facilities-centre" className={linkClass}>
              Facilities Centre
            </a>{' '}
            pages, or start from our{' '}
            <a href="/office-space-shaw-boulevard" className={linkClass}>
              Shaw Boulevard office-space page
            </a>
            .
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="not-on-shaw-heading">
          <h2 id="not-on-shaw-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            A building that is not on Shaw Boulevard
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            <strong>One Corporate Centre</strong> (also spelled One Corporate Center) is not on Shaw Boulevard. Amberland’s
            project page places it at <strong>Julia Vargas Avenue corner Meralco Avenue, Ortigas Center, Pasig City</strong>,
            and describes a 54-storey office condominium completed in 2010. Searches for “one corporate central” sometimes
            reach our Mandaluyong pages, which is why we flag the distinction here.
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Frequently asked questions
          </h2>
          <div className="border-t border-corporate-200">
            {faqs.map((item) => (
              <details key={item.q} className="border-b border-corporate-200">
                <summary className="cursor-pointer py-4 text-base font-semibold text-corporate-900 pr-4">
                  {item.q}
                </summary>
                <p className="pb-5 text-base text-corporate-600 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="space-y-4" aria-labelledby="sources-heading">
          <h2 id="sources-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Sources
          </h2>
          <p className="text-lg text-corporate-600 leading-relaxed">
            Pages opened on 7 December 2026 (Asia/Manila), unless a later update date is given on the page itself:
          </p>
          <ul className="list-disc pl-5 space-y-3 text-base text-corporate-600 leading-relaxed">
            {sources.map((s) => (
              <li key={s.href}>
                <ExtLink href={s.href}>{s.label}</ExtLink>
              </li>
            ))}
            <li>Facilities Inc unit and location pages listed above, fetched 7 December 2026.</li>
          </ul>
        </section>

        <section className="space-y-4" aria-labelledby="next-step-heading">
          <h2 id="next-step-heading" className="text-2xl md:text-3xl font-serif text-corporate-900 border-b border-corporate-200 pb-4">
            Need help narrowing down options?
          </h2>
          <ul className="space-y-3 text-lg text-corporate-600 leading-relaxed">
            <li>
              <a href="/units/summit-one" className={linkClass}>
                View Summit One units
              </a>
            </li>
            <li>
              <a href="/units/facilities-centre" className={linkClass}>
                View Facilities Centre units
              </a>
            </li>
            <li>
              <a href="/office-space-shaw-boulevard" className={linkClass}>
                Office space along Shaw Boulevard
              </a>
            </li>
            <li>
              <a href="/office-space-mandaluyong" className={linkClass}>
                Office space in Mandaluyong
              </a>
            </li>
            <li>
              <a href="/office-rental-mandaluyong" className={linkClass}>
                Office rental in Mandaluyong: pricing and FAQs
              </a>
            </li>
            <li>
              <a href="/office-space-near-ortigas" className={linkClass}>
                Office space near Ortigas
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
