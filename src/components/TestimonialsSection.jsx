'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowUpRight } from 'lucide-react';
import { BLOOM_EASE } from './MotionPrimitives';

export default function TestimonialsSection({ reviews }) {
  // Duplicate for seamless continuous horizontal marquee
  const doubled = [...reviews, ...reviews];

  return (
    <section
      id="reviews"
      className="relative w-full bg-[#FFE347] paint-grain py-20 md:py-24 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: BLOOM_EASE }}
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E0E0E]/65 mb-2">
            ★ 4.9 Verified Google Reviews · Deralakatte
          </p>
          <h2 className="text-[32px] md:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#0E0E0E]">
            Words From Our Bloom Fam
          </h2>
        </motion.div>
        <p className="text-[13px] font-medium text-[#0E0E0E]/75 max-w-[310px]">
          Hover any card to pause. Real verified Google Maps reviews from our Mangalore customers.
        </p>
      </div>

      {/* Smooth edge-to-edge white card marquee */}
      <div className="relative w-full overflow-hidden py-2">
        <div className="marquee-track animate-marquee-slower flex gap-5 md:gap-6 px-4">
          {doubled.map((review, idx) => (
            <motion.a
              key={`${review.id}-${idx}`}
              href={review.url}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="group shrink-0 w-[310px] sm:w-[370px] md:w-[410px] bg-white rounded-[18px] p-6 md:p-7 flex flex-col justify-between min-h-[240px] shadow-[0_12px_30px_rgba(14,14,14,0.06)] hover:shadow-[0_20px_40px_rgba(14,14,14,0.12)] transition-shadow"
            >
              <div>
                {/* Top row: 5 stars + optional New badge */}
                <div className="flex items-center gap-1 mb-4" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className="w-4 h-4 fill-[#F5C800] text-[#F5C800]"
                    />
                  ))}
                  {review.isNew && (
                    <span className="ml-2 px-2 py-0.5 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[10px] font-extrabold uppercase tracking-wide">
                      New
                    </span>
                  )}
                </div>

                <p className="text-[13.5px] md:text-[14.5px] leading-[1.6] text-[#1A1A1A] font-medium">
                  {review.quote}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-[#F0F0F0]">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-extrabold text-[#0E0E0E] shrink-0"
                    style={{ backgroundColor: review.avatarBg }}
                  >
                    {review.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-[#0E0E0E] leading-tight truncate">
                      {review.name}
                    </p>
                    <p className="text-[11px] text-[#6B6B6B] leading-tight mt-0.5 truncate">
                      {review.date || 'Google Review'}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#999] shrink-0 group-hover:text-[#0E0E0E] transition-colors" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
