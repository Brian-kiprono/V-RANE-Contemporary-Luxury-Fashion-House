export interface NavLinkItem {
  label: string;
  to: string;
  megaMenuKey?: 'collections' | 'women' | 'men';
}

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: 'Collections', to: '/collections', megaMenuKey: 'collections' },
  { label: 'Women', to: '/collections/womens-ready-to-wear', megaMenuKey: 'women' },
  { label: 'Men', to: '/collections/mens-ready-to-wear', megaMenuKey: 'men' },
  { label: 'Lookbook', to: '/lookbook' },
  { label: 'Maison', to: '/maison' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Collections',
    links: [
      { label: 'Autumn–Winter 2026', to: '/collections/autumn-winter-2026' },
      { label: "Women's Ready-to-Wear", to: '/collections/womens-ready-to-wear' },
      { label: "Men's Ready-to-Wear", to: '/collections/mens-ready-to-wear' },
      { label: 'Leather Goods & Accessories', to: '/collections/accessories' },
      { label: 'Atelier Editions', to: '/collections/atelier-editions' },
    ],
  },
  {
    title: 'The Maison',
    links: [
      { label: 'Philosophy & Ateliers', to: '/maison' },
      { label: 'Seasonal Lookbook', to: '/lookbook' },
      { label: 'Editorial Journal', to: '/journal' },
      { label: 'Client Account', to: '/account' },
      { label: 'Saved Wishlist', to: '/wishlist' },
    ],
  },
  {
    title: 'Client Services',
    links: [
      { label: 'Contact Atelier', to: '/contact' },
      { label: 'Shipping & Returns', to: '/shipping-returns' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms & Conditions', to: '/terms' },
    ],
  },
];
