import { X } from 'lucide-react';
import { useEffect } from 'react';
import { useMaison } from '../../stores/MaisonContext';

export function SizeGuideModal() {
  const { isSizeGuideOpen, closeSizeGuide } = useMaison();

  useEffect(() => {
    if (!isSizeGuideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSizeGuide();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSizeGuideOpen, closeSizeGuide]);

  if (!isSizeGuideOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="VÉRANE Size Guide"
    >
      <div className="fixed inset-0 bg-[#111110]/50" onClick={closeSizeGuide} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-2xl bg-[#F9F8F6] p-6 sm:p-8 shadow-2xl max-h-[88vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[rgba(17,17,16,0.12)] pb-4">
          <h2 className="font-editorial text-2xl text-[#111110]">Atelier Sizing Reference</h2>
          <button
            type="button"
            onClick={closeSizeGuide}
            aria-label="Close size guide"
            className="flex h-10 w-10 items-center justify-center hover:bg-[#EFECE6]"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-6 space-y-8 text-sm">
          <div>
            <h3 className="text-xs uppercase tracking-[0.16em] text-[#716D66]">
              Women&apos;s French Tailoring (cm)
            </h3>
            <table className="mt-3 w-full border-collapse text-left tabular-nums">
              <thead>
                <tr className="border-b border-[rgba(17,17,16,0.15)] text-xs uppercase text-[#716D66]">
                  <th className="py-2 pr-4 font-normal">FR</th>
                  <th className="py-2 pr-4 font-normal">US / UK</th>
                  <th className="py-2 pr-4 font-normal">Bust</th>
                  <th className="py-2 pr-4 font-normal">Waist</th>
                  <th className="py-2 font-normal">Hip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(17,17,16,0.08)]">
                <tr><td className="py-2.5 pr-4">34</td><td className="py-2.5 pr-4">2 / 6</td><td className="py-2.5 pr-4">82</td><td className="py-2.5 pr-4">64</td><td className="py-2.5">90</td></tr>
                <tr><td className="py-2.5 pr-4">36</td><td className="py-2.5 pr-4">4 / 8</td><td className="py-2.5 pr-4">86</td><td className="py-2.5 pr-4">68</td><td className="py-2.5">94</td></tr>
                <tr><td className="py-2.5 pr-4">38</td><td className="py-2.5 pr-4">6 / 10</td><td className="py-2.5 pr-4">90</td><td className="py-2.5 pr-4">72</td><td className="py-2.5">98</td></tr>
                <tr><td className="py-2.5 pr-4">40</td><td className="py-2.5 pr-4">8 / 12</td><td className="py-2.5 pr-4">94</td><td className="py-2.5 pr-4">76</td><td className="py-2.5">102</td></tr>
                <tr><td className="py-2.5 pr-4">42</td><td className="py-2.5 pr-4">10 / 14</td><td className="py-2.5 pr-4">98</td><td className="py-2.5 pr-4">80</td><td className="py-2.5">106</td></tr>
              </tbody>
            </table>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.16em] text-[#716D66]">
              Men&apos;s Italian Tailoring (cm)
            </h3>
            <table className="mt-3 w-full border-collapse text-left tabular-nums">
              <thead>
                <tr className="border-b border-[rgba(17,17,16,0.15)] text-xs uppercase text-[#716D66]">
                  <th className="py-2 pr-4 font-normal">IT / EU</th>
                  <th className="py-2 pr-4 font-normal">Int.</th>
                  <th className="py-2 pr-4 font-normal">Chest</th>
                  <th className="py-2 font-normal">Waist</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(17,17,16,0.08)]">
                <tr><td className="py-2.5 pr-4">46</td><td className="py-2.5 pr-4">S</td><td className="py-2.5 pr-4">92</td><td className="py-2.5">78</td></tr>
                <tr><td className="py-2.5 pr-4">48</td><td className="py-2.5 pr-4">M</td><td className="py-2.5 pr-4">96</td><td className="py-2.5">82</td></tr>
                <tr><td className="py-2.5 pr-4">50</td><td className="py-2.5 pr-4">L</td><td className="py-2.5 pr-4">100</td><td className="py-2.5">86</td></tr>
                <tr><td className="py-2.5 pr-4">52</td><td className="py-2.5 pr-4">XL</td><td className="py-2.5 pr-4">104</td><td className="py-2.5">90</td></tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs leading-relaxed text-[#716D66]">
            VÉRANE outerwear is engineered with generous architectural allowance for layering over knitwear or tailoring. Take your usual size for intended volume.
          </p>
        </div>
      </div>
    </div>
  );
}
