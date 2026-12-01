import { ArrowRight, Search, X } from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { COLLECTIONS } from '../../data/collections';
import { JOURNAL_ARTICLES } from '../../data/editorials';
import { PRODUCTS } from '../../data/products';
import { useMaison } from '../../stores/MaisonContext';
import { formatPrice, searchCatalog } from '../../utils/format';
import { EditorialImage } from '../ui/EditorialImage';

const SUGGESTED_TERMS = ['Overcoat', 'Obsidian', 'Cashmere', 'Calfskin', 'Silk', 'Atelier'];

export function SearchOverlay() {
  const { isSearchOpen, closeSearch, currency } = useMaison();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(
    () => searchCatalog(query, PRODUCTS, COLLECTIONS, JOURNAL_ARTICLES),
    [query]
  );

  if (!isSearchOpen) return null;

  const hasResults =
    results.products.length > 0 ||
    results.collections.length > 0 ||
    results.articles.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    closeSearch();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#F9F8F6]/98 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Search VÉRANE"
    >
      <div className="mx-auto flex h-20 w-full max-w-[1200px] items-center justify-between px-5 sm:px-8 border-b border-[rgba(17,17,16,0.1)]">
        <span className="font-editorial text-xl tracking-[0.2em] text-[#111110]">SEARCH</span>
        <button
          type="button"
          onClick={closeSearch}
          aria-label="Close search"
          className="flex h-11 w-11 items-center justify-center text-[#111110] hover:bg-[#EFECE6]"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="mx-auto w-full max-w-[1200px] flex-1 overflow-y-auto px-5 sm:px-8 py-10">
        <form onSubmit={handleSubmit} className="flex items-center gap-4 border-b border-[#111110] pb-4">
          <Search className="h-5 w-5 shrink-0 text-[#716D66]" strokeWidth={1.5} />
          <label htmlFor="global-search-input" className="sr-only">
            Search garments, collections, and journal essays
          </label>
          <input
            id="global-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search coats, tailoring, leather goods, or essays..."
            className="w-full bg-transparent font-editorial text-2xl sm:text-4xl text-[#111110] placeholder:text-[#716D66]/70 focus:outline-none"
          />
          {query.trim() && (
            <button
              type="submit"
              className="flex h-10 items-center gap-2 bg-[#111110] px-5 text-xs uppercase tracking-[0.16em] text-[#F9F8F6] whitespace-nowrap shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          )}
        </form>

        {!query.trim() ? (
          <div className="mt-10">
            <p className="text-xs uppercase tracking-[0.16em] text-[#716D66]">
              Curated Inquiries
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {SUGGESTED_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="border border-[rgba(17,17,16,0.2)] px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#111110] transition-colors hover:bg-[#111110] hover:text-[#F9F8F6]"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : !hasResults ? (
          <div className="mt-12 max-w-lg">
            <h3 className="font-editorial text-2xl text-[#111110]">
              No pieces or essays match &ldquo;{query}&rdquo;
            </h3>
            <p className="mt-2 text-sm text-[#4A4843]">
              Try searching by material (wool, cashmere, silk, calfskin), garment type (overcoat, blazer, tote), or explore our seasonal collections.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between border-b border-[rgba(17,17,16,0.1)] pb-3">
                <h3 className="text-xs uppercase tracking-[0.16em] text-[#716D66]">
                  Pieces ({results.products.length})
                </h3>
              </div>
              {results.products.length === 0 ? (
                <p className="mt-4 text-sm text-[#716D66]">No matching pieces.</p>
              ) : (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {results.products.slice(0, 6).map((product) => (
                    <Link
                      key={product.id}
                      to={`/products/${product.slug}`}
                      onClick={closeSearch}
                      className="group flex items-center gap-4 border-b border-[rgba(17,17,16,0.06)] pb-4"
                    >
                      <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#EFECE6]">
                        <EditorialImage media={product.images[0]} className="h-full w-full" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#716D66]">
                          {product.category}
                        </p>
                        <p className="mt-0.5 font-editorial text-lg text-[#111110] group-hover:text-[#5C4738] truncate">
                          {product.name}
                        </p>
                        <p className="mt-1 tabular-nums text-xs text-[#4A4843]">
                          {formatPrice(product.price, currency)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-8">
              <div>
                <h3 className="border-b border-[rgba(17,17,16,0.1)] pb-3 text-xs uppercase tracking-[0.16em] text-[#716D66]">
                  Collections ({results.collections.length})
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {results.collections.map((col) => (
                    <li key={col.id}>
                      <Link
                        to={`/collections/${col.slug}`}
                        onClick={closeSearch}
                        className="font-editorial text-xl text-[#111110] hover:text-[#5C4738]"
                      >
                        {col.name}
                      </Link>
                    </li>
                  ))}
                  {results.collections.length === 0 && (
                    <li className="text-sm text-[#716D66]">No matching collections.</li>
                  )}
                </ul>
              </div>

              <div>
                <h3 className="border-b border-[rgba(17,17,16,0.1)] pb-3 text-xs uppercase tracking-[0.16em] text-[#716D66]">
                  Journal ({results.articles.length})
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {results.articles.map((art) => (
                    <li key={art.id}>
                      <Link
                        to={`/journal/${art.slug}`}
                        onClick={closeSearch}
                        className="font-editorial text-lg text-[#111110] hover:text-[#5C4738]"
                      >
                        {art.title}
                      </Link>
                      <p className="text-xs text-[#716D66]">{art.category} · {art.readTime}</p>
                    </li>
                  ))}
                  {results.articles.length === 0 && (
                    <li className="text-sm text-[#716D66]">No matching essays.</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
