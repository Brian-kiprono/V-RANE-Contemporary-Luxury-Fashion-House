import { Link } from 'react-router-dom';
import { BRAND_INFO } from '../../data/brand';
import { FOOTER_COLUMNS } from '../../data/navigation';
import { useMaison } from '../../stores/MaisonContext';
import type { SupportedCurrency } from '../../utils/format';
import { NewsletterForm } from '../forms/NewsletterForm';

export function Footer() {
  const { currency, setCurrency } = useMaison();

  return (
    <footer className="border-t border-[rgba(17,17,16,0.08)] bg-[#F4F2EE] text-[#111110]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <Link
                to="/"
                className="font-editorial text-3xl font-medium tracking-[0.22em] text-[#111110]"
              >
                VÉRANE
              </Link>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4A4843]">
                {BRAND_INFO.tagline}. Constructed across Paris, Milan, and Kyoto in numbered monochrome editions.
              </p>
            </div>

            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.16em] text-[#716D66]">
                Private Maison Dispatches
              </p>
              <NewsletterForm compact />
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="text-xs uppercase tracking-[0.18em] text-[#716D66]">
                  {column.title}
                </h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="editorial-link text-sm text-[#111110] transition-colors hover:text-[#5C4738]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-[rgba(17,17,16,0.1)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#716D66]">
            <span>© 2026 VÉRANE Maison. All rights reserved.</span>
            <span>{BRAND_INFO.headquarters}</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs">
              <label htmlFor="footer-currency" className="uppercase tracking-[0.14em] text-[#716D66]">
                Currency
              </label>
              <select
                id="footer-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
                className="border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-2.5 py-1.5 text-xs text-[#111110] focus:border-[#111110] focus:outline-none"
              >
                <option value="EUR">EUR (€)</option>
                <option value="USD">USD ($)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
