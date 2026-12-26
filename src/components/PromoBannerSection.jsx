'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Flower, Gift } from 'lucide-react';
import { PaintedBannerStrip, BLOOM_EASE } from './MotionPrimitives';

export default function PromoBannerSection({ onClaimOffer }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.04, 1.08]);

  return (
    <section
      ref={ref}
      className="relative w-full min-h-[460px] sm:min-h-[540px] md:min-h-[680px] overflow-hidden bg-[#93B9DA] flex flex-col justify-end"
    >
      {/* Full-bleed dreamy parallax hand holding daisy photograph */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src="https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798299965/petale/images/promo-hand-daisy.jpg"
          alt="Hand wearing silver rings holding a fresh white daisy against a soft blue sky"
          className="w-full h-full object-cover object-[center_35%]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/15 pointer-events-none" />
      </motion.div>

      {/* Torn painted yellow horizontal offer strip across lower third */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: BLOOM_EASE }}
        className="relative z-10 w-full mb-10 md:mb-14"
      >
        <PaintedBannerStrip>
          <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-6 md:py-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 items-center">
            {/* Column 1: Buy 1 */}
            <div className="flex items-center justify-center md:justify-start gap-4 md:pr-8 md:border-r border-dashed border-[#0E0E0E]/30">
              <motion.div
                whileHover={{ rotate: 18, scale: 1.08 }}
                className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white text-[#0E0E0E] flex items-center justify-center shadow-sm shrink-0"
              >
                <Flower className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
              </motion.div>
              <div>
                <p className="text-[22px] md:text-[26px] font-extrabold tracking-[-0.02em] leading-none text-[#0E0E0E]">
                  Buy 1
                </p>
                <p className="text-[12.5px] md:text-[13px] font-medium text-[#0E0E0E]/75 mt-1">
                  Handpicked Bouquet
                </p>
              </div>
            </div>

            {/* Column 2: Get 1 */}
            <div className="flex items-center justify-center gap-4 md:px-8 md:border-r border-dashed border-[#0E0E0E]/30">
              <motion.div
                whileHover={{ rotate: -18, scale: 1.08 }}
                className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white text-[#0E0E0E] flex items-center justify-center shadow-sm shrink-0"
              >
                <Gift className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
              </motion.div>
              <div>
                <p className="text-[22px] md:text-[26px] font-extrabold tracking-[-0.02em] leading-none text-[#0E0E0E]">
                  Get 1
                </p>
                <p className="text-[12.5px] md:text-[13px] font-medium text-[#0E0E0E]/75 mt-1">
                  Free Mini Rose Stem + Note
                </p>
              </div>
            </div>

            {/* Column 3: You Deserve It CTA */}
            <button
              type="button"
              onClick={onClaimOffer}
              className="group flex flex-col items-center md:items-end justify-center md:pl-8 text-center md:text-right cursor-pointer"
            >
              <span className="font-script text-[22px] md:text-[25px] leading-none text-[#0E0E0E]/85 -mb-1">
                Treat Yourself
              </span>
              <span className="text-[24px] md:text-[30px] font-extrabold tracking-[-0.03em] text-[#0E0E0E] group-hover:translate-x-1 transition-transform">
                You Deserve It →
              </span>
            </button>
          </div>
        </PaintedBannerStrip>
      </motion.div>
    </section>
  );
}
