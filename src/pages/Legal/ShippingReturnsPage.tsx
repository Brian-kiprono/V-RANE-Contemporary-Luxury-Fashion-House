import { usePageMeta } from '../../hooks/usePageMeta';

export default function ShippingReturnsPage() {
  usePageMeta({
    title: 'Shipping & Returns — VÉRANE',
    description: 'Information on worldwide insured courier dispatch, garment packaging, and 14-day return eligibility.',
  });

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-14 lg:py-20">
      <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">Client Services</p>
      <h1 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#111110]">Shipping &amp; Returns</h1>

      <div className="mt-10 space-y-10 text-sm sm:text-base leading-relaxed text-[#4A4843]">
        <section className="space-y-3 border-t border-[rgba(17,17,16,0.12)] pt-8">
          <h2 className="font-editorial text-2xl text-[#111110]">Worldwide Courier Dispatch</h2>
          <p>
            Orders above €1,000 qualify for complimentary insured express courier delivery worldwide. Orders below €1,000 incur a flat €45 courier fee.
          </p>
          <p>
            Every tailored piece is shipped on a contoured cedar hanger inside an unbleached cotton garment cover; leather goods arrive in woven dust bags within archival boxes.
          </p>
        </section>

        <section className="space-y-3 border-t border-[rgba(17,17,16,0.12)] pt-8">
          <h2 className="font-editorial text-2xl text-[#111110]">Estimated Transit Windows</h2>
          <table className="mt-4 w-full border-collapse text-left text-sm tabular-nums">
            <thead>
              <tr className="border-b border-[rgba(17,17,16,0.15)] text-xs uppercase tracking-wider text-[#716D66]">
                <th className="py-2 pr-4 font-normal">Region</th>
                <th className="py-2 font-normal">Courier Transit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(17,17,16,0.08)]">
              <tr><td className="py-2.5 pr-4">France &amp; European Union</td><td className="py-2.5">1–3 business days</td></tr>
              <tr><td className="py-2.5 pr-4">United Kingdom &amp; Switzerland</td><td className="py-2.5">2–4 business days</td></tr>
              <tr><td className="py-2.5 pr-4">North America &amp; Japan</td><td className="py-2.5">3–5 business days</td></tr>
              <tr><td className="py-2.5 pr-4">Rest of World</td><td className="py-2.5">4–7 business days</td></tr>
            </tbody>
          </table>
        </section>

        <section className="space-y-3 border-t border-[rgba(17,17,16,0.12)] pt-8">
          <h2 className="font-editorial text-2xl text-[#111110]">Returns &amp; Exchanges</h2>
          <p>
            Unworn, unaltered garments with original Maison tags and garment covers intact may be returned within 14 days of delivery. Numbered Atelier Editions tailored to custom sleeve or hem specifications are final sale.
          </p>
        </section>
      </div>
    </div>
  );
}
