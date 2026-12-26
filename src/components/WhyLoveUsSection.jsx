'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Flower2, Scissors, MessageCircle } from 'lucide-react';
import { BloomReveal, BLOOM_EASE } from './MotionPrimitives';

const FEATURES = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    desc: 'Same-day doorstep delivery across Deralakatte & Mangalore.',
  },
  {
    icon: Flower2,
    title: '100% Fresh Blooms',
    desc: 'Morning-sourced local & imported stems hand-conditioned daily.',
  },
  {
    icon: Scissors,
    title: 'Custom Bouquet Design',
    desc: 'Tailored wraps, colors, chocolates, cakes & car decor setups.',
  },
  {
    icon: MessageCircle,
    title: '24/7 WhatsApp Support',
    desc: 'Instant DM & chat ordering directly with our local florists.',
  },
];

export default function WhyLoveUsSection() {
  return (
    <section className="w-full bg-white py-20 md:py-28">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="text-center max-w-[560px] mx-auto mb-12 md:mb-14">
          <BloomReveal>
            <h2 className="text-[36px] md:text-[46px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#0E0E0E]">
              Why Customers Love Us
            </h2>
          </BloomReveal>
          <BloomReveal delay={0.08}>
            <p className="mt-3 text-[13.5px] md:text-[14.5px] leading-[1.6] text-[#6B6B6B]">
              Thoughtful details, aesthetic Korean wraps, and punctual local service that makes every surprise unforgettable.
            </p>
          </BloomReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: BLOOM_EASE }}
                whileHover={{ y: -6 }}
                className="group rounded-[18px] border border-[#E6E6E6] bg-white px-6 py-8 md:py-9 text-center flex flex-col items-center hover:border-[#0E0E0E] hover:shadow-[0_18px_40px_rgba(14,14,14,0.06)] transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-full bg-[#FAFAFA] border border-[#E6E6E6] flex items-center justify-center mb-5 text-[#0E0E0E] group-hover:bg-[#FFE347] group-hover:border-[#FFE347] transition-colors duration-200">
                  <Icon className="w-5 h-5" strokeWidth={1.9} />
                </div>
                <h3 className="text-[16px] font-bold text-[#0E0E0E] tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.55] text-[#6B6B6B] max-w-[210px]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
