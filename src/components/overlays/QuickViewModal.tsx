import { Heart, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMaison } from '../../stores/MaisonContext';
import { formatPrice } from '../../utils/format';
import { EditorialImage } from '../ui/EditorialImage';

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    currency,
    isWishlisted,
    toggleWishlist,
    openSizeGuide,
  } = useMaison();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!quickViewProduct) return;
    setSelectedColorIdx(0);
    setSelectedSize(quickViewProduct.sizes.length === 1 ? quickViewProduct.sizes[0] : '');
    setError('');

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const isWaitlist = quickViewProduct.availability === 'Waitlist';
  const saved = isWishlisted(quickViewProduct.id);
  const selectedColor = quickViewProduct.colors[selectedColorIdx] ?? quickViewProduct.colors[0];

  const handleAdd = () => {
    if (isWaitlist) return;
    if (!selectedSize) {
      setError('Please select a size before adding to bag.');
      return;
    }
    setError('');
    addToCart(quickViewProduct, selectedColor, selectedSize, 1);
    closeQuickView();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${quickViewProduct.name}`}
    >
      <div
        className="fixed inset-0 bg-[#111110]/55"
        onClick={closeQuickView}
        aria-hidden="true"
      />

      <div className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-[#F9F8F6] md:grid-cols-2 shadow-2xl">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center bg-[#F9F8F6]/90 text-[#111110] hover:bg-[#111110] hover:text-[#F9F8F6]"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <div className="aspect-[3/4] w-full bg-[#EFECE6] md:h-full">
          <EditorialImage media={quickViewProduct.images[0]} className="h-full w-full" />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#716D66]">
              <span>{quickViewProduct.category}</span>
              <span>·</span>
              <span className="font-mono">{quickViewProduct.reference}</span>
            </div>

            <h2 className="mt-2 font-editorial text-3xl text-[#111110]">
              {quickViewProduct.name}
            </h2>

            <p className="mt-2 tabular-nums text-lg font-medium text-[#111110]">
              {formatPrice(quickViewProduct.price, currency)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#4A4843]">
              {quickViewProduct.shortDescription}
            </p>

            {/* Color selector */}
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#716D66]">
                Color: <span className="text-[#111110]">{selectedColor.name}</span>
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                {quickViewProduct.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Select color ${color.name}`}
                    className={`h-7 w-7 border transition-all ${
                      idx === selectedColorIdx
                        ? 'border-[#111110] ring-1 ring-[#111110] ring-offset-2'
                        : 'border-[rgba(17,17,16,0.2)]'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.14em] text-[#716D66]">Size</span>
                <button
                  type="button"
                  onClick={openSizeGuide}
                  className="text-xs text-[#4A4843] underline underline-offset-4 hover:text-[#111110]"
                >
                  Size Guide
                </button>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {quickViewProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setError('');
                    }}
                    className={`min-w-[44px] h-10 px-3 text-xs tabular-nums border transition-colors ${
                      selectedSize === size
                        ? 'border-[#111110] bg-[#111110] text-[#F9F8F6]'
                        : 'border-[rgba(17,17,16,0.2)] text-[#111110] hover:border-[#111110]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {error && (
                <p role="alert" className="mt-2 text-xs text-[#9A3412]">
                  {error}
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex gap-2">
              <button
                type="button"
                disabled={isWaitlist}
                onClick={handleAdd}
                className="h-12 flex-1 bg-[#111110] text-xs uppercase tracking-[0.16em] text-[#F9F8F6] transition-colors hover:bg-[#33312E] disabled:bg-[#716D66] disabled:cursor-not-allowed"
              >
                {isWaitlist ? 'Archive Waitlist Only' : 'Add to Bag'}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                className="flex h-12 w-12 items-center justify-center border border-[rgba(17,17,16,0.2)] hover:border-[#111110]"
              >
                <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} strokeWidth={1.5} />
              </button>
            </div>

            <Link
              to={`/products/${quickViewProduct.slug}`}
              onClick={closeQuickView}
              className="flex h-10 w-full items-center justify-center text-xs uppercase tracking-[0.16em] text-[#4A4843] underline underline-offset-4 hover:text-[#111110]"
            >
              Inspect Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
