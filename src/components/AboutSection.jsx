'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Flower2, Scissors, Bike, PackageCheck, HeartHandshake } from 'lucide-react';
import { BloomReveal, BLOOM_EASE } from './MotionPrimitives';

const VALUES = [
  {
    icon: Flower2,
    title: 'Freshness',
    text: 'We source morning-fresh roses, lilies, orchids, and imported blooms so every petal stays radiant longer.',
  },
  {
    icon: Scissors,
    title: 'Craftsmanship',
    text: 'Every bouquet is hand-wrapped in modern Korean and matte papers with signature color harmony.',
  },
  {
    icon: Bike,
    title: 'Deralakatte Delivery',
    text: 'Punctual doorstep delivery across Deralakatte, University Road, Konaje, and wider Mangalore.',
  },
  {
    icon: PackageCheck,
    title: 'Gifting & Decor',
    text: 'Pair blooms with cakes, chocolates, lucky bamboo, soft toys, custom hampers, or birthday car decor.',
  },
  {
    icon: HeartHandshake,
    title: 'Thoughtful Care',
    text: 'Every stem is conditioned by hand and finished with a personal note card crafted with warmth.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-white border-b border-[#E6E6E6] scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left photographic column framed by subtle editorial hairline */}
        <div className="lg:col-span-6 p-4 sm:p-6 md:p-10 lg:p-12 lg:border-r border-[#E6E6E6] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: BLOOM_EASE }}
            className="relative w-full aspect-[4/4.6] max-h-[520px] md:max-h-[600px] rounded-[20px] md:rounded-[24px] overflow-hidden group shadow-[0_18px_46px_rgba(14,14,14,0.08)]"
          >
            <img
              src="https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798299958/petale/about-us-img.jpg"
              alt="Fresh lilac-wrapped lily and chrysanthemum bouquet inside Petal'e studio, Deralakatte"
              className="w-full h-full object-cover object-[center_28%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.6, ease: BLOOM_EASE }}
              className="absolute bottom-3 left-3 right-3 md:bottom-4 md:left-4 md:right-4 flex items-center justify-between gap-2.5 md:gap-3 bg-white/92 backdrop-blur-md rounded-2xl px-3 py-2.5 md:px-3.5 md:py-3 text-[#0E0E0E]"
            >
              <div className="flex items-center gap-2.5 md:gap-3 min-w-0">
                <img
                  src="https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png"
                  alt="Petal'e emblem"
                  className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover ring-1 ring-[#0E0E0E]/15 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[10px] md:text-[10.5px] font-bold uppercase tracking-[0.11em] md:tracking-[0.12em] text-[#6B6B6B] truncate">
                    NM Complex · University Rd
                  </p>
                  <p className="text-[12px] md:text-[13px] font-bold leading-snug line-clamp-2 md:truncate">
                    Opp. Badriya Jumah Masjid, Deralakatte
                  </p>
                </div>
              </div>
              <span className="shrink-0 px-2 py-1 md:px-2.5 rounded-full bg-[#FFE347] text-[11.5px] md:text-[12px] font-extrabold">
                ★ 4.9
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Right About Us editorial list column */}
        <div className="lg:col-span-6 p-5 sm:p-6 md:p-10 lg:p-14 flex flex-col justify-center">
          <BloomReveal>
            <h2 className="text-[30px] sm:text-[36px] md:text-[46px] font-extrabold tracking-[-0.03em] leading-[1.05] text-[#0E0E0E] mb-6 md:mb-10">
              About Us
            </h2>
          </BloomReveal>

          <div className="space-y-6 md:space-y-7">
            {VALUES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <BloomReveal key={item.title} delay={idx * 0.06} y={16}>
                  <div className="group flex flex-col gap-1.5 pl-1 transition-transform duration-300 hover:translate-x-1">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full border border-[#E6E6E6] bg-[#FAFAFA] flex items-center justify-center text-[#0E0E0E] group-hover:bg-[#FFE347] group-hover:border-[#FFE347] transition-colors duration-200">
                        <Icon className="w-3.5 h-3.5" strokeWidth={2.2} />
                      </span>
                      <h3 className="text-[14px] md:text-[15px] font-bold text-[#0E0E0E]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] leading-[1.58] text-[#6B6B6B] max-w-[470px]">
                      {item.text}
                    </p>
                  </div>
                </BloomReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
