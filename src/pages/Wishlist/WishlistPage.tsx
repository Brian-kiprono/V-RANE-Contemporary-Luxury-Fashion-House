import { Link } from 'react-router-dom';
import { ProductCard } from '../../components/product/ProductCard';
import { PRODUCTS } from '../../data/products';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useMaison } from '../../stores/MaisonContext';

export default function WishlistPage() {
  const { wishlistIds } = useMaison();

  usePageMeta({
    title: 'Saved Wishlist — VÉRANE',
    description: 'Review your saved VÉRANE silhouettes, coats, and leather goods.',
  });

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-14 lg:py-20">
      <header className="border-b border-[rgba(17,17,16,0.12)] pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">Private Selection</p>
        <h1 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#111110]">
          Saved Wishlist ({savedProducts.length})
        </h1>
      </header>

      {savedProducts.length === 0 ? (
        <div className="py-20 text-center max-w-md mx-auto">
          <h2 className="font-editorial text-3xl text-[#111110]">No Saved Pieces Yet</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A4843]">
            Select the heart icon on any garment or leather piece to curate your personal archive across sessions.
          </p>
          <Link
            to="/collections/autumn-winter-2026"
            className="mt-6 inline-flex h-11 items-center bg-[#111110] px-7 text-xs uppercase tracking-[0.16em] text-[#F9F8F6]"
          >
            Explore Autumn–Winter 2026
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
