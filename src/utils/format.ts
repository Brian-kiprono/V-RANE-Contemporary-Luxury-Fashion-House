import type { JournalArticle, Collection, Product } from '../types';

export type SupportedCurrency = 'EUR' | 'USD' | 'GBP';

const CURRENCY_RATES: Record<SupportedCurrency, { symbol: string; rate: number }> = {
  EUR: { symbol: '€', rate: 1 },
  USD: { symbol: '$', rate: 1.08 },
  GBP: { symbol: '£', rate: 0.85 },
};

export function formatPrice(amountEur: number, currency: SupportedCurrency = 'EUR'): string {
  const { symbol, rate } = CURRENCY_RATES[currency];
  const converted = Math.round(amountEur * rate);
  return `${symbol}${converted.toLocaleString('en-US')}`;
}

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

export interface ProductFilterCriteria {
  category: string;
  size: string;
  color: string;
  availability: string;
  maxPrice: number | null;
  sortBy: SortOption;
}

export function filterAndSortProducts(
  products: Product[],
  criteria: ProductFilterCriteria
): Product[] {
  const filtered = products.filter((product) => {
    if (criteria.category !== 'All' && product.category !== criteria.category) {
      return false;
    }
    if (criteria.size !== 'All' && !product.sizes.includes(criteria.size)) {
      return false;
    }
    if (
      criteria.color !== 'All' &&
      !product.colors.some((c) => c.name.toLowerCase() === criteria.color.toLowerCase())
    ) {
      return false;
    }
    if (criteria.availability !== 'All' && product.availability !== criteria.availability) {
      return false;
    }
    if (criteria.maxPrice !== null && product.price > criteria.maxPrice) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (criteria.sortBy) {
    case 'newest':
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
      break;
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }
  return sorted;
}

export interface SearchResultsBundle {
  products: Product[];
  collections: Collection[];
  articles: JournalArticle[];
}

export function searchCatalog(
  query: string,
  products: Product[],
  collections: Collection[],
  articles: JournalArticle[]
): SearchResultsBundle {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { products: [], collections: [], articles: [] };
  }

  return {
    products: products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.reference.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    ),
    collections: collections.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.season.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q)
    ),
    articles: articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q)
    ),
  };
}
