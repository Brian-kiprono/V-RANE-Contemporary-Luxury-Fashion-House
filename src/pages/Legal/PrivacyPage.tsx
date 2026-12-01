import { usePageMeta } from '../../hooks/usePageMeta';

export default function PrivacyPage() {
  usePageMeta({
    title: 'Privacy Policy — VÉRANE',
    description: 'How VÉRANE handles local browser session storage, client preferences, and correspondence privacy.',
  });

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-14 lg:py-20">
      <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">Legal</p>
      <h1 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#111110]">Privacy Policy</h1>

      <div className="mt-10 space-y-8 text-sm sm:text-base leading-relaxed text-[#4A4843]">
        <section className="space-y-3 border-t border-[rgba(17,17,16,0.12)] pt-8">
          <h2 className="font-editorial text-2xl text-[#111110]">1. Local Session Storage</h2>
          <p>
            In this static storefront, shopping bag items, wishlist selections, currency preferences, and optional guest profile names are stored exclusively inside your browser&apos;s localStorage. No third-party advertising trackers or behavioral profiling cookies are loaded.
          </p>
        </section>

        <section className="space-y-3 border-t border-[rgba(17,17,16,0.12)] pt-8">
          <h2 className="font-editorial text-2xl text-[#111110]">2. Payment &amp; Sensitive Data</h2>
          <p>
            VÉRANE never collects, transmits, or stores raw payment card numbers in browser storage. Any live production checkout integration must be routed through a PCI-DSS compliant server-side payment provider.
          </p>
        </section>

        <section className="space-y-3 border-t border-[rgba(17,17,16,0.12)] pt-8">
          <h2 className="font-editorial text-2xl text-[#111110]">3. Data Erasure</h2>
          <p>
            You may clear all locally persisted guest profile data at any time from the Account page or by clearing site data in your browser settings.
          </p>
        </section>
      </div>
    </div>
  );
}
