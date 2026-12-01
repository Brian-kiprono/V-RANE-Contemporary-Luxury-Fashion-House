import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BRAND_INFO } from '../../data/brand';
import { COLLECTIONS } from '../../data/collections';
import { PRIMARY_NAV_LINKS } from '../../data/navigation';
import { PRODUCTS } from '../../data/products';
import { useMaison } from '../../stores/MaisonContext';
import { formatPrice } from '../../utils/format';
import { EditorialImage } from '../ui/EditorialImage';

export function Header() {
  const { cartCount, openBag, openSearch, currency, wishlistIds } = useMaison();
  const location = useLocation();
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [activeMega, setActiveMega] = useState<'collections' | 'women' | 'men' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMega(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const megaFeaturedProducts =
    activeMega === 'women'
      ? PRODUCTS.filter((p) => p.department === 'women').slice(0, 2)
      : activeMega === 'men'
        ? PRODUCTS.filter((p) => p.department === 'men').slice(0, 2)
        : PRODUCTS.filter((p) => p.featured).slice(0, 2);

  const megaCollection =
    activeMega === 'women'
      ? COLLECTIONS.find((c) => c.slug === 'womens-ready-to-wear')
      : activeMega === 'men'
        ? COLLECTIONS.find((c) => c.slug === 'mens-ready-to-wear')
        : COLLECTIONS.find((c) => c.slug === 'autumn-winter-2026');

  return (
    <header
      className="sticky top-0 z-40 w-full bg-[#FCFCFA]/96 border-b border-[rgba(17,17,16,0.08)]"
      onMouseLeave={() => setActiveMega(null)}
    >
      {showAnnouncement && (
        <div className="flex h-8 items-center justify-between border-b border-[rgba(17,17,16,0.06)] bg-[#F4F2EE] px-4 sm:px-8 text-[11px] tracking-[0.12em] text-[#4A4843]">
          <span className="truncate">{BRAND_INFO.announcement}</span>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center text-[#716D66] hover:text-[#111110]"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      )}

      {/* Three-Zone Top Bar */}
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-11 w-11 items-center justify-center lg:hidden text-[#111110]"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <Link
            to="/"
            className="font-editorial text-2xl sm:text-[26px] font-medium tracking-[0.22em] text-[#111110] whitespace-nowrap shrink-0"
          >
            VÉRANE
          </Link>
        </div>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {PRIMARY_NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onMouseEnter={() => setActiveMega(item.megaMenuKey ?? null)}
              onFocus={() => setActiveMega(item.megaMenuKey ?? null)}
              className="editorial-link text-xs uppercase tracking-[0.16em] text-[#111110] whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search catalog and editorial"
            className="flex h-10 items-center gap-2 px-2 text-xs uppercase tracking-[0.14em] text-[#111110] transition-colors hover:text-[#5C4738] whitespace-nowrap shrink-0"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">Search</span>
          </button>

          <Link
            to="/account"
            aria-label={`Account and saved wishlist (${wishlistIds.length} saved)`}
            className="hidden sm:flex h-10 items-center gap-2 px-2 text-xs uppercase tracking-[0.14em] text-[#111110] transition-colors hover:text-[#5C4738] whitespace-nowrap shrink-0"
          >
            <User className="h-4 w-4" strokeWidth={1.5} />
            <span>Account</span>
          </Link>

          <button
            type="button"
            onClick={openBag}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="flex h-10 items-center gap-2 border border-[rgba(17,17,16,0.16)] bg-white px-3.5 text-xs uppercase tracking-[0.14em] text-[#111110] transition-colors hover:border-[#111110] hover:bg-[#111110] hover:text-[#FCFCFA] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      {activeMega && megaCollection && (
        <div
          className="hidden lg:block border-t border-[rgba(17,17,16,0.08)] bg-[#FCFCFA] shadow-sm"
          role="region"
          aria-label="Collection submenu"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-8 py-10">
            <div className="col-span-3 flex flex-col justify-between border-r border-[rgba(17,17,16,0.08)] pr-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#716D66]">
                  Explore Chapters
                </p>
                <ul className="mt-4 flex flex-col gap-3 text-sm">
                  <li>
                    <Link to="/collections/autumn-winter-2026" className="editorial-link text-[#111110]">
                      Autumn–Winter 2026: Form &amp; Void
                    </Link>
                  </li>
                  <li>
                    <Link to="/collections/womens-ready-to-wear" className="editorial-link text-[#111110]">
                      Women&apos;s Ready-to-Wear
                    </Link>
                  </li>
                  <li>
                    <Link to="/collections/mens-ready-to-wear" className="editorial-link text-[#111110]">
                      Men&apos;s Ready-to-Wear
                    </Link>
                  </li>
                  <li>
                    <Link to="/collections/accessories" className="editorial-link text-[#111110]">
                      Leather Goods &amp; Accessories
                    </Link>
                  </li>
                  <li>
                    <Link to="/collections/atelier-editions" className="editorial-link text-[#111110]">
                      Atelier Numbered Editions
                    </Link>
                  </li>
                  <li>
                    <Link to="/journal" className="editorial-link text-[#5C4738]">
                      The Editorial Journal
                    </Link>
                  </li>
                </ul>
              </div>
              <Link
                to="/collections"
                className="mt-6 text-xs uppercase tracking-[0.16em] text-[#111110] underline underline-offset-4"
              >
                View All Collections
              </Link>
            </div>

            <div className="col-span-4">
              <Link to={`/collections/${megaCollection.slug}`} className="group block">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F2EE]">
                  <EditorialImage
                    media={megaCollection.heroImage}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[#716D66]">
                  {megaCollection.season}
                </p>
                <h3 className="mt-1 font-editorial text-2xl text-[#111110]">{megaCollection.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4A4843]">{megaCollection.subtitle}</p>
              </Link>
            </div>

            <div className="col-span-5 grid grid-cols-2 gap-6">
              {megaFeaturedProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.slug}`}
                  className="group flex flex-col"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#F4F2EE]">
                    <EditorialImage
                      media={product.images[1] ?? product.images[0]}
                      className="h-full w-full"
                    />
                  </div>
                  <span className="mt-2.5 text-[11px] uppercase tracking-[0.14em] text-[#716D66]">
                    {product.category}
                  </span>
                  <span className="mt-0.5 font-editorial text-lg text-[#111110]">
                    {product.name}
                  </span>
                  <span className="mt-0.5 tabular-nums text-xs text-[#4A4843]">
                    {formatPrice(product.price, currency)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#FCFCFA] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex h-16 items-center justify-between border-b border-[rgba(17,17,16,0.08)] px-5">
            <span className="font-editorial text-2xl tracking-[0.22em] text-[#111110]">VÉRANE</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center text-[#111110]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-8">
            <ul className="flex flex-col divide-y divide-[rgba(17,17,16,0.07)]">
              {[
                { label: 'Autumn–Winter 2026', to: '/collections/autumn-winter-2026' },
                { label: 'All Collections', to: '/collections' },
                { label: "Women's Ready-to-Wear", to: '/collections/womens-ready-to-wear' },
                { label: "Men's Ready-to-Wear", to: '/collections/mens-ready-to-wear' },
                { label: 'Leather Goods & Accessories', to: '/collections/accessories' },
                { label: 'Seasonal Lookbook', to: '/lookbook' },
                { label: 'The Maison', to: '/maison' },
                { label: 'Editorial Journal', to: '/journal' },
                { label: `Wishlist (${wishlistIds.length})`, to: '/wishlist' },
                { label: 'Account', to: '/account' },
                { label: 'Contact Atelier', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="flex min-h-[48px] items-center justify-between py-3 font-editorial text-2xl text-[#111110]"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-sans uppercase tracking-[0.16em] text-[#716D66]">
                      View
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-[rgba(17,17,16,0.08)] px-6 py-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openSearch();
              }}
              className="flex h-11 flex-1 items-center justify-center gap-2 border border-[#111110] text-xs uppercase tracking-[0.16em]"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
              <span>Search</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openBag();
              }}
              className="flex h-11 flex-1 items-center justify-center gap-2 bg-[#111110] text-xs uppercase tracking-[0.16em] text-[#FCFCFA]"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
              <span>Bag ({cartCount})</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
