'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  Instagram,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ExternalLink,
} from 'lucide-react';
import { BLOOM_EASE } from './MotionPrimitives';

export default function ReelLightboxModal({ reel, reels, onClose, onNavigate }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!reel) return;
    setPlaying(true);

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reel, onClose, onNavigate]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (v) {
      if (v.paused) {
        v.play();
        setPlaying(true);
      } else {
        v.pause();
        setPlaying(false);
      }
    } else {
      setPlaying((p) => !p);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (v) v.muted = !muted;
    setMuted((m) => !m);
  };

  const currentIdx = reel ? reels.findIndex((r) => r.id === reel.id) : -1;

  return (
    <AnimatePresence>
      {reel && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          {/* Prev arrow (desktop) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(-1);
            }}
            aria-label="Previous reel"
            className="hidden sm:flex absolute left-5 md:left-10 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-[#FFE347] hover:text-[#0E0E0E] items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Vertical 9:16-style dark glass Reel card */}
          <motion.div
            key={reel.id}
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.34, ease: BLOOM_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[400px] aspect-[9/15.2] max-h-[86svh] rounded-[28px] overflow-hidden bg-[#111] shadow-2xl border border-white/15 flex flex-col justify-between"
          >
            {/* Background Video or Ken Burns Image Preview */}
            {reel.video ? (
              <video
                ref={videoRef}
                src={reel.video}
                poster={reel.image}
                autoPlay
                loop
                muted={muted}
                playsInline
                onClick={togglePlay}
                className="absolute inset-0 w-full h-full object-cover cursor-pointer"
              />
            ) : (
              <img
                src={reel.image}
                alt={reel.title}
                onClick={togglePlay}
                className={`absolute inset-0 w-full h-full object-cover cursor-pointer ${
                  playing ? 'animate-reel-pan' : ''
                }`}
              />
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/85" />

            {/* Top bar */}
            <div className="relative z-10 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png"
                  alt="Petal'e Florals"
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-[#FFE347]"
                />
                <div>
                  <p className="text-[12.5px] font-bold text-white leading-tight">
                    @petale.florals
                  </p>
                  <p className="text-[10.5px] text-white/70 leading-tight">
                    {currentIdx + 1} / {reels.length} · {reel.tag}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {reel.type === 'reel' && (
                  <>
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={playing ? 'Pause' : 'Play'}
                      className="w-8 h-8 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#0E0E0E] transition-colors"
                    >
                      {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                    </button>
                    {reel.video && (
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={muted ? 'Unmute' : 'Mute'}
                        className="w-8 h-8 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-[#0E0E0E] transition-colors"
                      >
                        {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close reel viewer"
                  className="w-8 h-8 rounded-full bg-white text-[#0E0E0E] flex items-center justify-center hover:bg-[#FFE347] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom info */}
            <div className="relative z-10 p-5 text-white">
              <div className="flex items-center gap-2 mb-2 text-[12px] font-semibold text-white/90">
                <Heart className="w-4 h-4 fill-[#FFE347] text-[#FFE347]" />
                <span>{reel.likes} likes</span>
              </div>
              <h3 className="text-[20px] font-extrabold tracking-[-0.02em] leading-tight">
                {reel.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-white/80">
                {reel.caption}
              </p>

              <div className="mt-4 flex items-center gap-2.5">
                <a
                  href={reel.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 h-11 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[12.5px] font-extrabold flex items-center justify-center gap-1.5 hover:bg-white transition-colors"
                >
                  View on Instagram
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  className="sm:hidden h-11 px-4 rounded-full bg-white/15 text-white text-[12.5px] font-bold"
                >
                  Next →
                </button>
              </div>
            </div>
          </motion.div>

          {/* Next arrow (desktop) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(1);
            }}
            aria-label="Next reel"
            className="hidden sm:flex absolute right-5 md:right-10 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-[#FFE347] hover:text-[#0E0E0E] items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
