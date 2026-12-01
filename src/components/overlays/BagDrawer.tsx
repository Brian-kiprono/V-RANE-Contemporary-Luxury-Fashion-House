import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useMaison } from '../../stores/MaisonContext';
import { formatPrice } from '../../utils/format';
import { EditorialImage } from '../ui/EditorialImage';

export function BagDrawer() {
  const {
    isBagOpen,
    closeBag,
    cart,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    currency,
  } = useMaison();

  useEffect(() => {
    if (!isBagOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBag();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBagOpen, closeBag]);

  if (!isBagOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div
        className="fixed inset-0 bg-[#111110]/45 transition-opacity"
        onClick={closeBag}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F9F8F6] text-[#111110] shadow-2xl">
        <div className="flex h-16 items-center justify-between border-b border-[rgba(17,17,16,0.1)] px-6">
          <h2 className="font-editorial text-2xl">Shopping Bag ({cartCount})</h2>
          <button
            type="button"
            onClick={closeBag}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center hover:bg-[#EFECE6]"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 editorial-scroll">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-editorial text-2xl text-[#111110]">Your bag is empty</p>
              <p className="mt-2 max-w-xs text-sm text-[#716D66]">
                Explore the Autumn–Winter 2026 collection to select tailored silhouettes and leather objects.
              </p>
              <Link
                to="/collections/autumn-winter-2026"
                onClick={closeBag}
                className="mt-6 bg-[#111110] px-6 py-3 text-xs uppercase tracking-[0.16em] text-[#F9F8F6]"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[rgba(17,17,16,0.1)]">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                  <Link
                    to={`/products/${item.slug}`}
                    onClick={closeBag}
                    className="h-28 w-22 shrink-0 overflow-hidden bg-[#EFECE6]"
                  >
                    <EditorialImage media={item.image} className="h-full w-full" />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/products/${item.slug}`}
                          onClick={closeBag}
                          className="font-editorial text-lg leading-snug text-[#111110] hover:text-[#5C4738]"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-[#716D66] hover:text-[#111110]"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#716D66]">
                        {item.color.name} · Size {item.size}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center border border-[rgba(17,17,16,0.2)]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center hover:bg-[#EFECE6]"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                        <span className="w-8 text-center tabular-nums text-xs">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center hover:bg-[#EFECE6]"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      </div>

                      <span className="tabular-nums text-sm font-medium">
                        {formatPrice(item.price * item.quantity, currency)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[rgba(17,17,16,0.12)] bg-[#EFECE6]/60 px-6 py-6 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#4A4843]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPrice(cartSubtotal, currency)}</span>
              </div>
              <div className="flex justify-between text-[#4A4843]">
                <span>Worldwide Courier</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee, currency)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[rgba(17,17,16,0.1)] pt-2 font-medium text-[#111110]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatPrice(cartTotal, currency)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Link
                to="/bag"
                onClick={closeBag}
                className="flex h-12 w-full items-center justify-center bg-[#111110] text-xs uppercase tracking-[0.16em] text-[#F9F8F6] transition-colors hover:bg-[#33312E]"
              >
                Review Bag &amp; Demo Checkout
              </Link>
              <button
                type="button"
                onClick={closeBag}
                className="flex h-10 w-full items-center justify-center text-xs uppercase tracking-[0.16em] text-[#4A4843] hover:text-[#111110]"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
