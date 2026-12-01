import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { PRODUCTS } from '../../data/products';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useMaison } from '../../stores/MaisonContext';
import { formatPrice, type SupportedCurrency } from '../../utils/format';

const profileSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
});

export default function AccountPage() {
  const {
    profile,
    saveProfile,
    signOutProfile,
    wishlistIds,
    demoOrders,
    currency,
    setCurrency,
  } = useMaison();

  const [name, setName] = useState(profile?.name ?? '');
  const [email, setEmail] = useState(profile?.email ?? '');
  const [error, setError] = useState('');

  usePageMeta({
    title: 'Client Account — VÉRANE',
    description: 'Manage your local guest preferences, currency selection, saved wishlist, and demonstration order summaries.',
  });

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = profileSchema.safeParse({ name, email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please verify your details.');
      return;
    }
    setError('');
    saveProfile(parsed.data.name, parsed.data.email);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-14 lg:py-20">
      <header className="border-b border-[rgba(17,17,16,0.12)] pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">
          Guest Session · Local Browser Storage
        </p>
        <h1 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#111110]">Client Account</h1>
        <p className="mt-3 max-w-2xl text-sm text-[#4A4843]">
          Browsing, bag persistence, and wishlist curation operate in guest mode within your browser. Connect an authentication provider (such as Firebase Auth) when deploying live customer accounts.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Local Profile Form */}
        <section className="lg:col-span-5 border border-[rgba(17,17,16,0.12)] bg-[#EFECE6]/45 p-6 sm:p-8">
          {profile ? (
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#716D66]">Active Local Profile</p>
                <h2 className="mt-2 font-editorial text-3xl text-[#111110]">{profile.name}</h2>
                <p className="mt-1 text-sm text-[#4A4843]">{profile.email}</p>
              </div>

              <div>
                <label htmlFor="account-currency" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                  Preferred Currency
                </label>
                <select
                  id="account-currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
                  className="mt-2 h-11 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3 text-sm"
                >
                  <option value="EUR">EUR (€)</option>
                  <option value="USD">USD ($)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>

              <button
                type="button"
                onClick={signOutProfile}
                className="h-11 w-full border border-[#111110] text-xs uppercase tracking-[0.16em] text-[#111110] hover:bg-[#111110] hover:text-[#F9F8F6]"
              >
                Clear Local Profile
              </button>
            </div>
          ) : (
            <form onSubmit={handleSave} noValidate className="space-y-4">
              <h2 className="font-editorial text-2xl text-[#111110]">Create Local Guest Profile</h2>
              <p className="text-xs text-[#716D66]">
                Pre-fills demonstration checkout details on this device only. No password or sensitive data is stored.
              </p>

              <div>
                <label htmlFor="profile-name" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                  Full Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Claire Moreau"
                  className="mt-1.5 h-11 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="profile-email" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                  Email Address
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="claire@example.com"
                  className="mt-1.5 h-11 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3.5 text-sm"
                />
              </div>

              {error && <p role="alert" className="text-xs text-[#9A3412]">{error}</p>}

              <button
                type="submit"
                className="h-11 w-full bg-[#111110] text-xs uppercase tracking-[0.16em] text-[#F9F8F6] hover:bg-[#33312E]"
              >
                Save Guest Profile
              </button>
            </form>
          )}
        </section>

        {/* Wishlist & Demo Orders */}
        <section className="lg:col-span-7 space-y-10">
          <div>
            <div className="flex items-center justify-between border-b border-[rgba(17,17,16,0.12)] pb-3">
              <h2 className="font-editorial text-2xl text-[#111110]">
                Saved Wishlist ({savedProducts.length})
              </h2>
              <Link to="/wishlist" className="text-xs uppercase tracking-[0.14em] underline underline-offset-4">
                Open Wishlist
              </Link>
            </div>
            {savedProducts.length === 0 ? (
              <p className="mt-4 text-sm text-[#716D66]">No saved pieces in this session.</p>
            ) : (
              <ul className="mt-4 divide-y divide-[rgba(17,17,16,0.08)]">
                {savedProducts.map((p) => (
                  <li key={p.id} className="flex items-center justify-between py-3">
                    <Link to={`/products/${p.slug}`} className="font-editorial text-xl hover:text-[#5C4738]">
                      {p.name}
                    </Link>
                    <span className="tabular-nums text-sm">{formatPrice(p.price, currency)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <div className="border-b border-[rgba(17,17,16,0.12)] pb-3">
              <h2 className="font-editorial text-2xl text-[#111110]">
                Demonstration Order Previews ({demoOrders.length})
              </h2>
            </div>
            {demoOrders.length === 0 ? (
              <p className="mt-4 text-sm text-[#716D66]">No demonstration orders recorded yet.</p>
            ) : (
              <ul className="mt-4 space-y-4">
                {demoOrders.map((order) => (
                  <li
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-4 border border-[rgba(17,17,16,0.12)] p-4 text-sm"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#111110]">{order.id}</p>
                      <p className="text-xs text-[#716D66]">
                        {order.recipientName} · {order.city}, {order.country}
                      </p>
                    </div>
                    <span className="tabular-nums font-medium">
                      {formatPrice(order.total, currency)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
