import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { COLLECTIONS } from '../../data/collections';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function CollectionsPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGsapReveal(containerRef, []);

  usePageMeta({
    title: 'All Collections — VÉRANE',
    description:
      'Explore all VÉRANE seasonal and permanent collections across women’s tailoring, men’s outerwear, leather goods, and atelier editions.',
  });

  return (
    <div ref={containerRef} className="mx-auto max-w-[1440px] px-5 sm:px-8 py-14 lg:py-20">
      <header data-gsap-hero className="max-w-3xl border-b border-[rgba(17,17,16,0.12)] pb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">Archival Index</p>
        <h1 className="mt-3 font-editorial text-4xl sm:text-6xl font-normal text-[#111110]">
          Collections
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A4843]">
          Each VÉRANE chapter builds incrementally upon enduring pattern blocks—balancing architectural wool coats, uncanvassed tailoring, and Milanese leather volumes.
        </p>
      </header>

      <div className="mt-14 space-y-20">
        {COLLECTIONS.map((col, idx) => (
          <section
            key={col.id}
            data-gsap-reveal
            className="grid grid-cols-1 gap-8 border-b border-[rgba(17,17,16,0.1)] pb-16 lg:grid-cols-12 lg:items-center"
          >
            <div
              className={`${
                col.heroImage.aspectRatio === '3:4' ? 'lg:col-span-5' : 'lg:col-span-7'
              } ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
            >
              <Link to={`/collections/${col.slug}`} className="group block overflow-hidden bg-[#EFECE6]">
                <div
                  className={
                    col.heroImage.aspectRatio === '3:4'
                      ? 'aspect-[4/5] w-full'
                      : 'aspect-[16/10] w-full'
                  }
                >
                  <EditorialImage
                    media={col.heroImage}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.03]"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
              </Link>
            </div>

            <div
              className={`${
                col.heroImage.aspectRatio === '3:4' ? 'lg:col-span-7' : 'lg:col-span-5'
              } ${idx % 2 === 1 ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'}`}
            >
              <p className="text-xs uppercase tracking-[0.18em] text-[#716D66]">{col.season}</p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#111110]">
                {col.name}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4843]">{col.description}</p>
              <p className="mt-3 font-mono text-xs text-[#716D66]">
                {col.productSlugs.length} CURATED PIECES
              </p>

              <Link
                to={`/collections/${col.slug}`}
                className="mt-7 inline-flex h-11 items-center gap-2 border border-[#111110] px-6 text-xs uppercase tracking-[0.16em] text-[#111110] transition-colors hover:bg-[#111110] hover:text-[#F9F8F6]"
              >
                <span>Explore Chapter</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
