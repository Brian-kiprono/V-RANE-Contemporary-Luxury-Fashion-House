import { Search } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ProductCard } from '../../components/product/ProductCard';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { COLLECTIONS } from '../../data/collections';
import { JOURNAL_ARTICLES } from '../../data/editorials';
import { PRODUCTS } from '../../data/products';
import { usePageMeta } from '../../hooks/usePageMeta';
import { searchCatalog } from '../../utils/format';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [inputValue, setInputValue] = useState(initialQuery);

  const activeQuery = searchParams.get('q') ?? '';
  const results = useMemo(
    () => searchCatalog(activeQuery, PRODUCTS, COLLECTIONS, JOURNAL_ARTICLES),
    [activeQuery]
  );

  usePageMeta({
    title: activeQuery ? `Search: ${activeQuery} — VÉRANE` : 'Search — VÉRANE',
    description: 'Search VÉRANE garments, leather goods, collections, and journal publications.',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(inputValue.trim() ? { q: inputValue.trim() } : {});
  };

  const totalCount =
    results.products.length + results.collections.length + results.articles.length;

  return (
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-14 lg:py-20">
      <header className="max-w-3xl border-b border-[rgba(17,17,16,0.12)] pb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">Archive Search</p>
        <h1 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#111110]">Search</h1>

        <form onSubmit={handleSubmit} className="mt-6 flex items-center gap-3 border-b border-[#111110] pb-3">
          <Search className="h-5 w-5 text-[#716D66]" strokeWidth={1.5} />
          <label htmlFor="page-search-input" className="sr-only">Search catalog</label>
          <input
            id="page-search-input"
            type="search"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Search coats, tailoring, leather, silk..."
            className="w-full bg-transparent text-base sm:text-lg text-[#111110] placeholder:text-[#716D66] focus:outline-none"
          />
          <button
            type="submit"
            className="h-10 bg-[#111110] px-5 text-xs uppercase tracking-[0.16em] text-[#F9F8F6]"
          >
            Search
          </button>
        </form>
      </header>

      {!activeQuery.trim() ? (
        <div className="py-16">
          <p className="text-sm text-[#4A4843]">
            Enter a keyword above or browse <Link to="/collections" className="underline underline-offset-4">all collections</Link>.
          </p>
        </div>
      ) : totalCount === 0 ? (
        <div className="py-16 max-w-lg">
          <h2 className="font-editorial text-3xl text-[#111110]">
            No matches for &ldquo;{activeQuery}&rdquo;
          </h2>
          <p className="mt-3 text-sm text-[#4A4843]">
            Try searching for &ldquo;wool&rdquo;, &ldquo;cashmere&rdquo;, &ldquo;obsidian&rdquo;, &ldquo;tote&rdquo;, or &ldquo;Kyoto&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-12 space-y-16">
          {results.products.length > 0 && (
            <section>
              <h2 className="font-editorial text-2xl text-[#111110]">
                Pieces ({results.products.length})
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {results.products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}

          {results.collections.length > 0 && (
            <section className="border-t border-[rgba(17,17,16,0.1)] pt-12">
              <h2 className="font-editorial text-2xl text-[#111110]">
                Collections ({results.collections.length})
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {results.collections.map((col) => (
                  <Link key={col.id} to={`/collections/${col.slug}`} className="group block">
                    <div className="aspect-[16/10] overflow-hidden bg-[#EFECE6]">
                      <EditorialImage media={col.heroImage} className="h-full w-full" imgClassName="group-hover:scale-[1.03]" />
                    </div>
                    <h3 className="mt-3 font-editorial text-2xl text-[#111110]">{col.name}</h3>
                    <p className="mt-1 text-xs text-[#716D66]">{col.season}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.articles.length > 0 && (
            <section className="border-t border-[rgba(17,17,16,0.1)] pt-12">
              <h2 className="font-editorial text-2xl text-[#111110]">
                Journal ({results.articles.length})
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {results.articles.map((art) => (
                  <Link key={art.id} to={`/journal/${art.slug}`} className="group flex gap-4 items-center">
                    <div className="h-24 w-32 shrink-0 overflow-hidden bg-[#EFECE6]">
                      <EditorialImage media={art.coverImage} className="h-full w-full" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#716D66]">{art.category}</p>
                      <h3 className="mt-1 font-editorial text-xl text-[#111110] group-hover:text-[#5C4738]">
                        {art.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
