import { Eye, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMaison } from '../../stores/MaisonContext';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/format';
import { EditorialImage } from '../ui/EditorialImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { currency, isWishlisted, toggleWishlist, openQuickView } = useMaison();
  const saved = isWishlisted(product.id);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] ?? null;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4F2EE]">
        <Link
          to={`/products/${product.slug}`}
          className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
          aria-label={`View ${product.name}`}
        >
          <EditorialImage
            media={primaryImage}
            className="h-full w-full"
            imgClassName="group-hover:scale-[1.03]"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
          {secondaryImage && (
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <EditorialImage
                media={secondaryImage}
                className="h-full w-full"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
          )}
        </Link>

        {/* Action controls revealed cleanly on hover / accessible on touch */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={saved}
            className="flex h-10 w-10 items-center justify-center bg-[#FCFCFA]/90 text-[#111110] transition-colors hover:bg-[#111110] hover:text-[#FCFCFA] focus-visible:outline-2 focus-visible:outline-[#111110]"
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-10 w-10 items-center justify-center bg-[#FCFCFA]/90 text-[#111110] opacity-100 transition-opacity duration-200 hover:bg-[#111110] hover:text-[#FCFCFA] lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-[#111110]"
          >
            <Eye className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#716D66]">
          <span className="uppercase tracking-[0.14em]">{product.category}</span>
          {product.availability !== 'In Stock' && (
            <span className="font-mono text-[11px] text-[#5C4738]">{product.availability}</span>
          )}
        </div>

        <Link
          to={`/products/${product.slug}`}
          className="font-editorial text-xl leading-snug text-[#111110] transition-colors hover:text-[#5C4738]"
        >
          {product.name}
        </Link>

        <div className="mt-1 flex items-center justify-between gap-3">
          <span className="tabular-nums text-sm font-medium text-[#111110]">
            {formatPrice(product.price, currency)}
          </span>
          <div className="flex items-center gap-1.5" aria-label={`Available colors: ${product.colors.map((c) => c.name).join(', ')}`}>
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="h-3 w-3 border border-[rgba(17,17,16,0.22)]"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
