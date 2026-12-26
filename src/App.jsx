'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeBanner from './components/MarqueeBanner';
import AboutSection from './components/AboutSection';
import TypesShowcaseSection from './components/TypesShowcaseSection';
import BouquetsSection from './components/BouquetsSection';
import PromoBannerSection from './components/PromoBannerSection';
import FlowersDisplaySection from './components/FlowersDisplaySection';
import InstaBentoSection from './components/InstaBentoSection';
import TestimonialsSection from './components/TestimonialsSection';
import WhyLoveUsSection from './components/WhyLoveUsSection';
import FooterSection from './components/FooterSection';
import CartDrawer from './components/CartDrawer';
import DetailModal from './components/DetailModal';
import ReelLightboxModal from './components/ReelLightboxModal';
import CategoryGalleryModal from './components/CategoryGalleryModal';
import { BOUQUETS, FLOWER_TILES, REVIEWS, INSTA_REELS } from './data/store';
import { CATEGORY_TYPES } from './data/typesManifest';

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedReel, setSelectedReel] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [toast, setToast] = useState(null);
  const lenisRef = useRef(null);

  // Initialize butter-smooth inertial Lenis scrolling globally
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Smoothly intercept all in-page anchor links (#about, #bouquets, #reels, etc.)
    const onAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: href === '#top' ? 0 : -64, duration: 1.15 });
      }
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', onAnchorClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis background scroll while any drawer/modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (cartOpen || selectedItem || selectedReel || selectedCategory) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [cartOpen, selectedItem, selectedReel, selectedCategory]);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const handleAddToCart = useCallback(
    (item) => {
      setCart((prev) => {
        const exists = prev.find((i) => i.id === item.id);
        if (exists) {
          return prev.map((i) =>
            i.id === item.id ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return [
          ...prev,
          {
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            kind: item.kind || 'bouquet',
            qty: 1,
          },
        ];
      });
      showToast(`Added ${item.name} to your bouquet bag`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const handleRemove = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const handleClear = useCallback(() => setCart([]), []);

  const handleNavigateReel = useCallback((dir) => {
    setSelectedReel((current) => {
      if (!current) return null;
      const idx = INSTA_REELS.findIndex((r) => r.id === current.id);
      const next = (idx + dir + INSTA_REELS.length) % INSTA_REELS.length;
      return INSTA_REELS[next];
    });
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: id === 'top' ? 0 : -64, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen w-full bg-white text-[#0E0E0E] relative overflow-x-clip">
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <HeroSection
          onExplore={() => scrollTo('bouquets')}
          onOpenCustomOrder={() => setCartOpen(true)}
        />

        <MarqueeBanner />

        <AboutSection />

        <TypesShowcaseSection
          categories={CATEGORY_TYPES}
          onOpenGallery={(cat) => setSelectedCategory(cat)}
        />

        <BouquetsSection
          bouquets={BOUQUETS}
          onAddToCart={handleAddToCart}
          onSelectBouquet={(b) => setSelectedItem({ ...b, kind: 'bouquet' })}
        />

        <PromoBannerSection
          onClaimOffer={() => {
            handleAddToCart({
              id: 'promo-offer-rose',
              name: 'Free Mini Rose Stem + Note',
              price: 0,
              image: 'https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798299964/petale/images/bouquet-roses.jpg',
              kind: 'stem',
            });
            setCartOpen(true);
          }}
        />

        <FlowersDisplaySection
          tiles={FLOWER_TILES}
          onSelectBloom={(tile) => setSelectedItem({ ...tile, kind: 'stem' })}
        />

        <InstaBentoSection
          reels={INSTA_REELS}
          onSelectReel={(reel) => setSelectedReel(reel)}
        />

        <TestimonialsSection reviews={REVIEWS} />

        <WhyLoveUsSection />
      </main>

      <FooterSection />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={handleClear}
      />

      <DetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAdd={handleAddToCart}
      />

      <ReelLightboxModal
        reel={selectedReel}
        reels={INSTA_REELS}
        onClose={() => setSelectedReel(null)}
        onNavigate={handleNavigateReel}
      />

      <CategoryGalleryModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />

      {/* Sleek subtle toast confirmation */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.24 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[95] px-4 py-2.5 rounded-full bg-[#0E0E0E] text-white text-[12.5px] font-semibold shadow-2xl flex items-center gap-2 whitespace-nowrap"
          >
            <span className="w-5 h-5 rounded-full bg-[#FFE347] text-[#0E0E0E] flex items-center justify-center">
              <Check className="w-3 h-3" strokeWidth={3} />
            </span>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
