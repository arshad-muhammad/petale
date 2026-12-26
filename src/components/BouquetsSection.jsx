'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Check } from 'lucide-react';
import { BloomReveal } from './MotionPrimitives';

export default function BouquetsSection({ bouquets, onAddToCart, onSelectBouquet }) {
  const scrollRef = useRef(null);
  const [addedId, setAddedId] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstChild?.offsetWidth || 360;
    const gap = 24;
    el.scrollBy({ left: dir * (cardWidth + gap), behavior: 'smooth' });
  };

  const onTrackScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstChild?.offsetWidth || 360;
    const idx = Math.round(el.scrollLeft / (cardWidth + 24));
    setActiveIndex(Math.min(Math.max(idx, 0), bouquets.length - 1));
  };

  const handleQuickAdd = (e, bouquet) => {
    e.stopPropagation();
    onAddToCart(bouquet);
    setAddedId(bouquet.id);
    setTimeout(() => setAddedId(null), 1100);
  };

  return (
    <section
      id="bouquets"
      className="w-full bg-white py-20 md:py-28 border-b border-[#E6E6E6] overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Centered Editorial Heading */}
        <div className="text-center max-w-[580px] mx-auto mb-12 md:mb-16">
          <BloomReveal>
            <h2 className="text-[36px] md:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#0E0E0E]">
              Most Loved Bouquets
            </h2>
          </BloomReveal>
          <BloomReveal delay={0.08}>
            <p className="mt-3 text-[13.5px] md:text-[14.5px] leading-[1.6] text-[#6B6B6B]">
              Our signature Petal&apos;e arrangements loved across Deralakatte &amp; Mangalore — wrapped fresh for birthdays, anniversaries, and everyday joy.
            </p>
          </BloomReveal>
        </div>

        {/* Horizontal dashed-border card track */}
        <div
          ref={scrollRef}
          onScroll={onTrackScroll}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory -mx-2 px-2"
        >
          {bouquets.map((bouquet, idx) => (
            <div
              key={bouquet.id}
              className="snap-start shrink-0 w-[84vw] sm:w-[360px] md:w-[390px]"
            >
              <article
                onClick={() => onSelectBouquet(bouquet)}
                className="dashed-card h-full flex flex-col justify-between p-5 md:p-6 bg-white cursor-pointer transition-all duration-300 group hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(14,14,14,0.08)]"
              >
                {/* Top Title + Description + Price pill */}
                <div className="mb-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[19px] md:text-[21px] font-bold tracking-[-0.02em] text-[#0E0E0E] group-hover:text-black">
                      {bouquet.name}
                    </h3>
                    <span className="shrink-0 text-[12px] font-bold px-2.5 py-1 rounded-full bg-[#FAFAFA] border border-[#E6E6E6] text-[#0E0E0E]">
                      ₹{bouquet.price}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[#6B6B6B]">
                    {bouquet.description}
                  </p>
                </div>

                {/* Rounded floral photo with floating yellow action button */}
                <div className="relative w-full aspect-[4/3.1] rounded-[16px] overflow-hidden bg-[#F6F6F6]">
                  <img
                    src={bouquet.image}
                    alt={bouquet.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Floating signature yellow circular quick-add button */}
                  <motion.button
                    type="button"
                    onClick={(e) => handleQuickAdd(e, bouquet)}
                    whileHover={{ scale: 1.12, rotate: addedId === bouquet.id ? 0 : 90 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Add ${bouquet.name} to bouquet bag`}
                    className={`absolute bottom-3 right-3 w-11 h-11 rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.2)] transition-colors duration-200 ${
                      addedId === bouquet.id
                        ? 'bg-[#0E0E0E] text-[#FFE347]'
                        : 'bg-[#FFE347] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#FFE347]'
                    }`}
                  >
                    {addedId === bouquet.id ? (
                      <Check className="w-4 h-4" strokeWidth={2.8} />
                    ) : (
                      <Plus className="w-5 h-5" strokeWidth={2.4} />
                    )}
                  </motion.button>
                </div>
              </article>
            </div>
          ))}
        </div>

        {/* Pagination controls matching reference (hollow circle prev, solid black next) */}
        <div className="flex items-center justify-between mt-7">
          <div className="flex items-center gap-1.5">
            {bouquets.map((b, idx) => (
              <span
                key={b.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-7 bg-[#0E0E0E]' : 'w-1.5 bg-[#D4D4D4]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              onClick={() => handleScroll(-1)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Previous bouquets"
              className="w-10 h-10 rounded-full border border-[#D4D4D4] bg-white text-[#0E0E0E] flex items-center justify-center hover:border-[#0E0E0E] hover:bg-[#FAFAFA] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={2.2} />
            </motion.button>

            <motion.button
              type="button"
              onClick={() => handleScroll(1)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Next bouquets"
              className="w-10 h-10 rounded-full bg-[#0E0E0E] text-white flex items-center justify-center hover:bg-[#FFE347] hover:text-[#0E0E0E] transition-colors"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={2.2} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
