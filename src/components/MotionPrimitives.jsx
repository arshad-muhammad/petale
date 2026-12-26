'use client';

import React, { useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

/**
 * Custom butter-smooth floral easing curve (fast organic bloom, gentle settle)
 */
export const BLOOM_EASE = [0.22, 1, 0.36, 1];

/**
 * Crisp upward floral reveal on scroll
 */
export function BloomReveal({ children, delay = 0, y = 26, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay, ease: BLOOM_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Tactile magnetic pill button that softly follows the cursor
 */
export function MagneticPill({ children, className = '', onClick, type = 'button', href, target, rel }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.22;
    x.set(relX);
    y.set(relY);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        target={target}
        rel={rel}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileTap={{ scale: 0.96 }}
        style={{ x: springX, y: springY }}
        className={`inline-flex items-center justify-center cursor-pointer ${className}`}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
      style={{ x: springX, y: springY }}
      className={`inline-flex items-center justify-center cursor-pointer ${className}`}
    >
      {children}
    </motion.button>
  );
}

/**
 * Hand-painted giant yellow dry-brush "V" stroke matching the editorial hero.
 * Animates as two sweeping acrylic brush strokes painting themselves onto the canvas.
 */
export function BrushStrokeV({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1440 960"
      fill="none"
      preserveAspectRatio="xMidYMin slice"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <filter id="dryBrush" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035 0.14"
            numOctaves="3"
            seed="11"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="18"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <linearGradient id="paintYellowLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE64D" />
          <stop offset="55%" stopColor="#FFE033" />
          <stop offset="100%" stopColor="#FCD328" />
        </linearGradient>
        <linearGradient id="paintYellowRight" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE64D" />
          <stop offset="60%" stopColor="#FFDE32" />
          <stop offset="100%" stopColor="#F7CE22" />
        </linearGradient>
      </defs>

      <g filter="url(#dryBrush)">
        {/* Left main brush stroke sweeping down-right */}
        <motion.path
          d="M -60 -40 L 185 -50 L 650 960 L 420 960 Z"
          fill="url(#paintYellowLeft)"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
        />
        {/* Left dry-brush bristle streaks */}
        <motion.path
          d="M 160 -20 L 218 -20 L 685 955 L 652 965 Z"
          fill="#FFE85A"
          opacity="0.72"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.08, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
        />
        <motion.path
          d="M -20 90 L 38 70 L 460 940 L 428 960 Z"
          fill="#FFE23D"
          opacity="0.55"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.12, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        />

        {/* Right main brush stroke sweeping down-left */}
        <motion.path
          d="M 1500 -40 L 1255 -50 L 790 960 L 1020 960 Z"
          fill="url(#paintYellowRight)"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
        />
        {/* Right dry-brush bristle streaks */}
        <motion.path
          d="M 1280 -20 L 1222 -20 L 755 955 L 788 965 Z"
          fill="#FFE85A"
          opacity="0.72"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.08, ease: [0.16, 1, 0.3, 1], delay: 0.26 }}
        />
        <motion.path
          d="M 1460 90 L 1402 70 L 980 940 L 1012 960 Z"
          fill="#FFE23D"
          opacity="0.55"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.12, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
        />

        {/* Subtle bottom painted crossover accent */}
        <motion.path
          d="M 520 820 Q 720 865 920 820 L 980 960 L 460 960 Z"
          fill="#FFE347"
          opacity="0.4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.42 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        />
      </g>
    </svg>
  );
}

/**
 * Hand-torn yellow paint strip used across the full-bleed promo banner
 */
export function PaintedBannerStrip({ children, className = '' }) {
  return (
    <div className={`relative w-full ${className}`}>
      {/* Torn jagged top SVG edge */}
      <svg
        viewBox="0 0 1440 34"
        preserveAspectRatio="none"
        className="w-full h-5 md:h-7 block -mb-[1px]"
        aria-hidden="true"
      >
        <path
          d="M0,18 L34,12 L72,22 L118,8 L164,19 L212,11 L268,24 L318,9 L378,20 L432,12 L490,23 L548,7 L612,18 L668,10 L728,22 L788,9 L846,19 L908,11 L966,24 L1026,8 L1086,20 L1146,12 L1204,22 L1264,7 L1322,19 L1382,11 L1440,21 L1440,34 L0,34 Z"
          fill="#FFE347"
        />
      </svg>

      {/* Main painted strip body */}
      <div className="bg-[#FFE347] paint-grain relative">{children}</div>

      {/* Torn jagged bottom SVG edge */}
      <svg
        viewBox="0 0 1440 34"
        preserveAspectRatio="none"
        className="w-full h-5 md:h-7 block -mt-[1px]"
        aria-hidden="true"
      >
        <path
          d="M0,0 L1440,0 L1440,14 L1388,24 L1326,11 L1268,26 L1208,13 L1144,23 L1086,9 L1024,25 L964,12 L904,22 L842,8 L784,23 L724,11 L662,25 L604,13 L544,24 L486,9 L424,22 L366,11 L308,26 L246,13 L188,22 L126,9 L68,24 L0,13 Z"
          fill="#FFE347"
        />
      </svg>
    </div>
  );
}

/**
 * Ambient micro-floating petals scattered subtly in the hero edges
 */
const PETALS = [
  { left: '8%', top: '24%', size: 12, rotate: -25, dur: 9, delay: 0.2, color: '#8FA9FF' },
  { left: '89%', top: '28%', size: 10, rotate: 38, dur: 11, delay: 0.8, color: '#FFE347' },
  { left: '16%', top: '72%', size: 9, rotate: 16, dur: 10, delay: 1.1, color: '#7896FA' },
  { left: '83%', top: '68%', size: 13, rotate: -42, dur: 12, delay: 0.5, color: '#A5B8FF' },
  { left: '28%', top: '16%', size: 8, rotate: 52, dur: 8.5, delay: 1.6, color: '#FFEA61' },
  { left: '72%', top: '18%', size: 9, rotate: -14, dur: 9.5, delay: 0.9, color: '#8DA7FF' },
];

export function FloatingPetals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[6]" aria-hidden="true">
      {PETALS.map((p, idx) => (
        <motion.span
          key={idx}
          className="absolute rounded-full opacity-55"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size * 0.55,
            background: p.color,
            borderRadius: '60% 40% 60% 40%',
            filter: 'blur(0.3px)',
          }}
          initial={{ opacity: 0, scale: 0.4, rotate: p.rotate }}
          animate={{
            opacity: [0, 0.55, 0.35, 0.55, 0],
            y: [-8, -26, -12, 14, -8],
            x: [0, 14, -6, 10, 0],
            rotate: [p.rotate, p.rotate + 60, p.rotate + 120, p.rotate + 210],
            scale: [0.6, 1, 0.9, 1, 0.6],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Interactive 3D perspective tilt wrapper for bouquet cards
 */
export function TiltCard({ children, className = '' }) {
  const [style, setStyle] = useState({ rotateX: 0, rotateY: 0 });
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({ rotateX: -py * 7, rotateY: px * 7 });
  };

  const onLeave = () => setStyle({ rotateX: 0, rotateY: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={style}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      style={{ transformStyle: 'preserve-3d', perspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
