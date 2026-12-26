'use client';

import React from 'react';
import { Flower2 } from 'lucide-react';

const ITEMS = [
  'Freshly Handpicked, Beautifully Delivered',
  'Elegant Blooms for Every Moment',
  'Say It With Flowers',
  'Same-Day Delivery in Deralakatte & Mangalore',
  'Custom Bouquets & Gift Hampers',
  'Follow @petale.florals',
];

export default function MarqueeBanner() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative w-full bg-[#FFE347] border-y border-[#0E0E0E]/10 overflow-hidden py-3.5 md:py-4 select-none z-10"
      aria-label="Petal'e highlights"
    >
      <div className="marquee-track animate-marquee-slow flex items-center gap-8 md:gap-12">
        {repeated.map((text, i) => (
          <div
            key={i}
            className="flex items-center gap-8 md:gap-12 shrink-0 text-[#0E0E0E]"
          >
            <span className="text-[18px] md:text-[24px] font-semibold tracking-[-0.015em] whitespace-nowrap">
              {text}
            </span>
            <Flower2 className="w-4 h-4 md:w-5 md:h-5 opacity-60 shrink-0" strokeWidth={2} />
          </div>
        ))}
      </div>
    </div>
  );
}
