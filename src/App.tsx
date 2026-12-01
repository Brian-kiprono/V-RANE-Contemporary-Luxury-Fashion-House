import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Header } from './components/navigation/Header';
import { BagDrawer } from './components/overlays/BagDrawer';
import { QuickViewModal } from './components/overlays/QuickViewModal';
import { SearchOverlay } from './components/overlays/SearchOverlay';
import { SizeGuideModal } from './components/overlays/SizeGuideModal';
import { MaisonProvider } from './stores/MaisonContext';

const HomePage = lazy(() => import('./pages/Home/HomePage'));
const CollectionsPage = lazy(() => import('./pages/Collections/CollectionsPage'));
const CollectionDetailPage = lazy(() => import('./pages/CollectionDetail/CollectionDetailPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetail/ProductDetailPage'));
const LookbookPage = lazy(() => import('./pages/Lookbook/LookbookPage'));
const MaisonPage = lazy(() => import('./pages/Maison/MaisonPage'));
const JournalPage = lazy(() => import('./pages/Journal/JournalPage'));
const ArticlePage = lazy(() => import('./pages/Article/ArticlePage'));
const SearchPage = lazy(() => import('./pages/Search/SearchPage'));
const WishlistPage = lazy(() => import('./pages/Wishlist/WishlistPage'));
const BagPage = lazy(() => import('./pages/Cart/BagPage'));
const AccountPage = lazy(() => import('./pages/Account/AccountPage'));
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'));
const ShippingReturnsPage = lazy(() => import('./pages/Legal/ShippingReturnsPage'));
const PrivacyPage = lazy(() => import('./pages/Legal/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/Legal/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-[#F9F8F6] text-xs uppercase tracking-[0.2em] text-[#716D66]">
      Loading
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MaisonProvider>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#F9F8F6] text-[#111110]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#111110] focus:px-4 focus:py-2 focus:text-xs focus:text-[#F9F8F6]"
          >
            Skip to main content
          </a>

          <Header />

          <main id="main-content" className="flex-1">
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/collections" element={<CollectionsPage />} />
                <Route path="/collections/:slug" element={<CollectionDetailPage />} />
                <Route path="/products/:slug" element={<ProductDetailPage />} />
                <Route path="/lookbook" element={<LookbookPage />} />
                <Route path="/maison" element={<MaisonPage />} />
                <Route path="/journal" element={<JournalPage />} />
                <Route path="/journal/:slug" element={<ArticlePage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/bag" element={<BagPage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />

          <BagDrawer />
          <SearchOverlay />
          <QuickViewModal />
          <SizeGuideModal />
        </div>
      </MaisonProvider>
    </BrowserRouter>
  );
}
