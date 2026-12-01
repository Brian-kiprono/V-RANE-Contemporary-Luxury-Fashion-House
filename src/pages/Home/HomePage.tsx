import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { NewsletterForm } from '../../components/forms/NewsletterForm';
import { ProductCard } from '../../components/product/ProductCard';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { BRAND_INFO, VERIFIED_PHOTOS } from '../../data/brand';
import { JOURNAL_ARTICLES, LOOKBOOK_PLATES } from '../../data/editorials';
import { PRODUCTS } from '../../data/products';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGsapReveal(containerRef, []);

  usePageMeta({
    title: 'VÉRANE — Contemporary Luxury Fashion & Editorial House',
    description:
      'Discover VÉRANE Autumn–Winter 2026: architectural wool outerwear, uncanvassed tailoring, vegetable-tanned leather goods, and the Maison journal.',
  });

  // 4 featured pieces, each with its own singular non-duplicated photograph
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const leadArticle = JOURNAL_ARTICLES[0];
  const secondaryArticles = JOURNAL_ARTICLES.slice(1, 3);

  return (
    <div ref={containerRef} className="w-full overflow-x-clip bg-[#FCFCFA]">
      {/* 1. Above-the-Fold Campaign Hero (Original limestone architecture + elevated typography) */}
      <section className="relative h-[calc(100svh-6.5rem)] min-h-[460px] max-h-[760px] w-full overflow-hidden bg-[#ECEAE4]">
        <EditorialImage
          media={{
            id: 'home-hero-main',
            src: VERIFIED_PHOTOS.heroLimestone,
            alt: 'VÉRANE Autumn–Winter 2026 ivory double-faced wool coat silhouette in concrete gallery',
            objectPosition: '70% 16%',
            aspectRatio: '16:9',
          }}
          priority
          className="h-full w-full"
          sizes="100vw"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/75 via-black/30 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-0 mx-auto flex max-w-[1440px] flex-col justify-end px-5 sm:px-8 lg:px-14 pb-12 sm:pb-16 lg:pb-24">
          <div className="max-w-lg text-[#FCFCFA]">
            <p
              data-gsap-hero
              className="text-xs uppercase tracking-[0.22em] text-[#FCFCFA]/90"
            >
              Autumn–Winter 2026 Campaign
            </p>
            <h1
              data-gsap-hero
              className="mt-2 font-editorial text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-[1.03] tracking-tight text-balance"
            >
              Silhouette in Limestone
            </h1>
            <p
              data-gsap-hero
              className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-[#FCFCFA]/90"
            >
              Double-faced virgin wool, uncanvassed obsidian tailoring, and raw tussah silk constructed as quiet habitable architecture.
            </p>
            <div data-gsap-hero className="mt-5 flex flex-wrap items-center gap-6">
              <Link
                to="/collections/autumn-winter-2026"
                className="inline-flex h-11 sm:h-12 items-center gap-3 bg-[#FCFCFA] px-6 sm:px-7 text-xs font-medium uppercase tracking-[0.18em] text-[#111110] transition-colors hover:bg-[#F4F2EE]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                to="/lookbook"
                className="editorial-link text-xs uppercase tracking-[0.18em] text-[#FCFCFA]"
              >
                View Lookbook Plates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collection Grid (4 unique non-duplicated product photos) */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 py-20 lg:py-24">
        <div data-gsap-reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">Selected Pieces</p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#111110]">
              Autumn–Winter 2026 Edit
            </h2>
          </div>
          <Link
            to="/collections"
            className="editorial-link text-xs uppercase tracking-[0.16em] text-[#111110]"
          >
            Browse Full Catalog
          </Link>
        </div>

        <div
          data-gsap-reveal
          className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3. Ultra-Light Lookbook Plates Strip */}
      <section className="border-t border-[rgba(17,17,16,0.08)] bg-[#F4F2EE]/65">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-20 lg:py-24">
          <div data-gsap-reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">
                Editorial Lookbook
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-normal text-[#111110]">
                Plates I – VI · Study in Proportion
              </h2>
            </div>
            <Link
              to="/lookbook"
              className="inline-flex h-11 items-center gap-2 border border-[#111110] bg-white px-6 text-xs uppercase tracking-[0.16em] text-[#111110] transition-colors hover:bg-[#111110] hover:text-[#FCFCFA] whitespace-nowrap shrink-0"
            >
              <span>Open Full Lookbook</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div
            data-gsap-reveal
            className="mt-12 flex gap-6 overflow-x-auto pb-4 editorial-scroll snap-x snap-mandatory"
          >
            {LOOKBOOK_PLATES.map((plate) => (
              <Link
                key={plate.id}
                to="/lookbook"
                className="group w-[80vw] sm:w-[320px] lg:w-[340px] shrink-0 snap-start"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-white">
                  <EditorialImage
                    media={plate.image}
                    className="h-full w-full"
                    sizes="340px"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="font-editorial text-xl text-[#111110] group-hover:text-[#5C4738]">
                    {plate.title}
                  </span>
                  <span className="font-mono text-[11px] text-[#716D66]">{plate.plateNumber}</span>
                </div>
                <p className="mt-1 text-xs text-[#4A4843] line-clamp-2">{plate.notes}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Maison Manifesto & Journal Preview */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 py-20 lg:py-24">
        <div data-gsap-reveal className="grid grid-cols-1 gap-12 border-b border-[rgba(17,17,16,0.08)] pb-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">The Maison</p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#111110]">
              Paris · Milan · Kyoto
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4A4843]">
              {BRAND_INFO.philosophy}
            </p>
            <Link
              to="/maison"
              className="mt-8 inline-flex h-11 items-center gap-2 border border-[#111110] px-6 text-xs uppercase tracking-[0.16em] text-[#111110] transition-colors hover:bg-[#111110] hover:text-[#FCFCFA]"
            >
              <span>Discover The Maison</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Link to={`/journal/${leadArticle.slug}`} className="group flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F2EE]">
                <EditorialImage media={leadArticle.coverImage} className="h-full w-full" />
              </div>
              <span className="mt-3 text-[11px] uppercase tracking-[0.14em] text-[#716D66]">
                {leadArticle.category} · {leadArticle.readTime}
              </span>
              <h3 className="mt-1 font-editorial text-2xl leading-snug text-[#111110] group-hover:text-[#5C4738]">
                {leadArticle.title}
              </h3>
            </Link>

            <div className="flex flex-col justify-between gap-6 border-t border-[rgba(17,17,16,0.08)] pt-6 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
              {secondaryArticles.map((article) => (
                <Link
                  key={article.id}
                  to={`/journal/${article.slug}`}
                  className="group block border-b border-[rgba(17,17,16,0.06)] pb-5 last:border-b-0 last:pb-0"
                >
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#716D66]">
                    {article.category} · {article.readTime}
                  </span>
                  <h3 className="mt-1.5 font-editorial text-2xl leading-snug text-[#111110] group-hover:text-[#5C4738]">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A4843] line-clamp-2">
                    {article.excerpt}
                  </p>
                </Link>
              ))}
              <Link
                to="/journal"
                className="editorial-link self-start text-xs uppercase tracking-[0.16em] text-[#111110]"
              >
                All Journal Essays
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal Newsletter Band */}
        <div className="pt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">Correspondence</p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#111110]">
              Receive Seasonal Editions &amp; Lookbooks
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#4A4843]">
              Quiet dispatches announcing numbered atelier releases, archival essays, and salon appointments.
            </p>
          </div>
          <div className="lg:col-span-6 flex lg:justify-end">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
