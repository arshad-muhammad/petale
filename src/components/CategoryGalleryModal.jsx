'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Film, Images, ChevronLeft, ChevronRight, MessageCircle, SlidersHorizontal } from 'lucide-react';
import { BLOOM_EASE } from './MotionPrimitives';
import { buildCategoryWhatsAppUrl } from '../lib/whatsapp';

export default function CategoryGalleryModal({ category, initialIndex = 0, onClose }) {
  const [filter, setFilter] = useState('all');
  const [viewerIdx, setViewerIdx] = useState(null);

  const allItems = useMemo(() => {
    if (!category) return [];
    return [
      ...category.videos.map((src, i) => ({ type: 'video', src, label: `${category.title} Reel ${i + 1}` })),
      ...category.images.map((src, i) => ({ type: 'image', src, label: `${category.title} ${i + 1}` })),
    ];
  }, [category]);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return allItems;
    return allItems.filter((it) => it.type === filter);
  }, [allItems, filter]);

  useEffect(() => {
    if (!category) return;
    setFilter('all');
    setViewerIdx(null);
  }, [category]);

  useEffect(() => {
    if (!category) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (viewerIdx !== null) setViewerIdx(null);
        else onClose();
      }
      if (viewerIdx !== null && e.key === 'ArrowRight' && filteredItems.length > 0) {
        setViewerIdx((v) => (v + 1) % filteredItems.length);
      }
      if (viewerIdx !== null && e.key === 'ArrowLeft' && filteredItems.length > 0) {
        setViewerIdx((v) => (v - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [category, viewerIdx, filteredItems.length, onClose]);

  const activeItem = viewerIdx !== null ? filteredItems[viewerIdx] : null;

  return (
    <AnimatePresence>
      {category && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[92] bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.34, ease: BLOOM_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1060px] max-h-[88svh] bg-white rounded-[26px] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-5 sm:px-7 py-4 border-b border-[#E6E6E6] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div>
                <h3 className="text-[20px] sm:text-[24px] font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
                  {category.title}
                </h3>
                <p className="text-[12px] text-[#6B6B6B]">
                  {category.images.length} photos
                  {category.videos.length > 0 ? ` · ${category.videos.length} reels` : ''} · Real work by @petale.florals
                </p>
              </div>

              <div className="flex items-center gap-2">
                {category.videos.length > 0 && (
                  <div className="hidden sm:flex items-center bg-[#FAFAFA] border border-[#E6E6E6] rounded-full p-1 text-[11.5px] font-bold">
                    {[
                      { id: 'all', label: `All (${allItems.length})` },
                      { id: 'image', label: `Photos (${category.images.length})` },
                      { id: 'video', label: `Reels (${category.videos.length})` },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setFilter(tab.id);
                          setViewerIdx(null);
                        }}
                        className={`px-3 py-1 rounded-full transition-colors ${
                          filter === tab.id ? 'bg-[#0E0E0E] text-white' : 'text-[#555] hover:text-[#0E0E0E]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                )}

                <a
                  href={buildCategoryWhatsAppUrl({
                    categoryTitle: category.title,
                    mediaType: activeItem?.type || 'category',
                    mediaUrl: activeItem?.src || category.images[0] || '',
                    itemNumber: activeItem ? viewerIdx + 1 : null,
                    totalCount: activeItem ? filteredItems.length : category.totalCount,
                  })}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden md:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[12px] font-bold hover:bg-[#0E0E0E] hover:text-[#FFE347] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Order This
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close gallery"
                  className="w-9 h-9 rounded-full border border-[#E6E6E6] flex items-center justify-center hover:bg-[#0E0E0E] hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mobile-only filter pills so phone users can switch Photos / Reels easily */}
            {category.videos.length > 0 && (
              <div className="flex sm:hidden items-center gap-1.5 px-4 py-2.5 border-b border-[#EFEFEF] bg-[#FAFAFA] shrink-0 overflow-x-auto no-scrollbar">
                {[
                  { id: 'all', label: `All (${allItems.length})` },
                  { id: 'image', label: `Photos (${category.images.length})` },
                  { id: 'video', label: `Reels (${category.videos.length})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFilter(tab.id);
                      setViewerIdx(null);
                    }}
                    className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold whitespace-nowrap transition-colors ${
                      filter === tab.id ? 'bg-[#0E0E0E] text-white' : 'bg-white border border-[#E6E6E6] text-[#555]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}

            {/* Inner scrollable gallery grid OR full-size single item viewer */}
            {activeItem ? (
              <div className="relative flex-1 bg-[#0E0E0E] flex items-center justify-center p-4 min-h-[400px]">
                <button
                  type="button"
                  onClick={() => setViewerIdx(null)}
                  className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-white/15 text-white text-[12px] font-semibold hover:bg-white hover:text-[#0E0E0E] transition-colors"
                >
                  ← Back to Grid
                </button>

                <button
                  type="button"
                  onClick={() => setViewerIdx((viewerIdx - 1 + filteredItems.length) % filteredItems.length)}
                  aria-label="Previous item"
                  className="absolute left-3 sm:left-5 z-10 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-[#FFE347] hover:text-[#0E0E0E] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {activeItem.type === 'video' ? (
                  <video
                    key={activeItem.src}
                    src={activeItem.src}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="max-h-[70svh] max-w-full rounded-2xl shadow-2xl"
                  />
                ) : (
                  <img
                    key={activeItem.src}
                    src={activeItem.src}
                    alt={activeItem.label}
                    className="max-h-[70svh] max-w-full object-contain rounded-2xl shadow-2xl"
                  />
                )}

                <button
                  type="button"
                  onClick={() => setViewerIdx((viewerIdx + 1) % filteredItems.length)}
                  aria-label="Next item"
                  className="absolute right-3 sm:right-5 z-10 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-[#FFE347] hover:text-[#0E0E0E] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 flex flex-wrap items-center justify-center gap-2 z-10">
                  <span className="px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md text-white text-[11.5px] font-semibold">
                    {viewerIdx + 1} / {filteredItems.length}
                  </span>
                  <a
                    href={buildCategoryWhatsAppUrl({
                      categoryTitle: category.title,
                      mediaType: activeItem.type,
                      mediaUrl: activeItem.src,
                      itemNumber: viewerIdx + 1,
                      totalCount: filteredItems.length,
                    })}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[12px] font-extrabold hover:bg-white transition-colors shadow-lg whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Order This on WhatsApp
                  </a>
                  <Link
                    href={`/custom?category=${encodeURIComponent(category.id)}&ref=${encodeURIComponent(activeItem.type === 'image' ? activeItem.src : category.images[0] || '')}`}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-[12px] font-semibold hover:bg-white hover:text-[#0E0E0E] transition-colors whitespace-nowrap"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Customize
                  </Link>
                </div>
              </div>
            ) : (
              <div
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6"
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                  {filteredItems.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setViewerIdx(idx)}
                      className="group relative w-full aspect-[4/4.8] rounded-[16px] overflow-hidden bg-[#F5F5F5] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0E0E] shadow-sm"
                    >
                      {item.type === 'video' ? (
                        <>
                          <video
                            src={item.src}
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            onMouseEnter={(e) => e.currentTarget.play()}
                            onMouseLeave={(e) => e.currentTarget.pause()}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[10px] font-extrabold shadow">
                            <Film className="w-3 h-3" />
                            Reel
                          </span>
                        </>
                      ) : (
                        <>
                          <img
                            src={item.src}
                            alt={item.label}
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute bottom-2 right-2 z-10 w-7 h-7 rounded-full bg-white/90 text-[#0E0E0E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow">
                            <Images className="w-3.5 h-3.5" />
                          </span>
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
