'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, MapPin, Instagram, Phone, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { BLOOM_EASE } from './MotionPrimitives';

export default function Navbar({ cartCount = 0, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/#top' },
    { label: 'About Us', href: '/#about' },
    { label: 'What We Craft', href: '/#collections' },
    { label: 'Most Loved Bouquets', href: '/#bouquets' },
    { label: 'Flowers Display', href: '/#display' },
    { label: 'Instagram Reels', href: '/#reels' },
    { label: 'Reviews', href: '/#reviews' },
    { label: 'Custom Order Studio', href: '/custom', highlight: true },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: BLOOM_EASE }}
        className="fixed top-4 md:top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
      >
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto relative flex items-center justify-between w-full max-w-[380px] sm:max-w-[440px] md:max-w-[520px] h-11 sm:h-12 md:h-[54px] px-1.5 sm:px-2 rounded-full bg-[#0E0E0E] text-white transition-shadow duration-300 ${
            scrolled
              ? 'shadow-[0_14px_34px_rgba(0,0,0,0.28)] ring-1 ring-white/10'
              : 'shadow-[0_10px_28px_rgba(0,0,0,0.18)]'
          }`}
        >
          {/* Left group: circular Petal'e logo + white cart bag button */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/#top"
              aria-label="Petal'e Home"
              className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full overflow-hidden ring-1 ring-white/25 hover:ring-[#FFE347] transition-all shrink-0 block"
            >
              <img
                src="https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png"
                alt="Petal'e emblem"
                className="w-full h-full object-cover"
              />
            </Link>

            {onOpenCart ? (
              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Open bouquet bag (${cartCount} items)`}
                className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-white text-[#0E0E0E] hover:bg-[#FFE347] transition-colors duration-200 group"
              >
                <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:scale-110" strokeWidth={2.2} />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[9.5px] font-extrabold flex items-center justify-center ring-2 ring-[#0E0E0E]"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>
            ) : (
              <Link
                href="/custom"
                aria-label="Custom Bouquet Studio"
                className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-[#FFE347] text-[#0E0E0E] hover:bg-white transition-colors duration-200"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.2} />
              </Link>
            )}
          </div>

          {/* Centered clean brand wordmark (shifted slightly on narrow mobile for breathing room) */}
          <Link
            href="/#top"
            className="absolute left-[54%] sm:left-1/2 -translate-x-1/2 font-sans font-extrabold tracking-[0.18em] sm:tracking-[0.22em] text-[12px] sm:text-[13px] md:text-[14px] uppercase text-white hover:text-[#FFE347] transition-colors select-none whitespace-nowrap"
          >
            PETAL&apos;E
          </Link>

          {/* Right white circular menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-white text-[#0E0E0E] hover:bg-[#FFE347] transition-colors duration-200 group"
          >
            <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:scale-110" strokeWidth={2.2} />
          </button>
        </nav>
      </motion.header>

      {/* Editorial slide-down / full-overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-sm flex justify-center items-start pt-4 px-4"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.38, ease: BLOOM_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[520px] rounded-[28px] bg-[#0E0E0E] text-white p-6 shadow-2xl border border-white/10"
            >
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <img
                    src="https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png"
                    alt="Petal'e logo"
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-white/20 shrink-0"
                  />
                  <div>
                    <p className="font-extrabold tracking-[0.22em] text-sm">PETAL&apos;E</p>
                    <p className="text-xs text-white/60 mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#FFE347]" />
                      Deralakatte, Mangalore
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full bg-white text-[#0E0E0E] flex items-center justify-center hover:bg-[#FFE347] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ul className="py-5 space-y-1">
                {navLinks.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.04, ease: BLOOM_EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between py-2.5 px-3 rounded-xl text-lg font-semibold transition-all group ${
                        item.highlight
                          ? 'bg-[#FFE347] text-[#0E0E0E] mt-2 hover:bg-white'
                          : 'text-white/90 hover:text-[#0E0E0E] hover:bg-[#FFE347]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/75">
                <a
                  href="https://instagram.com/petale.florals"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FFE347] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  @petale.florals
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#FFE347]" />
                  NM Complex, University Rd
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
