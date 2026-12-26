'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Leaf, MapPin, MessageCircle } from 'lucide-react';
import { BLOOM_EASE } from './MotionPrimitives';
import { buildSingleItemWhatsAppUrl, formatINR } from '../lib/whatsapp';

export default function DetailModal({ item, onClose, onAdd }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.35, ease: BLOOM_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] rounded-[26px] bg-white overflow-hidden shadow-2xl border border-[#E6E6E6]"
          >
            <div className="relative aspect-[4/3] bg-[#F5F5F5] overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                style={{ filter: item.filter || 'none' }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close detail preview"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-[#0E0E0E] flex items-center justify-center hover:bg-[#0E0E0E] hover:text-white transition-colors shadow"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3.5 left-3.5 px-3 py-1 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[11.5px] font-extrabold shadow-sm">
                {item.kind === 'stem' ? 'Individual Stem' : 'Signature Bouquet'}
              </span>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-[22px] font-extrabold tracking-[-0.02em] text-[#0E0E0E]">
                    {item.name}
                  </h3>
                  {item.meaning && (
                    <p className="text-[12px] font-semibold text-[#6B6B6B] flex items-center gap-1 mt-0.5">
                      <Leaf className="w-3 h-3 text-[#4C6B57]" />
                      Symbolizes: {item.meaning}
                    </p>
                  )}
                </div>
                <p className="text-[20px] font-extrabold text-[#0E0E0E]">
                  ₹{item.price}
                </p>
              </div>

              <p className="mt-3 text-[13.5px] leading-[1.6] text-[#6B6B6B]">
                {item.description ||
                  `Freshly sourced ${item.name.toLowerCase()} stem conditioned by hand at Petal'e Florals. Combine multiple stems for a custom Korean-wrapped bouquet.`}
              </p>

              <p className="mt-4 text-[11.5px] font-medium text-[#6B6B6B] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0E0E0E]" />
                Available for pickup &amp; same-day delivery in Deralakatte, Mangalore.
              </p>

              <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onAdd(item);
                    onClose();
                  }}
                  className="flex-1 h-12 rounded-full bg-[#0E0E0E] text-white text-[13px] font-bold flex items-center justify-center gap-2 hover:bg-[#1f1f1f] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add to Bag ({formatINR(item.price)})
                </button>
                <a
                  href={buildSingleItemWhatsAppUrl(item)}
                  target="_blank"
                  rel="noreferrer"
                  className="h-12 px-5 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[13px] font-bold flex items-center justify-center gap-1.5 hover:bg-[#0E0E0E] hover:text-[#FFE347] transition-colors shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
