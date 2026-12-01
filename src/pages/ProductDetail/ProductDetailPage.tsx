import { ChevronDown, ChevronLeft, ChevronRight, Expand, Heart, Minus, Plus, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../../components/product/ProductCard';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { PRODUCTS } from '../../data/products';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useMaison } from '../../stores/MaisonContext';
import { formatPrice } from '../../utils/format';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const containerRef = useRef<HTMLDivElement>(null);

  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>('details');

  const {
    currency,
    addToCart,
    isWishlisted,
    toggleWishlist,
    openSizeGuide,
  } = useMaison();

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedColorIdx(0);
    setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : '');
    setQuantity(1);
    setSizeError('');
    setLightboxOpen(false);
    window.scrollTo({ top: 0 });
  }, [product.id, product.sizes]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveImageIdx((prev) => (prev + 1) % product.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveImageIdx((prev) => (prev - 1 + product.images.length) % product.images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, product.images.length]);

  useGsapReveal(containerRef, [product.id]);

  const productLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      sku: product.reference,
      description: product.shortDescription,
      brand: { '@type': 'Brand', name: 'VÉRANE' },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'EUR',
        price: product.price,
        availability:
          product.availability === 'Waitlist'
            ? 'https://schema.org/OutOfStock'
            : 'https://schema.org/InStock',
      },
    }),
    [product]
  );

  usePageMeta({
    title: `${product.name} — VÉRANE`,
    description: `${product.shortDescription} ${product.materials}`,
    structuredData: productLd,
  });

  const relatedProducts = PRODUCTS.filter((p) => product.relatedIds.includes(p.id));
  const activeMedia = product.images[activeImageIdx] ?? product.images[0];
  const selectedColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const saved = isWishlisted(product.id);
  const isWaitlist = product.availability === 'Waitlist';

  const handleAddToBag = () => {
    if (isWaitlist) return;
    if (!selectedSize) {
      setSizeError('Please select a size to add this piece to your bag.');
      return;
    }
    setSizeError('');
    addToCart(product, selectedColor, selectedSize, quantity);
  };

  const accordionItems = [
    {
      key: 'details',
      title: 'Construction & Details',
      content: (
        <ul className="space-y-2 text-sm text-[#4A4843]">
          {product.details.map((detail) => (
            <li key={detail} className="flex items-start gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 bg-[#111110]" aria-hidden="true" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      key: 'materials',
      title: 'Materials & Provenance',
      content: (
        <div className="space-y-2 text-sm text-[#4A4843]">
          <p>{product.materials}</p>
          <p className="text-xs text-[#716D66]">{product.origin}</p>
        </div>
      ),
    },
    {
      key: 'care',
      title: 'Care Instructions',
      content: <p className="text-sm text-[#4A4843]">{product.care}</p>,
    },
    {
      key: 'shipping',
      title: 'Shipping & Returns',
      content: (
        <p className="text-sm text-[#4A4843]">
          Complimentary insured worldwide courier dispatch on orders over €1,000. Unworn garments with original tags may be returned within 14 days of delivery.
        </p>
      ),
    },
  ];

  return (
    <div ref={containerRef} className="w-full pb-20 lg:pb-0">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#716D66]">
          <Link to="/" className="hover:text-[#111110]">Home</Link>
          <span className="mx-2">/</span>
          <Link to={`/collections/${product.collectionSlug}`} className="hover:text-[#111110]">
            Collection
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#111110]">{product.name}</span>
        </nav>

        {/* Main PDP Grid */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFECE6]">
              <EditorialImage
                media={activeMedia}
                priority
                className="h-full w-full"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open full-screen gallery"
                className="absolute bottom-4 right-4 flex h-10 items-center gap-2 bg-[#F9F8F6]/90 px-4 text-xs uppercase tracking-[0.14em] text-[#111110] hover:bg-[#111110] hover:text-[#F9F8F6]"
              >
                <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Inspect</span>
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {product.images.map((media, idx) => (
                <button
                  key={media.id}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}: ${media.alt}`}
                  className={`aspect-[3/4] overflow-hidden border transition-all ${
                    idx === activeImageIdx
                      ? 'border-[#111110] opacity-100'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <EditorialImage media={media} className="h-full w-full" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Sticky Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="border-b border-[rgba(17,17,16,0.12)] pb-6">
              <div className="flex items-center justify-between gap-4 text-xs text-[#716D66]">
                <span className="uppercase tracking-[0.16em]">{product.category}</span>
                <span className="font-mono">{product.reference}</span>
              </div>

              <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-normal text-[#111110]">
                {product.name}
              </h1>

              <div className="mt-3 flex items-baseline justify-between gap-4">
                <span className="tabular-nums text-xl font-medium text-[#111110]">
                  {formatPrice(product.price, currency)}
                </span>
                <span
                  className={`text-xs uppercase tracking-[0.14em] ${
                    product.availability === 'Waitlist'
                      ? 'text-[#9A3412]'
                      : 'text-[#5C4738]'
                  }`}
                >
                  {product.availability}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4A4843]">
                {product.editorialNote}
              </p>
            </div>

            {/* Color Selection */}
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#716D66]">
                Color: <span className="text-[#111110]">{selectedColor.name}</span>
              </p>
              <div className="mt-3 flex items-center gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Select color ${color.name}`}
                    className={`h-8 w-8 border transition-all ${
                      idx === selectedColorIdx
                        ? 'border-[#111110] ring-1 ring-[#111110] ring-offset-2'
                        : 'border-[rgba(17,17,16,0.2)]'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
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
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError('');
                    }}
                    className={`min-w-[48px] h-11 px-4 text-xs tabular-nums border transition-colors ${
                      selectedSize === size
                        ? 'border-[#111110] bg-[#111110] text-[#F9F8F6]'
                        : 'border-[rgba(17,17,16,0.2)] text-[#111110] hover:border-[#111110]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p role="alert" className="mt-2 text-xs text-[#9A3412]">
                  {sizeError}
                </p>
              )}
            </div>

            {/* Quantity & Primary Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex h-12 items-center border border-[rgba(17,17,16,0.22)]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-10 items-center justify-center hover:bg-[#EFECE6]"
                  >
                    <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                  <span className="w-10 text-center tabular-nums text-sm">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-full w-10 items-center justify-center hover:bg-[#EFECE6]"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isWaitlist}
                  onClick={handleAddToBag}
                  className="h-12 flex-1 bg-[#111110] text-xs uppercase tracking-[0.18em] text-[#F9F8F6] transition-colors hover:bg-[#33312E] disabled:bg-[#716D66] disabled:cursor-not-allowed"
                >
                  {isWaitlist ? 'Currently on Archive Waitlist' : 'Add to Bag'}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                  aria-pressed={saved}
                  className="flex h-12 w-12 shrink-0 items-center justify-center border border-[rgba(17,17,16,0.22)] hover:border-[#111110]"
                >
                  <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Details Accordions */}
            <div className="divide-y divide-[rgba(17,17,16,0.12)] border-t border-b border-[rgba(17,17,16,0.12)] pt-2">
              {accordionItems.map((item) => {
                const isOpen = openAccordion === item.key;
                return (
                  <div key={item.key} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : item.key)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between text-left text-xs uppercase tracking-[0.16em] text-[#111110]"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                    {isOpen && <div className="mt-3 pr-4">{item.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        {relatedProducts.length > 0 && (
          <section data-gsap-reveal className="mt-24 border-t border-[rgba(17,17,16,0.12)] pt-16">
            <h2 className="font-editorial text-3xl text-[#111110]">Complementary Silhouettes</h2>
            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Bottom Buy Bar (compact <= 64px) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex h-14 items-center justify-between gap-4 border-t border-[rgba(17,17,16,0.12)] bg-[#F9F8F6]/95 px-4 backdrop-blur-sm lg:hidden">
        <div className="min-w-0">
          <p className="truncate font-editorial text-base text-[#111110]">{product.name}</p>
          <p className="tabular-nums text-xs text-[#4A4843]">{formatPrice(product.price, currency)}</p>
        </div>
        <button
          type="button"
          disabled={isWaitlist}
          onClick={handleAddToBag}
          className="h-10 shrink-0 bg-[#111110] px-5 text-xs uppercase tracking-[0.16em] text-[#F9F8F6] disabled:bg-[#716D66]"
        >
          {isWaitlist ? 'Waitlist' : 'Add to Bag'}
        </button>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#111110] text-[#F9F8F6]"
          role="dialog"
          aria-modal="true"
          aria-label="Product image lightbox"
        >
          <div className="flex h-16 items-center justify-between px-6 border-b border-white/10">
            <span className="font-mono text-xs tracking-wider text-white/75">
              {activeImageIdx + 1} / {product.images.length} — {product.name}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="flex h-10 w-10 items-center justify-center hover:bg-white/10"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center p-4 sm:p-10 overflow-hidden">
            <button
              type="button"
              onClick={() =>
                setActiveImageIdx((prev) => (prev - 1 + product.images.length) % product.images.length)
              }
              aria-label="Previous image"
              className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center bg-black/50 hover:bg-black"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <div className="h-full max-h-[78vh] w-full max-w-4xl">
              <EditorialImage media={activeMedia} className="h-full w-full" imgClassName="object-contain" />
            </div>

            <button
              type="button"
              onClick={() => setActiveImageIdx((prev) => (prev + 1) % product.images.length)}
              aria-label="Next image"
              className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center bg-black/50 hover:bg-black"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
