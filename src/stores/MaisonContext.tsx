import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, DemoOrder, LocalClientProfile, Product, ProductColor } from '../types';
import type { SupportedCurrency } from '../utils/format';
import { readStorage, removeStorage, writeStorage } from '../utils/storage';

const STORAGE_KEYS = {
  cart: 'verane_bag_v1',
  wishlist: 'verane_wishlist_v1',
  profile: 'verane_client_profile_v1',
  orders: 'verane_demo_orders_v1',
  currency: 'verane_currency_v1',
};

interface MaisonContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  shippingFee: number;
  cartTotal: number;
  addToCart: (product: Product, color: ProductColor, size: string, quantity?: number) => void;
  updateCartQuantity: (itemKey: string, quantity: number) => void;
  removeFromCart: (itemKey: string) => void;
  clearCart: () => void;

  wishlistIds: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;

  currency: SupportedCurrency;
  setCurrency: (currency: SupportedCurrency) => void;

  profile: LocalClientProfile | null;
  saveProfile: (name: string, email: string) => void;
  signOutProfile: () => void;

  demoOrders: DemoOrder[];
  recordDemoOrder: (recipientName: string, city: string, country: string) => DemoOrder;

  isBagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;

  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  isSizeGuideOpen: boolean;
  openSizeGuide: () => void;
  closeSizeGuide: () => void;
}

const MaisonContext = createContext<MaisonContextValue | null>(null);

export function MaisonProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [profile, setProfile] = useState<LocalClientProfile | null>(() =>
    readStorage<LocalClientProfile | null>(STORAGE_KEYS.profile, null)
  );
  const [demoOrders, setDemoOrders] = useState<DemoOrder[]>(() =>
    readStorage<DemoOrder[]>(STORAGE_KEYS.orders, [])
  );
  const [currency, setCurrencyState] = useState<SupportedCurrency>(() =>
    readStorage<SupportedCurrency>(STORAGE_KEYS.currency, 'EUR')
  );

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.wishlist, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.orders, demoOrders);
  }, [demoOrders]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.currency, currency);
  }, [currency]);

  const addToCart = useCallback(
    (product: Product, color: ProductColor, size: string, quantity = 1) => {
      if (product.availability === 'Waitlist') return;
      const key = `${product.id}__${color.name}__${size}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: Math.min(item.quantity + quantity, 10) } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            reference: product.reference,
            price: product.price,
            color,
            size,
            quantity,
            image: product.images[0],
          },
        ];
      });
      setIsBagOpen(true);
    },
    []
  );

  const updateCartQuantity = useCallback((itemKey: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== itemKey));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === itemKey ? { ...item, quantity: Math.min(quantity, 10) } : item))
    );
  }, []);

  const removeFromCart = useCallback((itemKey: string) => {
    setCart((prev) => prev.filter((item) => item.key !== itemKey));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const setCurrency = useCallback((nextCurrency: SupportedCurrency) => {
    setCurrencyState(nextCurrency);
  }, []);

  const saveProfile = useCallback(
    (name: string, email: string) => {
      const next: LocalClientProfile = {
        name: name.trim(),
        email: email.trim(),
        preferredCurrency: currency,
        savedAt: new Date().toISOString(),
      };
      setProfile(next);
      writeStorage(STORAGE_KEYS.profile, next);
    },
    [currency]
  );

  const signOutProfile = useCallback(() => {
    setProfile(null);
    removeStorage(STORAGE_KEYS.profile);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  // Complimentary worldwide courier above €1,000
  const shippingFee = cartSubtotal === 0 || cartSubtotal >= 1000 ? 0 : 45;
  const cartTotal = cartSubtotal + shippingFee;

  const recordDemoOrder = useCallback(
    (recipientName: string, city: string, country: string): DemoOrder => {
      const order: DemoOrder = {
        id: `VR-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString(),
        items: [...cart],
        subtotal: cartSubtotal,
        shipping: shippingFee,
        total: cartTotal,
        recipientName,
        city,
        country,
        isDemo: true,
      };
      setDemoOrders((prev) => [order, ...prev]);
      setCart([]);
      return order;
    },
    [cart, cartSubtotal, shippingFee, cartTotal]
  );

  const value: MaisonContextValue = {
    cart,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    wishlistIds,
    isWishlisted,
    toggleWishlist,
    currency,
    setCurrency,
    profile,
    saveProfile,
    signOutProfile,
    demoOrders,
    recordDemoOrder,
    isBagOpen,
    openBag: () => setIsBagOpen(true),
    closeBag: () => setIsBagOpen(false),
    isSearchOpen,
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    quickViewProduct,
    openQuickView: (product) => setQuickViewProduct(product),
    closeQuickView: () => setQuickViewProduct(null),
    isSizeGuideOpen,
    openSizeGuide: () => setIsSizeGuideOpen(true),
    closeSizeGuide: () => setIsSizeGuideOpen(false),
  };

  return <MaisonContext.Provider value={value}>{children}</MaisonContext.Provider>;
}

export function useMaison(): MaisonContextValue {
  const ctx = useContext(MaisonContext);
  if (!ctx) {
    throw new Error('useMaison must be used inside MaisonProvider');
  }
  return ctx;
}
