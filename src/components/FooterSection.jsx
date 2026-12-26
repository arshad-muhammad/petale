'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, MapPin, Phone, Check } from 'lucide-react';
import { BLOOM_EASE } from './MotionPrimitives';

export default function FooterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer id="footer" className="w-full">
      {/* Main butter-yellow editorial footer */}
      <div className="w-full bg-[#FFE347] paint-grain pt-14 md:pt-16 pb-16 md:pb-20">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10">
          {/* Centered PETAL'E emblem + wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: BLOOM_EASE }}
            className="flex flex-col items-center justify-center mb-14 md:mb-16"
          >
            <a href="#top" className="group flex flex-col items-center gap-3">
              <img
                src="https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png"
                alt="Petal'e Flower & Bouquet"
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover shadow-[0_10px_28px_rgba(14,14,14,0.18)] ring-2 ring-[#0E0E0E]/15 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-sans font-extrabold tracking-[0.26em] text-[16px] md:text-[18px] uppercase text-[#0E0E0E]">
                PETAL&apos;E
              </span>
            </a>
          </motion.div>

          {/* Lower grid: Fresh Insights + 3 link columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Newsletter / Fresh Insights */}
            <div className="lg:col-span-6 max-w-[460px]">
              <h3 className="text-[28px] md:text-[32px] font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
                Fresh Insights
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#0E0E0E]/75">
                Get seasonal bouquet drops, Valentine &amp; festive pre-order alerts, and fresh bloom care tips from Deralakatte.
              </p>

              <form
                onSubmit={handleSubscribe}
                className="mt-6 flex items-center bg-black/[0.06] border border-[#0E0E0E]/15 rounded-full p-1.5 focus-within:border-[#0E0E0E] transition-colors"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address for Fresh Insights"
                  className="flex-1 min-w-0 bg-transparent px-3 sm:px-4 py-2 text-[13px] sm:text-[13.5px] text-[#0E0E0E] placeholder:text-[#0E0E0E]/50 focus:outline-none"
                />
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.95 }}
                  className="h-10 px-4 sm:px-6 rounded-full bg-[#0E0E0E] text-white text-[12px] sm:text-[12.5px] font-semibold hover:bg-[#1f1f1f] transition-colors inline-flex items-center gap-1.5 shrink-0"
                >
                  {subscribed ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FFE347]" />
                      Joined
                    </>
                  ) : (
                    'Subscribe'
                  )}
                </motion.button>
              </form>
            </div>

            {/* 3 Link columns */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 text-[13.5px]">
              <div>
                <h4 className="font-bold text-[#0E0E0E] mb-4">Quick Links</h4>
                <ul className="space-y-2.5 text-[#0E0E0E]/75">
                  <li><a href="#top" className="hover:text-[#0E0E0E] transition-colors">Home</a></li>
                  <li><a href="#about" className="hover:text-[#0E0E0E] transition-colors">About Us</a></li>
                  <li><a href="#bouquets" className="hover:text-[#0E0E0E] transition-colors">Bouquets</a></li>
                  <li><a href="#display" className="hover:text-[#0E0E0E] transition-colors">Flowers Display</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-[#0E0E0E] mb-4">Services</h4>
                <ul className="space-y-2.5 text-[#0E0E0E]/75">
                  <li><a href="/custom" className="font-semibold text-[#0E0E0E] hover:underline">Custom Order Studio</a></li>
                  <li><a href="/#collections" className="hover:text-[#0E0E0E] transition-colors">Cakes &amp; Hampers</a></li>
                  <li><a href="/#collections" className="hover:text-[#0E0E0E] transition-colors">Garlands &amp; Bridal</a></li>
                  <li><a href="/#collections" className="hover:text-[#0E0E0E] transition-colors">Car Decorations</a></li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h4 className="font-bold text-[#0E0E0E] mb-4">Visit Us</h4>
                <ul className="space-y-2.5 text-[#0E0E0E]/75">
                  <li className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#0E0E0E]" />
                    <span>NM Complex, University Rd, Deralakatte, Mangalore 575018</span>
                  </li>
                  <li>
                    <a
                      href="tel:+919606010343"
                      className="inline-flex items-center gap-2 hover:text-[#0E0E0E] font-semibold transition-colors"
                    >
                      <Phone className="w-4 h-4 shrink-0 text-[#0E0E0E]" />
                      +91 9606010343
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com/petale.florals"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 hover:text-[#0E0E0E] font-medium transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                      @petale.florals
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom ultra-clean white copyright bar */}
      <div className="w-full bg-white border-t border-[#E6E6E6] py-5">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-[#6B6B6B] text-center sm:text-left">
            © 2026 Petal&apos;e Florals · Deralakatte, Mangalore. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            <a
              href="https://instagram.com/petale.florals"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram @petale.florals"
              className="w-8 h-8 rounded-lg bg-[#FFE347] text-[#0E0E0E] flex items-center justify-center hover:bg-[#0E0E0E] hover:text-[#FFE347] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://maps.google.com/?q=NM+Complex+University+Road+Deralakatte+Mangalore"
              target="_blank"
              rel="noreferrer"
              aria-label="Find Petal'e on Google Maps"
              className="w-8 h-8 rounded-lg bg-[#FFE347] text-[#0E0E0E] flex items-center justify-center hover:bg-[#0E0E0E] hover:text-[#FFE347] transition-colors"
            >
              <MapPin className="w-4 h-4" />
            </a>
            <a
              href="tel:+919606010343"
              aria-label="Call Petal'e at +91 9606010343"
              className="w-8 h-8 rounded-lg bg-[#FFE347] text-[#0E0E0E] flex items-center justify-center hover:bg-[#0E0E0E] hover:text-[#FFE347] transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
