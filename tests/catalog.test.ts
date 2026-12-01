import assert from 'node:assert/strict';
import test from 'node:test';
import { COLLECTIONS } from '../src/data/collections.ts';
import { JOURNAL_ARTICLES, LOOKBOOK_PLATES } from '../src/data/editorials.ts';
import { PRODUCTS } from '../src/data/products.ts';
import { filterAndSortProducts, formatPrice, searchCatalog } from '../src/utils/format.ts';

test('catalog contains rich product assortment with unique slugs, unique primary WebP images, and positive pricing', () => {
  assert.ok(PRODUCTS.length >= 10);
  const slugs = new Set(PRODUCTS.map((p) => p.slug));
  assert.equal(slugs.size, PRODUCTS.length);

  const primaryImages = new Set(PRODUCTS.map((p) => p.images[0]?.src));
  assert.equal(primaryImages.size, PRODUCTS.length);

  for (const product of PRODUCTS) {
    assert.ok(product.price > 0);
    assert.ok(product.images.length >= 2);
    for (const img of product.images) {
      assert.ok(img.src.endsWith('.webp'), `Expected .webp photo for ${product.slug}, got "${img.src}"`);
    }
  }
});

test('collections, journal essays, and lookbook plates use non-empty WebP photographic assets', () => {
  for (const col of COLLECTIONS) {
    assert.ok(col.heroImage.src.endsWith('.webp'));
    assert.ok(col.secondaryImage.src.endsWith('.webp'));
  }
  for (const article of JOURNAL_ARTICLES) {
    assert.ok(article.coverImage.src.endsWith('.webp'));
    assert.ok(article.secondaryImage.src.endsWith('.webp'));
  }
  for (const plate of LOOKBOOK_PLATES) {
    assert.ok(plate.image.src.endsWith('.webp'));
  }
});

test('filterAndSortProducts filters by category and sorts by price ascending', () => {
  const result = filterAndSortProducts(PRODUCTS, {
    category: 'Outerwear',
    size: 'All',
    color: 'All',
    availability: 'All',
    maxPrice: null,
    sortBy: 'price-asc',
  });
  assert.ok(result.length >= 2);
  assert.ok(result.every((p) => p.category === 'Outerwear'));
  for (let i = 1; i < result.length; i++) {
    assert.ok(result[i].price >= result[i - 1].price);
  }
});

test('searchCatalog returns matching products, collections, and journal essays', () => {
  const res = searchCatalog('cashmere', PRODUCTS, COLLECTIONS, JOURNAL_ARTICLES);
  assert.ok(res.products.some((p) => p.slug === 'charcoal-cashmere-trench'));
  const empty = searchCatalog('   ', PRODUCTS, COLLECTIONS, JOURNAL_ARTICLES);
  assert.equal(empty.products.length, 0);
});

test('formatPrice formats EUR, USD, and GBP accurately', () => {
  assert.equal(formatPrice(2000, 'EUR'), '€2,000');
  assert.equal(formatPrice(1000, 'USD'), '$1,080');
  assert.equal(formatPrice(1000, 'GBP'), '£850');
});
