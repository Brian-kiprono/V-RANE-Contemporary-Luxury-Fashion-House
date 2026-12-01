import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { LOOKBOOK_PLATES } from '../../data/editorials';
import { PRODUCTS } from '../../data/products';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useMaison } from '../../stores/MaisonContext';
import { formatPrice } from '../../utils/format';

export default function LookbookPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { currency } = useMaison();

  useGsapReveal(containerRef, []);

  usePageMeta({
    title: 'Lookbook — Autumn–Winter 2026 — VÉRANE',
    description:
      'Browse the VÉRANE Autumn–Winter 2026 architectural plates: double-faced wool coats, uncanvassed tailoring, and Milanese calfskin.',
  });

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LOOKBOOK_PLATES.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % LOOKBOOK_PLATES.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + LOOKBOOK_PLATES.length) % LOOKBOOK_PLATES.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentPlate = LOOKBOOK_PLATES[activeIndex];
  const featuredProducts = PRODUCTS.filter((p) =>
    currentPlate.featuredProductSlugs.includes(p.slug)
  );

  return (
    <div ref={containerRef} className="bg-[#FCFCFA] text-[#111110] min-h-screen">
      {/* Header Strip */}
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 border-b border-[rgba(17,17,16,0.08)] px-5 sm:px-8 py-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">
            Autumn–Winter 2026 Publication
          </p>
          <h1 className="mt-1 font-editorial text-3xl sm:text-5xl font-normal">
            Seasonal Lookbook
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            className="inline-flex h-10 items-center gap-2 border border-[rgba(17,17,16,0.2)] bg-white px-4 text-xs uppercase tracking-[0.16em] hover:bg-[#111110] hover:text-[#FCFCFA]"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Slideshow'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => (prev - 1 + LOOKBOOK_PLATES.length) % LOOKBOOK_PLATES.length)
            }
            aria-label="Previous look"
            className="flex h-10 w-10 items-center justify-center border border-[rgba(17,17,16,0.2)] bg-white hover:bg-[#111110] hover:text-[#FCFCFA]"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>

          <span className="font-mono text-xs tabular-nums px-2 text-[#4A4843]">
            0{activeIndex + 1} / 0{LOOKBOOK_PLATES.length}
          </span>

          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % LOOKBOOK_PLATES.length)}
            aria-label="Next look"
            className="flex h-10 w-10 items-center justify-center border border-[rgba(17,17,16,0.2)] bg-white hover:bg-[#111110] hover:text-[#FCFCFA]"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Active Plate Showcase */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div
              className={
                currentPlate.image.aspectRatio === '3:4'
                  ? 'mx-auto aspect-[3/4] w-full max-w-[520px] overflow-hidden bg-[#F4F2EE]'
                  : 'aspect-[4/3] w-full overflow-hidden bg-[#F4F2EE]'
              }
            >
              <EditorialImage
                media={currentPlate.image}
                className="h-full w-full"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[#716D66]">
                {currentPlate.plateNumber} · {currentPlate.location}
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-normal text-[#111110]">
                {currentPlate.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4843]">{currentPlate.notes}</p>
            </div>

            <div className="border-t border-[rgba(17,17,16,0.1)] pt-6">
              <p className="text-xs uppercase tracking-[0.16em] text-[#716D66]">
                Pieces in This Plate
              </p>
              <ul className="mt-4 space-y-4">
                {featuredProducts.map((product) => (
                  <li key={product.id}>
                    <Link
                      to={`/products/${product.slug}`}
                      className="group flex items-center justify-between gap-4 border-b border-[rgba(17,17,16,0.08)] pb-3"
                    >
                      <div>
                        <p className="font-editorial text-xl text-[#111110] group-hover:text-[#5C4738]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#716D66]">{product.category}</p>
                      </div>
                      <span className="tabular-nums text-xs text-[#4A4843]">
                        {formatPrice(product.price, currency)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Plate Sequence Index */}
      <section className="mx-auto max-w-[1440px] border-t border-[rgba(17,17,16,0.08)] px-5 sm:px-8 py-14">
        <p className="text-xs uppercase tracking-[0.18em] text-[#716D66]">All Architectural Plates</p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {LOOKBOOK_PLATES.map((plate, idx) => (
            <button
              key={plate.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setIsPlaying(false);
              }}
              className={`group text-left transition-opacity ${
                idx === activeIndex ? 'opacity-100' : 'opacity-65 hover:opacity-100'
              }`}
            >
              <div
                className={`aspect-[3/4] w-full overflow-hidden border ${
                  idx === activeIndex ? 'border-[#111110]' : 'border-[rgba(17,17,16,0.08)]'
                }`}
              >
                <EditorialImage media={plate.image} className="h-full w-full" />
              </div>
              <p className="mt-2 font-mono text-[11px] text-[#716D66]">{plate.plateNumber}</p>
              <p className="font-editorial text-base text-[#111110]">{plate.title}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
