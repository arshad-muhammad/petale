'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BloomReveal, BLOOM_EASE } from './MotionPrimitives';

export default function FlowersDisplaySection({ tiles, onSelectBloom }) {
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="display"
      className="w-full bg-white py-20 md:py-28 border-b border-[#E6E6E6]"
    >
      <div className="max-w-[1160px] mx-auto px-5 md:px-10">
        {/* Heading */}
        <div className="text-center max-w-[560px] mx-auto mb-12 md:mb-14">
          <BloomReveal>
            <h2 className="text-[36px] md:text-[46px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#0E0E0E]">
              Handpicked Flowers Display
            </h2>
          </BloomReveal>
          <BloomReveal delay={0.08}>
            <p className="mt-3 text-[13.5px] md:text-[14.5px] leading-[1.6] text-[#6B6B6B]">
              A curated mosaic of Petal&apos;e&apos;s freshest stems. Hover to explore each bloom, click to inspect meaning or add to a custom wrap.
            </p>
          </BloomReveal>
        </div>

        {/* Interactive 11x5 Mosaic Wall matching the reference density */}
        <div className="relative">
          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-11 gap-2.5 sm:gap-3 md:gap-3.5">
            {tiles.map((tile, idx) => {
              const row = Math.floor(idx / 11);
              const col = idx % 11;
              const isHovered = hovered?.id === tile.id;

              return (
                <motion.button
                  key={tile.id}
                  type="button"
                  onMouseEnter={() => setHovered(tile)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(tile)}
                  onBlur={() => setHovered(null)}
                  onClick={() => onSelectBloom(tile)}
                  initial={{ opacity: 0, scale: 0.78 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min((row + col) * 0.025, 0.45),
                    ease: BLOOM_EASE,
                  }}
                  whileHover={{
                    scale: 1.24,
                    zIndex: 30,
                    rotate: idx % 2 === 0 ? 2 : -2,
                  }}
                  whileTap={{ scale: 0.94 }}
                  aria-label={`${tile.name} — ₹${tile.price} per stem`}
                  className="relative aspect-square rounded-[10px] md:rounded-[12px] overflow-hidden bg-[#F5F5F5] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0E0E] shadow-[0_2px_10px_rgba(0,0,0,0.06)] hover:shadow-[0_14px_28px_rgba(0,0,0,0.22)] transition-shadow"
                >
                  <img
                    src={tile.image}
                    alt={tile.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    style={{
                      filter: tile.filter || 'none',
                      transform: tile.cropTransform || 'scale(1.02)',
                    }}
                  />
                  {/* Subtle yellow dot highlight on hover */}
                  <span
                    className={`absolute inset-0 ring-2 ring-[#FFE347] rounded-[10px] md:rounded-[12px] transition-opacity duration-150 pointer-events-none ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Live floating preview pill bar below grid when hovering */}
          <div className="mt-7 h-10 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {hovered ? (
                <motion.div
                  key={hovered.id}
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#0E0E0E] text-white text-[12.5px] font-semibold shadow-lg"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-[#FFE347]"
                  />
                  <span>{hovered.name}</span>
                  <span className="text-white/50">·</span>
                  <span className="text-[#FFE347]">₹{hovered.price}/stem</span>
                  <span className="hidden sm:inline text-white/50">· Click to add</span>
                </motion.div>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[12px] font-medium text-[#6B6B6B]"
                >
                  55 hand-selected seasonal &amp; exotic stems · Tap any tile to customize a bouquet
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
