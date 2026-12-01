import { usePageMeta } from '../../hooks/usePageMeta';

export default function TermsPage() {
  usePageMeta({
    title: 'Terms & Conditions — VÉRANE',
    description: 'Terms of use for the VÉRANE digital flagship, demonstration catalog, and editorial publications.',
  });

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-14 lg:py-20">
      <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">Legal</p>
      <h1 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#111110]">Terms &amp; Conditions</h1>

      <div className="mt-10 space-y-8 text-sm sm:text-base leading-relaxed text-[#4A4843]">
        <section className="space-y-3 border-t border-[rgba(17,17,16,0.12)] pt-8">
          <h2 className="font-editorial text-2xl text-[#111110]">1. Maison Identity &amp; Demonstration Storefront</h2>
          <p>
            VÉRANE is an original fictional contemporary luxury fashion house created for digital editorial and ecommerce presentation. Product references, pricing, and demonstration checkout receipts are illustrative and do not constitute binding commercial transactions without a live payment processor.
          </p>
        </section>

        <section className="space-y-3 border-t border-[rgba(17,17,16,0.12)] pt-8">
          <h2 className="font-editorial text-2xl text-[#111110]">2. Intellectual Property</h2>
          <p>
            All editorial essays, garment pattern specifications, photography plates, and brand typography presented on this site remain the intellectual property of VÉRANE Maison.
          </p>
        </section>

        <section className="space-y-3 border-t border-[rgba(17,17,16,0.12)] pt-8">
          <h2 className="font-editorial text-2xl text-[#111110]">3. Pricing &amp; Currency Conversion</h2>
          <p>
            Displayed USD and GBP figures are indicative conversions from the Maison&apos;s base EUR pricing.
          </p>
        </section>
      </div>
    </div>
  );
}
