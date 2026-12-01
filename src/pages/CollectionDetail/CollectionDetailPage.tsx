import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../../components/product/ProductCard';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { COLLECTIONS } from '../../data/collections';
import { PRODUCTS } from '../../data/products';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import { usePageMeta } from '../../hooks/usePageMeta';
import { filterAndSortProducts, type SortOption } from '../../utils/format';

export default function CollectionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const containerRef = useRef<HTMLDivElement>(null);

  const collection =
    COLLECTIONS.find((c) => c.slug === slug) ?? COLLECTIONS[0];

  const baseProducts = useMemo(() => {
    if (!slug) return PRODUCTS;
    const matched = PRODUCTS.filter((p) => collection.productSlugs.includes(p.slug));
    return matched.length > 0 ? matched : PRODUCTS;
  }, [slug, collection.productSlugs]);

  const [category, setCategory] = useState('All');
  const [size, setSize] = useState('All');
  const [color, setColor] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);

  useGsapReveal(containerRef, [collection.slug]);

  usePageMeta({
    title: `${collection.name} — VÉRANE`,
    description: collection.description,
  });

  const availableCategories = useMemo(
    () => ['All', ...Array.from(new Set(baseProducts.map((p) => p.category)))],
    [baseProducts]
  );

  const availableSizes = useMemo(
    () => ['All', ...Array.from(new Set(baseProducts.flatMap((p) => p.sizes)))],
    [baseProducts]
  );

  const availableColors = useMemo(
    () => ['All', ...Array.from(new Set(baseProducts.flatMap((p) => p.colors.map((c) => c.name))))],
    [baseProducts]
  );

  const visibleProducts = useMemo(
    () =>
      filterAndSortProducts(baseProducts, {
        category,
        size,
        color,
        availability,
        maxPrice,
        sortBy,
      }),
    [baseProducts, category, size, color, availability, maxPrice, sortBy]
  );

  const hasActiveFilters =
    category !== 'All' ||
    size !== 'All' ||
    color !== 'All' ||
    availability !== 'All' ||
    maxPrice !== null;

  const resetFilters = () => {
    setCategory('All');
    setSize('All');
    setColor('All');
    setAvailability('All');
    setMaxPrice(null);
    setSortBy('featured');
  };

  return (
    <div ref={containerRef} className="w-full">
      {/* Collection Editorial Banner */}
      <section className="border-b border-[rgba(17,17,16,0.12)] bg-[#EFECE6]/55">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 sm:px-8 py-12 lg:grid-cols-12 lg:items-center lg:py-16">
          <div data-gsap-hero className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="text-xs text-[#716D66]">
              <Link to="/" className="hover:text-[#111110]">Home</Link>
              <span className="mx-2">/</span>
              <Link to="/collections" className="hover:text-[#111110]">Collections</Link>
              <span className="mx-2">/</span>
              <span className="text-[#111110]">{collection.name}</span>
            </nav>

            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#716D66]">
              {collection.season}
            </p>
            <h1 className="mt-2 font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#111110] text-balance">
              {collection.name}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4843]">
              {collection.description}
            </p>
          </div>

          <div data-gsap-hero className="lg:col-span-6">
            <div
              className={
                collection.heroImage.aspectRatio === '3:4'
                  ? 'mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden bg-[#EFECE6] lg:ml-auto lg:mr-0'
                  : 'aspect-[16/10] w-full overflow-hidden bg-[#EFECE6]'
              }
            >
              <EditorialImage
                media={collection.heroImage}
                priority
                className="h-full w-full"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Sort Bar */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(17,17,16,0.1)] pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              aria-expanded={filtersOpen}
              className="inline-flex h-10 items-center gap-2 border border-[rgba(17,17,16,0.22)] px-4 text-xs uppercase tracking-[0.16em] text-[#111110] hover:border-[#111110]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{filtersOpen ? 'Hide Filters' : 'Filter'}</span>
            </button>

            <div className="hidden md:flex items-center gap-1">
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`h-10 px-3.5 text-xs uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 ${
                    category === cat
                      ? 'bg-[#111110] text-[#F9F8F6]'
                      : 'text-[#4A4843] hover:text-[#111110]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-10 items-center gap-1.5 px-3 text-xs text-[#5C4738] underline underline-offset-4"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <span className="tabular-nums text-xs uppercase tracking-[0.14em] text-[#716D66]">
              {visibleProducts.length} {visibleProducts.length === 1 ? 'Piece' : 'Pieces'}
            </span>
            <div className="flex items-center gap-2">
              <label htmlFor="collection-sort" className="text-xs uppercase tracking-[0.14em] text-[#716D66]">
                Sort
              </label>
              <select
                id="collection-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3 text-xs text-[#111110] focus:border-[#111110] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Expanded Filter Controls */}
        {filtersOpen && (
          <div className="grid grid-cols-1 gap-6 border-b border-[rgba(17,17,16,0.1)] py-6 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label htmlFor="filter-category" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                Category
              </label>
              <select
                id="filter-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-2 h-10 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3 text-xs"
              >
                {availableCategories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-size" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                Size
              </label>
              <select
                id="filter-size"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="mt-2 h-10 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3 text-xs"
              >
                {availableSizes.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-color" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                Color
              </label>
              <select
                id="filter-color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="mt-2 h-10 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3 text-xs"
              >
                {availableColors.map((colName) => (
                  <option key={colName} value={colName}>{colName}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-availability" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                Availability
              </label>
              <select
                id="filter-availability"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="mt-2 h-10 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3 text-xs"
              >
                <option value="All">All</option>
                <option value="In Stock">In Stock</option>
                <option value="Limited Edition">Limited Edition</option>
                <option value="Waitlist">Waitlist</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-price" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                Price Ceiling
              </label>
              <select
                id="filter-price"
                value={maxPrice === null ? 'All' : String(maxPrice)}
                onChange={(e) =>
                  setMaxPrice(e.target.value === 'All' ? null : Number(e.target.value))
                }
                className="mt-2 h-10 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3 text-xs"
              >
                <option value="All">Any Price</option>
                <option value="1000">Up to €1,000</option>
                <option value="2000">Up to €2,000</option>
                <option value="2500">Up to €2,500</option>
              </select>
            </div>
          </div>
        )}

        {/* Product Grid or Empty State */}
        {visibleProducts.length === 0 ? (
          <div className="my-16 flex flex-col items-center justify-center border border-[rgba(17,17,16,0.1)] bg-[#EFECE6]/40 px-6 py-16 text-center">
            <h2 className="font-editorial text-3xl text-[#111110]">No Matching Silhouettes</h2>
            <p className="mt-2 max-w-md text-sm text-[#4A4843]">
              No garments in this chapter match your current filter selection. Reset filters to view the complete assortment.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 bg-[#111110] px-6 py-3 text-xs uppercase tracking-[0.16em] text-[#F9F8F6]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
