'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Heart, Instagram, ArrowUpRight, Film, Images } from 'lucide-react';
import { BloomReveal, MagneticPill, BLOOM_EASE } from './MotionPrimitives';

function BentoCard({ item, className = '', index, onOpen, tall = false }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.06, 0.36), ease: BLOOM_EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpen(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(item);
        }
      }}
      aria-label={`Open ${item.title} ${item.type}`}
      className={`group relative overflow-hidden rounded-[22px] bg-[#111] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0E0E] shadow-[0_12px_34px_rgba(14,14,14,0.08)] hover:shadow-[0_24px_56px_rgba(14,14,14,0.18)] transition-shadow duration-300 ${className}`}
    >
      {/* Real video support if MP4 provided, otherwise Ken Burns animated photo */}
      {item.video ? (
        <video
          src={item.video}
          poster={item.image}
          muted
          loop
          playsInline
          autoPlay
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
      ) : (
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08] ${
            item.type === 'reel' ? 'animate-reel-pan' : ''
          }`}
        />
      )}

      {/* Rich readable gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 transition-opacity duration-300 group-hover:from-black/90" />

      {/* Top row: Reel/Post pill + Play indicator */}
      <div className="relative z-10 flex items-center justify-between p-4 md:p-5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0E0E0E] text-[11px] font-bold shadow-sm">
          {item.type === 'reel' ? (
            <Film className="w-3 h-3" strokeWidth={2.4} />
          ) : (
            <Images className="w-3 h-3" strokeWidth={2.4} />
          )}
          {item.tag}
        </span>

        {item.type === 'reel' && (
          <motion.span
            animate={{ scale: hovered ? 1.12 : 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#FFE347] text-[#0E0E0E] flex items-center justify-center shadow-lg"
          >
            <Play className="w-3.5 h-3.5 md:w-4 md:h-4 fill-[#0E0E0E] ml-0.5" />
          </motion.span>
        )}
      </div>

      {/* Bottom meta: Title, subtle caption on tall/wide cards, likes */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-4 md:p-5 text-white">
        <h3
          className={`font-extrabold tracking-[-0.02em] leading-tight ${
            tall ? 'text-[22px] md:text-[26px]' : 'text-[16px] md:text-[18px]'
          }`}
        >
          {item.title}
        </h3>
        {tall && (
          <p className="mt-1.5 text-[13px] leading-[1.45] text-white/80 max-w-[300px]">
            {item.caption}
          </p>
        )}

        <div className="mt-3 flex items-center justify-between text-[11.5px] font-semibold text-white/85">
          <span className="inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 fill-[#FFE347] text-[#FFE347]" />
            {item.likes}
          </span>
          <span className="inline-flex items-center gap-1 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[#FFE347]">
            Watch <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Subtle animated reel progress bar on hover */}
        {item.type === 'reel' && (
          <div className="mt-3 h-[2px] w-full bg-white/25 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#FFE347]"
              initial={{ width: '18%' }}
              animate={{ width: hovered ? '100%' : '22%' }}
              transition={{ duration: hovered ? 3.2 : 0.4, ease: 'linear' }}
            />
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function InstaBentoSection({ reels, onSelectReel }) {
  const [heroReel, r2, r3, r4, r5, r6] = reels;

  return (
    <section
      id="reels"
      className="w-full bg-[#FAFAFA] py-20 md:py-28 border-b border-[#E6E6E6] scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Editorial Heading Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <BloomReveal>
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#0E0E0E] bg-[#FFE347] px-3 py-1 rounded-full mb-3">
                <Instagram className="w-3.5 h-3.5" />
                Live From @petale.florals
              </span>
            </BloomReveal>
            <BloomReveal delay={0.05}>
              <h2 className="text-[36px] md:text-[46px] font-extrabold tracking-[-0.03em] leading-[1.05] text-[#0E0E0E]">
                Reels &amp; Fresh Moments
              </h2>
            </BloomReveal>
          </div>

          <BloomReveal delay={0.1}>
            <p className="text-[13.5px] md:text-[14.5px] leading-[1.6] text-[#6B6B6B] max-w-[360px]">
              Behind-the-scenes wrapping, daily bloom arrivals, and surprise setups from our Deralakatte studio. Tap any card to watch.
            </p>
          </BloomReveal>
        </div>

        {/* Seamless 12-column asymmetric Bento Grid (zero orphan gaps across breakpoints) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 sm:auto-rows-[230px] md:auto-rows-[255px] gap-3.5 sm:gap-4 md:gap-5">
          {/* Tall Hero Reel (4 cols x 2 rows) */}
          {heroReel && (
            <BentoCard
              item={heroReel}
              index={0}
              onOpen={onSelectReel}
              tall
              className="h-[340px] sm:h-auto sm:col-span-2 sm:row-span-2 md:col-span-4 md:row-span-2"
            />
          )}

          {/* Top Middle Wide Reel (5 cols x 1 row) */}
          {r2 && (
            <BentoCard
              item={r2}
              index={1}
              onOpen={onSelectReel}
              className="h-[220px] sm:h-auto md:col-span-5"
            />
          )}

          {/* Top Right Compact Photo (3 cols x 1 row) */}
          {r3 && (
            <BentoCard
              item={r3}
              index={2}
              onOpen={onSelectReel}
              className="h-[220px] sm:h-auto md:col-span-3"
            />
          )}

          {/* Middle Right-ish Compact Reel (4 cols x 1 row) */}
          {r4 && (
            <BentoCard
              item={r4}
              index={3}
              onOpen={onSelectReel}
              className="h-[220px] sm:h-auto md:col-span-4"
            />
          )}

          {/* Middle Yellow Brand CTA Bento Tile (4 cols x 1 row) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.65, delay: 0.22, ease: BLOOM_EASE }}
            className="min-h-[210px] sm:min-h-0 md:col-span-4 rounded-[22px] bg-[#FFE347] paint-grain p-5 sm:p-6 md:p-7 flex flex-col justify-between border border-[#0E0E0E]/10 shadow-[0_12px_30px_rgba(14,14,14,0.06)]"
          >
            <div className="flex items-start justify-between">
              <img
                src="https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png"
                alt="Petal'e Florals profile logo"
                className="w-12 h-12 rounded-full object-cover shadow-md ring-2 ring-[#0E0E0E]/15"
              />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0E0E0E]/70">
                Daily Reels
              </span>
            </div>

            <div>
              <p className="text-[22px] md:text-[25px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#0E0E0E]">
                @petale.florals
              </p>
              <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#0E0E0E]/75">
                Watch fresh unboxings, Korean bouquet wraps &amp; surprise deliveries across Mangalore.
              </p>

              <MagneticPill
                href="https://instagram.com/petale.florals"
                target="_blank"
                rel="noreferrer"
                className="mt-4 h-10 px-5 rounded-full bg-[#0E0E0E] text-white text-[12.5px] font-bold hover:bg-white hover:text-[#0E0E0E] transition-colors gap-1.5"
              >
                Follow on Instagram
                <ArrowUpRight className="w-3.5 h-3.5" />
              </MagneticPill>
            </div>
          </motion.div>

          {/* Bottom Balanced Row: 6 + 6 cols */}
          {r5 && (
            <BentoCard
              item={r5}
              index={4}
              onOpen={onSelectReel}
              className="h-[220px] sm:h-auto md:col-span-6"
            />
          )}

          {r6 && (
            <BentoCard
              item={r6}
              index={5}
              onOpen={onSelectReel}
              className="h-[220px] sm:h-auto md:col-span-6"
            />
          )}
        </div>
      </div>
    </section>
  );
}
