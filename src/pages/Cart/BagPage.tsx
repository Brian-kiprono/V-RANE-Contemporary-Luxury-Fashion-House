import { Minus, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useMaison } from '../../stores/MaisonContext';
import type { DemoOrder } from '../../types';
import { formatPrice } from '../../utils/format';

const demoCheckoutSchema = z.object({
  recipientName: z.string().trim().min(2, 'Please enter recipient full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  city: z.string().trim().min(2, 'Please enter destination city.'),
  country: z.string().trim().min(2, 'Please enter destination country.'),
});

export default function BagPage() {
  const {
    cart,
    cartSubtotal,
    shippingFee,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    currency,
    recordDemoOrder,
    profile,
  } = useMaison();

  const [recipientName, setRecipientName] = useState(profile?.name ?? '');
  const [email, setEmail] = useState(profile?.email ?? '');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState('');
  const [completedDemoOrder, setCompletedDemoOrder] = useState<DemoOrder | null>(null);

  usePageMeta({
    title: 'Shopping Bag — VÉRANE',
    description: 'Review your selected VÉRANE pieces and preview the demonstration checkout summary.',
  });

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = demoCheckoutSchema.safeParse({ recipientName, email, city, country });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please review checkout details.');
      return;
    }
    setError('');
    const order = recordDemoOrder(parsed.data.recipientName, parsed.data.city, parsed.data.country);
    setCompletedDemoOrder(order);
  };

  if (completedDemoOrder) {
    return (
      <div className="mx-auto max-w-3xl px-5 sm:px-8 py-16 lg:py-24">
        <div className="border border-[rgba(17,17,16,0.16)] bg-[#EFECE6]/55 p-8 sm:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#5C4738]">
            Demonstration Order Preview · No Payment Processed
          </p>
          <h1 className="mt-3 font-editorial text-4xl text-[#111110]">
            Reference {completedDemoOrder.id}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4A4843]">
            This static storefront operates in demonstration mode without a live payment gateway. No financial transaction was executed and no payment credentials were collected.
          </p>

          <div className="mt-8 border-t border-[rgba(17,17,16,0.12)] pt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#716D66]">Recipient</span>
              <span>{completedDemoOrder.recipientName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#716D66]">Destination</span>
              <span>{completedDemoOrder.city}, {completedDemoOrder.country}</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Demo Total</span>
              <span className="tabular-nums">{formatPrice(completedDemoOrder.total, currency)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/collections"
              className="inline-flex h-11 items-center bg-[#111110] px-6 text-xs uppercase tracking-[0.16em] text-[#F9F8F6]"
            >
              Return to Collections
            </Link>
            <Link
              to="/account"
              className="inline-flex h-11 items-center border border-[#111110] px-6 text-xs uppercase tracking-[0.16em]"
            >
              View Local Order Log
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-14 lg:py-20">
      <header className="border-b border-[rgba(17,17,16,0.12)] pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">Client Selection</p>
        <h1 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#111110]">Shopping Bag</h1>
      </header>

      {cart.length === 0 ? (
        <div className="py-20 text-center max-w-md mx-auto">
          <h2 className="font-editorial text-3xl text-[#111110]">Your Shopping Bag is Empty</h2>
          <p className="mt-3 text-sm text-[#4A4843]">
            Explore our ready-to-wear and leather goods chapters to assemble your selection.
          </p>
          <Link
            to="/collections"
            className="mt-6 inline-flex h-11 items-center bg-[#111110] px-7 text-xs uppercase tracking-[0.16em] text-[#F9F8F6]"
          >
            Browse Collections
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Bag Items */}
          <div className="lg:col-span-7 divide-y divide-[rgba(17,17,16,0.12)]">
            {cart.map((item) => (
              <div key={item.key} className="flex gap-5 py-6 first:pt-0">
                <Link
                  to={`/products/${item.slug}`}
                  className="h-36 w-28 shrink-0 overflow-hidden bg-[#EFECE6]"
                >
                  <EditorialImage media={item.image} className="h-full w-full" />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <Link
                        to={`/products/${item.slug}`}
                        className="font-editorial text-2xl text-[#111110] hover:text-[#5C4738]"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-[#716D66] hover:text-[#111110]"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#716D66]">{item.reference}</p>
                    <p className="mt-1 text-sm text-[#4A4843]">
                      {item.color.name} · Size {item.size}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center border border-[rgba(17,17,16,0.2)]">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-9 w-9 items-center justify-center hover:bg-[#EFECE6]"
                      >
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                      <span className="w-9 text-center tabular-nums text-xs">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="flex h-9 w-9 items-center justify-center hover:bg-[#EFECE6]"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                    </div>

                    <span className="tabular-nums text-base font-medium text-[#111110]">
                      {formatPrice(item.price * item.quantity, currency)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary & Demonstration Checkout */}
          <div className="lg:col-span-5">
            <div className="border border-[rgba(17,17,16,0.12)] bg-[#EFECE6]/55 p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-editorial text-2xl text-[#111110]">Order Summary</h2>
                <p className="mt-1 text-xs text-[#5C4738]">
                  Demonstration checkout — no card details collected or live charges processed.
                </p>
              </div>

              <div className="space-y-2.5 border-y border-[rgba(17,17,16,0.1)] py-4 text-sm">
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
                <div className="flex justify-between pt-2 text-base font-medium text-[#111110]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatPrice(cartTotal, currency)}</span>
                </div>
              </div>

              <form onSubmit={handleDemoSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="demo-name" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                    Recipient Name
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Claire Moreau"
                    className="mt-1.5 h-11 w-full border border-[rgba(17,17,16,0.22)] bg-[#F9F8F6] px-3.5 text-sm focus:border-[#111110] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="demo-email" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                    Confirmation Email
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="claire@example.com"
                    className="mt-1.5 h-11 w-full border border-[rgba(17,17,16,0.22)] bg-[#F9F8F6] px-3.5 text-sm focus:border-[#111110] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="demo-city" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                      City
                    </label>
                    <input
                      id="demo-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Paris"
                      className="mt-1.5 h-11 w-full border border-[rgba(17,17,16,0.22)] bg-[#F9F8F6] px-3.5 text-sm focus:border-[#111110] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-country" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                      Country
                    </label>
                    <input
                      id="demo-country"
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="France"
                      className="mt-1.5 h-11 w-full border border-[rgba(17,17,16,0.22)] bg-[#F9F8F6] px-3.5 text-sm focus:border-[#111110] focus:outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#9A3412]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="h-12 w-full bg-[#111110] text-xs uppercase tracking-[0.18em] text-[#F9F8F6] transition-colors hover:bg-[#33312E]"
                >
                  Generate Demo Order Summary
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
