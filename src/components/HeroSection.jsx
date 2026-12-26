'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BrushStrokeV, FloatingPetals, MagneticPill, BLOOM_EASE } from './MotionPrimitives';

export default function HeroSection({ onExplore, onOpenCustomOrder }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Layered editorial parallax on scroll
  const flowerY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const flowerScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const brushScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full min-h-[100svh] md:h-[100svh] md:min-h-[680px] max-h-[960px] bg-white overflow-hidden flex flex-col items-center justify-between pt-[76px] sm:pt-20 md:pt-[86px] pb-5 sm:pb-6 md:pb-8"
    >
      {/* Painted giant butter-yellow V brush stroke backdrop */}
      <motion.div
        style={{ scale: brushScale }}
        className="absolute inset-0 z-[1] pointer-events-none flex items-start justify-center"
      >
        <BrushStrokeV className="w-full h-full min-w-[540px] sm:min-w-[780px] md:min-w-full object-cover" />
      </motion.div>

      {/* Subtle ambient drifting petals */}
      <FloatingPetals />

      {/* Giant stacked editorial headline */}
      <motion.div
        style={{ y: headlineY }}
        className="relative z-[3] w-full flex flex-col items-center text-center select-none px-3 sm:px-4 mt-2 md:mt-2"
      >
        <h1 className="font-display-tight uppercase text-[#0E0E0E] flex flex-col items-center">
          <span className="overflow-hidden block">
            <motion.span
              className="block text-[clamp(3.85rem,20vw,5.4rem)] md:text-[clamp(4.1rem,12.8vw,10.6rem)] leading-[0.84] tracking-[-0.015em]"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.85, ease: BLOOM_EASE, delay: 0.22 }}
            >
              FRESH
            </motion.span>
          </span>
          <span className="overflow-hidden block -mt-[0.025em]">
            <motion.span
              className="block text-[clamp(3.85rem,20vw,5.4rem)] md:text-[clamp(4.1rem,12.8vw,10.6rem)] leading-[0.84] tracking-[-0.01em] whitespace-nowrap"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.88, ease: BLOOM_EASE, delay: 0.34 }}
            >
              PETAL&apos;E
            </motion.span>
          </span>
        </h1>
      </motion.div>

      {/* Real Petal'e bouquet cutout: cleanly in-flow on mobile (zero overlap!), absolute dead-center on desktop */}
      <motion.div
        style={{ y: flowerY, scale: flowerScale }}
        initial={{ opacity: 0, scale: 0.9, y: 36 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.0, ease: BLOOM_EASE, delay: 0.42 }}
        className="pointer-events-none relative md:absolute md:inset-x-0 md:bottom-0 z-[5] flex justify-center items-end w-full -my-3 sm:-my-2 md:my-0 flex-1 md:flex-none"
      >
        <motion.img
          src="https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798299963/petale/images/hero-bouquet.png"
          alt="Signature Petal'e fresh flower bouquet"
          className="w-[min(86vw,340px)] sm:w-[370px] md:w-[clamp(290px,42vw,520px)] h-auto max-h-[43svh] sm:max-h-[46svh] md:max-h-[63svh] object-contain object-bottom hero-flower-shadow select-none md:translate-y-4"
          draggable={false}
          animate={{ rotate: [0, 0.55, 0, -0.55, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Foreground bottom copy + dual pill CTAs floating cleanly above the fold */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: BLOOM_EASE, delay: 0.65 }}
        className="relative z-[8] flex flex-col items-center text-center px-4 sm:px-5 max-w-[540px] w-full"
      >
        <p className="text-[12.5px] sm:text-[13.5px] md:text-[16px] leading-[1.35] font-bold text-[#0E0E0E] bg-white/85 md:bg-white/80 backdrop-blur-[4px] rounded-2xl px-3.5 sm:px-4 py-1.5 shadow-[0_2px_14px_rgba(255,255,255,0.65)] max-w-[330px] sm:max-w-none">
          Handpicked Flowers Crafted into Unforgettable Arrangements, Designed with Love and Care.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-3 md:mt-3.5">
          <MagneticPill
            href="/custom"
            className="h-10 md:h-11 px-5 sm:px-7 rounded-full bg-[#0E0E0E] text-white text-[12.5px] sm:text-[13px] font-semibold hover:bg-[#1f1f1f] transition-colors shadow-[0_10px_24px_rgba(0,0,0,0.22)] whitespace-nowrap"
          >
            Order Now
          </MagneticPill>

          <MagneticPill
            onClick={onExplore}
            className="h-10 md:h-11 px-5 sm:px-7 rounded-full bg-white/95 backdrop-blur-sm text-[#0E0E0E] border border-[#0E0E0E]/20 text-[12.5px] sm:text-[13px] font-semibold hover:border-[#0E0E0E] hover:bg-[#FFE347] transition-all shadow-[0_6px_18px_rgba(0,0,0,0.08)] whitespace-nowrap"
          >
            View Collection
          </MagneticPill>
        </div>

        <p className="mt-2.5 text-[10px] sm:text-[10.5px] font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#0E0E0E]/70 bg-white/85 px-3 py-0.5 rounded-full whitespace-nowrap">
          Deralakatte, Mangalore · @petale.florals
        </p>
      </motion.div>
    </section>
  );
}
