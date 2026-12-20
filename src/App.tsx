import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { StoreProvider } from './store/StoreContext';
import { RouterProvider, useRouter } from './store/RouterContext';
import { useDeviceTier } from './hooks/useDeviceTier';
import { EASE } from './lib/motion';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Header } from './components/layout/Header';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/home/HeroSection';
import { CategoriesSection } from './components/home/CategoriesSection';
import { ScrollNarrativeShowcase } from './components/home/ScrollNarrativeShowcase';
import { PaletteMoodStrip } from './components/home/PaletteMoodStrip';
import { CatalogSection } from './components/home/CatalogSection';
import { LookbookBand } from './components/home/LookbookBand';
import { SpotlightSection } from './components/home/SpotlightSection';
import { ReviewsSection } from './components/home/ReviewsSection';
import { TrustAndVipSection } from './components/home/TrustAndVipSection';
import { ShopPage } from './pages/ShopPage';
import { ProductPage } from './pages/ProductPage';
import { StoryPage } from './pages/StoryPage';
import { SearchOverlay } from './components/overlays/SearchOverlay';
import { FilterSheet } from './components/overlays/FilterSheet';
import { ProductDetailSheet } from './components/overlays/ProductDetailSheet';
import { CartDrawer } from './components/overlays/CartDrawer';
import { CheckoutModal } from './components/overlays/CheckoutModal';
import { WishlistDrawer } from './components/overlays/WishlistDrawer';
import { TrackingSupportModal } from './components/overlays/TrackingSupportModal';
import { SizeGuideModal } from './components/overlays/SizeGuideModal';
import { MobileMenuDrawer } from './components/overlays/MobileMenuDrawer';
import { ToastViewport } from './components/ui/ToastViewport';
import { SilkCurtainPreloader } from './components/motion/SilkCurtainPreloader';
import { ScrollToTopRing } from './components/motion/ScrollToTopRing';
import { LuxuryMarquee } from './components/motion/LuxuryMarquee';

const AppShell: React.FC = () => {
  const { tier, allowPreloader } = useDeviceTier();
  const { route } = useRouter();
  const [heroReady, setHeroReady] = useState(() => !allowPreloader);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const routeKey =
    route.page === 'product'
      ? `product-${route.productId}`
      : route.page === 'shop'
      ? `shop`
      : route.page;

  return (
    <MotionConfig reducedMotion={tier === 'low' ? 'always' : 'user'}>
      <div className="min-h-screen flex flex-col bg-[#FAF8FC] text-[#3A2B42]">
        <SilkCurtainPreloader onRevealStart={handleRevealStart} />
        <AnnouncementBar />
        <Header />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={routeKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE.settle }}
            >
              {route.page === 'home' && (
                <>
                  <HeroSection ready={heroReady} />
                  <LuxuryMarquee />
                  <CategoriesSection />
                  <ScrollNarrativeShowcase />
                  <PaletteMoodStrip />
                  <CatalogSection />
                  <LookbookBand />
                  <SpotlightSection />
                  <ReviewsSection />
                  <TrustAndVipSection />
                </>
              )}

              {route.page === 'shop' && <ShopPage />}
              {route.page === 'product' && <ProductPage productId={route.productId} />}
              {route.page === 'story' && <StoryPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
        <MobileBottomNav />
        <ScrollToTopRing />

        {/* Interactive Overlays */}
        <SearchOverlay />
        <FilterSheet />
        <ProductDetailSheet />
        <CartDrawer />
        <CheckoutModal />
        <WishlistDrawer />
        <TrackingSupportModal />
        <SizeGuideModal />
        <MobileMenuDrawer />
        <ToastViewport />
      </div>
    </MotionConfig>
  );
};

export function App() {
  return (
    <RouterProvider>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </RouterProvider>
  );
}

export default App;
