'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle, SlidersHorizontal } from 'lucide-react';
import { BLOOM_EASE } from './MotionPrimitives';
import { buildCartWhatsAppUrl, formatINR } from '../lib/whatsapp';

export default function CartDrawer({ open, onClose, items, onUpdateQty, onRemove, onClear }) {
  const [note, setNote] = useState('');

  // Exact integer INR arithmetic
  const subtotal = items.reduce(
    (sum, item) => sum + Math.round(Number(item.price) || 0) * Math.max(1, Math.round(Number(item.qty) || 1)),
    0
  );

  const whatsappUrl = buildCartWhatsAppUrl({ items, note });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] bg-black/45 backdrop-blur-sm flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: BLOOM_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[420px] h-full bg-white shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E6E6E6] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png"
                  alt="Petal'e emblem"
                  className="w-9 h-9 rounded-full object-cover ring-1 ring-[#0E0E0E]/15 shrink-0"
                />
                <div>
                  <h2 className="text-[16px] font-extrabold text-[#0E0E0E] leading-tight">
                    Your Bouquet Bag
                  </h2>
                  <p className="text-[11.5px] text-[#6B6B6B]">
                    Deralakatte &amp; Mangalore same-day wrap
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bouquet bag"
                className="w-9 h-9 rounded-full border border-[#E6E6E6] flex items-center justify-center hover:bg-[#0E0E0E] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#FAFAFA] border border-dashed border-[#D4D4D4] flex items-center justify-center mb-4 text-[#6B6B6B]">
                    <ShoppingBag className="w-6 h-6" strokeWidth={1.6} />
                  </div>
                  <p className="text-[15px] font-bold text-[#0E0E0E]">Your bag is empty</p>
                  <p className="mt-1.5 text-[13px] text-[#6B6B6B] max-w-[230px]">
                    Add a signature bouquet, tap any stem from our 55-bloom display, or customize your own.
                  </p>
                  <Link
                    href="/custom"
                    onClick={onClose}
                    className="mt-5 inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[12.5px] font-bold hover:bg-[#0E0E0E] hover:text-[#FFE347] transition-colors"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Build Custom Bouquet
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="flex items-center gap-3.5 p-3 rounded-2xl border border-[#E6E6E6] bg-[#FAFAFA]/60"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 bg-white"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[14px] font-bold text-[#0E0E0E] truncate">
                          {item.name}
                        </h4>
                        <p className="text-[12px] text-[#6B6B6B]">
                          ₹{item.price} {item.kind === 'stem' ? 'per stem' : ''}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="w-6 h-6 rounded-full border border-[#D4D4D4] bg-white flex items-center justify-center hover:border-[#0E0E0E]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-[12.5px] font-bold w-5 text-center">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="w-6 h-6 rounded-full border border-[#D4D4D4] bg-white flex items-center justify-center hover:border-[#0E0E0E]"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end justify-between self-stretch py-0.5">
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#999] hover:text-[#0E0E0E] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-[13px] font-extrabold text-[#0E0E0E]">
                          ₹{item.price * item.qty}
                        </span>
                      </div>
                    </motion.div>
                  ))}

                  <div className="pt-3">
                    <label
                      htmlFor="gift-note"
                      className="block text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#6B6B6B] mb-2"
                    >
                      Personal Card Note (Free)
                    </label>
                    <textarea
                      id="gift-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Write a sweet message to tuck inside the wrap..."
                      className="w-full rounded-2xl border border-[#E6E6E6] px-3.5 py-2.5 text-[13px] focus:outline-none focus:border-[#0E0E0E] resize-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E6E6E6] bg-[#FAFAFA] space-y-2.5">
                <div className="flex items-center justify-between text-[14px] pb-1">
                  <span className="text-[#6B6B6B] font-medium">Estimated Subtotal</span>
                  <span className="text-[20px] font-extrabold text-[#0E0E0E] tabular-nums">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full h-12 rounded-full bg-[#0E0E0E] text-white text-[13.5px] font-bold flex items-center justify-center gap-2 hover:bg-[#FFE347] hover:text-[#0E0E0E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp
                </a>
                <div className="flex items-center gap-2">
                  <Link
                    href="/custom"
                    onClick={onClose}
                    className="flex-1 h-10 rounded-full border border-[#E6E6E6] bg-white text-[#0E0E0E] text-[12px] font-semibold flex items-center justify-center gap-1.5 hover:border-[#0E0E0E] transition-colors"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Customize Order
                  </Link>
                  <button
                    type="button"
                    onClick={onClear}
                    className="h-10 px-4 rounded-full border border-[#E6E6E6] bg-white text-[#6B6B6B] text-[12px] font-semibold hover:border-[#0E0E0E] hover:text-[#0E0E0E] transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
