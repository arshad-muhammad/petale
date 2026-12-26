'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Film, Images, Flower2, MessageCircle } from 'lucide-react';
import { BloomReveal, BLOOM_EASE } from './MotionPrimitives';
import { buildCategoryWhatsAppUrl } from '../lib/whatsapp';

export default function TypesShowcaseSection({ categories, onOpenGallery }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = categories[activeIdx];

  const featuredPhotos = useMemo(() => {
    if (!active) return [];
    // Show up to 3 curated lead photos from the active category
    return active.images.slice(0, 3);
  }, [active]);

  const go = (delta) => {
    setActiveIdx((prev) => (prev + delta + categories.length) % categories.length);
  };

  if (!active) return null;

  const whatsappUrl = buildCategoryWhatsAppUrl({
    categoryTitle: active.title,
    mediaType: 'category',
    mediaUrl: active.images[0] || '',
    totalCount: active.totalCount,
  });

  const customHref = `/custom?category=${encodeURIComponent(active.id)}&ref=${encodeURIComponent(active.images[0] || '')}`;

  return (
      <section
      id="collections"
      className="w-full bg-white py-14 md:py-24 border-b border-[#E6E6E6] scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        {/* Compact Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <div>
            <BloomReveal>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#0E0E0E] bg-[#FFE347] px-3 py-1 rounded-full mb-3">
                <Flower2 className="w-3.5 h-3.5" />
                {categories.length} Signature Styles · Real Petal&apos;e Work
              </span>
            </BloomReveal>
            <BloomReveal delay={0.05}>
              <h2 className="text-[34px] md:text-[46px] font-extrabold tracking-[-0.03em] leading-[1.05] text-[#0E0E0E]">
                What We Craft
              </h2>
            </BloomReveal>
          </div>

          <BloomReveal delay={0.08}>
            <div className="flex items-center gap-2.5">
              <span className="text-[12.5px] font-bold text-[#6B6B6B] mr-2 tabular-nums">
                {String(activeIdx + 1).padStart(2, '0')} / {String(categories.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous category"
                className="w-9 h-9 rounded-full border border-[#D4D4D4] bg-white text-[#0E0E0E] flex items-center justify-center hover:border-[#0E0E0E] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next category"
                className="w-9 h-9 rounded-full bg-[#0E0E0E] text-white flex items-center justify-center hover:bg-[#FFE347] hover:text-[#0E0E0E] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </BloomReveal>
        </div>

        {/* Interactive Featured Showcase Stage (compact height, zero endless scrolling) */}
        <div className="rounded-[22px] md:rounded-[26px] border border-[#E6E6E6] bg-[#FAFAFA] p-4 sm:p-5 md:p-7 mb-4 md:mb-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: BLOOM_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center"
            >
              {/* Left info column */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#E6E6E6] text-[11px] font-bold text-[#0E0E0E]">
                    <Images className="w-3 h-3" />
                    {active.images.length} photos
                  </span>
                  {active.videos.length > 0 && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFE347] text-[11px] font-bold text-[#0E0E0E]">
                      <Film className="w-3 h-3" />
                      {active.videos.length} {active.videos.length === 1 ? 'reel' : 'reels'}
                    </span>
                  )}
                </div>

                <h3 className="text-[28px] md:text-[38px] font-extrabold tracking-[-0.03em] leading-[1.05] text-[#0E0E0E]">
                  {active.title}
                </h3>

                <p className="mt-3 text-[14px] md:text-[15px] leading-[1.6] text-[#555] max-w-[420px]">
                  {active.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white border border-[#E6E6E6] text-[11.5px] font-semibold text-[#0E0E0E]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenGallery(active, 0)}
                    className="h-11 px-6 rounded-full bg-[#0E0E0E] text-white text-[13px] font-bold inline-flex items-center gap-2 hover:bg-[#1f1f1f] transition-colors shadow-sm"
                  >
                    View All {active.totalCount}
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="h-11 px-5 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[13px] font-bold inline-flex items-center gap-1.5 hover:bg-[#0E0E0E] hover:text-[#FFE347] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order This
                  </a>
                  <Link
                    href={customHref}
                    className="h-11 px-4 rounded-full bg-white border border-[#D4D4D4] text-[#0E0E0E] text-[12.5px] font-semibold inline-flex items-center hover:border-[#0E0E0E] transition-colors"
                  >
                    Customize →
                  </Link>
                </div>
              </div>

              {/* Right asymmetric mini-collage (real category photos, strictly clamped height!) */}
              <div className="lg:col-span-7 min-w-0">
                {featuredPhotos.length === 2 ? (
                  <div className="grid grid-cols-2 gap-2.5 md:gap-3.5 h-[240px] sm:h-[340px] md:h-[390px] overflow-hidden">
                    {featuredPhotos.map((src, i) => (
                      <motion.button
                        key={src}
                        type="button"
                        onClick={() => onOpenGallery(active, i)}
                        whileHover={{ scale: 0.985 }}
                        className="relative rounded-[18px] overflow-hidden bg-white shadow-sm group cursor-pointer h-full w-full min-h-0"
                      >
                        <img
                          src={src}
                          alt={`${active.title} ${i + 1}`}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                      </motion.button>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-12 gap-2.5 md:gap-3.5 h-[250px] sm:h-[340px] md:h-[390px] overflow-hidden">
                    {/* Primary tall photo */}
                    <motion.button
                      type="button"
                      onClick={() => onOpenGallery(active, 0)}
                      whileHover={{ scale: 0.988 }}
                      className="col-span-7 relative rounded-[18px] overflow-hidden bg-white shadow-sm group cursor-pointer h-full w-full min-h-0"
                    >
                      <img
                        src={featuredPhotos[0]}
                        alt={`${active.title} showcase`}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </motion.button>

                    {/* Stacked right pair */}
                    <div className="col-span-5 grid grid-rows-2 gap-3 md:gap-3.5 h-full min-h-0">
                      {featuredPhotos.slice(1, 3).map((src, i) => (
                        <motion.button
                          key={src}
                          type="button"
                          onClick={() => onOpenGallery(active, i + 1)}
                          whileHover={{ scale: 0.985 }}
                          className="relative rounded-[18px] overflow-hidden bg-white shadow-sm group cursor-pointer h-full w-full min-h-0"
                        >
                          <img
                            src={src}
                            alt={`${active.title} ${i + 2}`}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          {i === 1 && active.totalCount > 3 && (
                            <span className="absolute inset-0 bg-black/45 flex items-center justify-center text-white text-[14px] md:text-[16px] font-extrabold backdrop-blur-[1px] group-hover:bg-black/55 transition-colors">
                              +{active.totalCount - 3} more
                            </span>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* All 9 Category Thumbnail Selector Row — see EVERY type at one glance! */}
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 md:gap-2.5">
          {categories.map((cat, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group relative flex flex-col text-left rounded-[16px] p-1.5 transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-[#FFE347] border-[#0E0E0E] shadow-[0_8px_20px_rgba(14,14,14,0.12)] -translate-y-0.5'
                    : 'bg-white border-[#E6E6E6] hover:border-[#0E0E0E]/40 hover:bg-[#FAFAFA]'
                }`}
              >
                <div className="relative w-full aspect-[4/3.4] rounded-[11px] overflow-hidden bg-[#F2F2F2]">
                  <img
                    src={cat.images[0]}
                    alt={cat.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full text-[9.5px] font-extrabold leading-none ${
                      isActive ? 'bg-[#0E0E0E] text-[#FFE347]' : 'bg-white/90 text-[#0E0E0E]'
                    }`}
                  >
                    {cat.totalCount}
                  </span>
                </div>
                <p className="mt-2 px-1 pb-0.5 text-[11px] font-bold leading-[1.2] text-[#0E0E0E] line-clamp-2">
                  {cat.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
