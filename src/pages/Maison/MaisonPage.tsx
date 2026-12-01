import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { BRAND_INFO } from '../../data/brand';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function MaisonPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGsapReveal(containerRef, []);

  usePageMeta({
    title: 'The Maison — Architecture of Quiet Form — VÉRANE',
    description:
      'Discover VÉRANE’s creative philosophy, Parisian tailoring atelier, Milanese leather workshop, and Kyoto merino looms.',
  });

  return (
    <div ref={containerRef} className="w-full bg-[#FCFCFA]">
      {/* Editorial Header (Atelier photo used ONLY here across entire site) */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 pt-14 pb-16 lg:pt-20">
        <div data-gsap-hero className="max-w-4xl">
          <p className="text-xs uppercase tracking-[0.22em] text-[#716D66]">The Maison</p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.04] text-[#111110] text-balance">
            Clothing Conceived as Habitable Architecture
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A4843]">
            {BRAND_INFO.philosophy}
          </p>
        </div>

        <div data-gsap-hero className="mt-12 aspect-[16/9] w-full overflow-hidden bg-[#F4F2EE]">
          <EditorialImage
            media={BRAND_INFO.atelierHeroMedia}
            priority
            className="h-full w-full"
            sizes="100vw"
          />
        </div>
        <p className="mt-3 font-editorial text-xs italic text-[#716D66]">
          Fig. 1 — Morning light across the oak cutting table at 14 Rue de Turenne, Paris.
        </p>
      </section>

      {/* Story & Three Ateliers */}
      <section className="border-t border-[rgba(17,17,16,0.08)] bg-[#F4F2EE]/55">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 py-20 lg:grid-cols-12">
          <div data-gsap-reveal className="lg:col-span-5">
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#111110]">
              A Monochrome Discipline
            </h2>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#716D66]">
              Paris · Milan · Kyoto
            </p>
          </div>

          <div data-gsap-reveal className="lg:col-span-7 space-y-6 text-base leading-relaxed text-[#4A4843]">
            {BRAND_INFO.storyParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 py-20 lg:py-28">
        <h2 data-gsap-reveal className="font-editorial text-3xl sm:text-4xl text-[#111110]">
          Foundational Principles
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[rgba(17,17,16,0.08)] pt-12 md:grid-cols-3">
          <div data-gsap-reveal className="space-y-4">
            <span className="font-mono text-xs text-[#716D66]">01. PATTERN CONTINUITY</span>
            <h3 className="font-editorial text-2xl text-[#111110]">Incremental Silhouette Blocks</h3>
            <p className="text-sm leading-relaxed text-[#4A4843]">
              Rather than discarding pattern archives every six months, VÉRANE refines shoulder slope, sleeve pitch, and hem drop across seasons so pieces remain cohesive across years.
            </p>
          </div>

          <div data-gsap-reveal className="space-y-4">
            <span className="font-mono text-xs text-[#716D66]">02. HONEST INTERIORS</span>
            <h3 className="font-editorial text-2xl text-[#111110]">Split-Seam Double-Faced Construction</h3>
            <p className="text-sm leading-relaxed text-[#4A4843]">
              Heavy Biella virgin wools are split along seam edges and felled by hand, removing synthetic linings wherever drape permits.
            </p>
          </div>

          <div data-gsap-reveal className="space-y-4">
            <span className="font-mono text-xs text-[#716D66]">03. UNBLEACHED FIBERS</span>
            <h3 className="font-editorial text-2xl text-[#111110]">Undyed Fleece &amp; Vegetable Leather</h3>
            <p className="text-sm leading-relaxed text-[#4A4843]">
              Unbleached Kyoto merino knitwear and vegetable-tanned Milanese calfskin retain natural tonal depth and mature gracefully through daily wear.
            </p>
          </div>
        </div>
      </section>

      {/* Visual Craftsmanship Triptych (Real photography, zero drawings) */}
      <section className="border-t border-[rgba(17,17,16,0.08)] bg-[#FCFCFA]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-20">
          <div data-gsap-reveal className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="space-y-3">
              <div className="aspect-[4/5] overflow-hidden bg-[#F4F2EE]">
                <EditorialImage
                  media={{
                    id: 'maison-craft-knit',
                    src: '/src/assets/images/knitwear_detail_opt.webp',
                    alt: 'Kyoto undyed merino cable knit and raw silk draped on linen dress form',
                    objectPosition: '50% 45%',
                    aspectRatio: '4:3',
                  }}
                  className="h-full w-full"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#716D66]">Kyoto — Looms</p>
              <p className="font-editorial text-xl text-[#111110]">3-Gauge Undyed Merino &amp; Tussah Silk</p>
            </div>

            <div className="space-y-3">
              <div className="aspect-[4/5] overflow-hidden bg-[#F4F2EE]">
                <EditorialImage
                  media={{
                    id: 'maison-craft-bag',
                    src: '/src/assets/images/leather_bag_opt.webp',
                    alt: 'Milan vegetable-tanned matte black calfskin Monolith Tote on raw travertine stone',
                    objectPosition: '50% 50%',
                    aspectRatio: '4:3',
                  }}
                  className="h-full w-full"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#716D66]">Milan — Leather</p>
              <p className="font-editorial text-xl text-[#111110]">Self-Supporting Saddle-Stitched Calfskin</p>
            </div>

            <div className="space-y-3">
              <div className="aspect-[4/5] overflow-hidden bg-[#F4F2EE]">
                <EditorialImage
                  media={{
                    id: 'maison-craft-tailoring',
                    src: '/src/assets/images/women_archive_jacket_editorial.webp',
                    alt: 'Model wearing Parisian chalk-white wool gabardine jacket and black wool trousers in studio daylight',
                    objectPosition: '50% 14%',
                    aspectRatio: '3:4',
                  }}
                  className="h-full w-full"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#716D66]">Paris — Tailoring</p>
              <p className="font-editorial text-xl text-[#111110]">Uncanvassed Wool-Silk Silhouette</p>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-[rgba(17,17,16,0.08)] pt-10">
            <p className="font-editorial text-2xl text-[#111110]">
              Explore numbered pieces crafted in our ateliers.
            </p>
            <Link
              to="/collections/atelier-editions"
              className="inline-flex h-11 items-center gap-2 bg-[#111110] px-6 text-xs uppercase tracking-[0.16em] text-[#FCFCFA] hover:bg-[#33312E]"
            >
              <span>Atelier Editions</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
