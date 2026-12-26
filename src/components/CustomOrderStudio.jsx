'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  MessageCircle,
  Copy,
  Check,
  Upload,
  Link2,
  X,
  Plus,
  Share2,
  Calendar,
  AlertCircle,
  Flower2,
} from 'lucide-react';
import Lenis from 'lenis';
import Navbar from './Navbar';
import FooterSection from './FooterSection';
import { BLOOM_EASE } from './MotionPrimitives';
import {
  CUSTOM_CATEGORIES,
  CUSTOM_SIZES,
  COLOR_PALETTES,
  WRAP_STYLES,
  ADDONS,
  DELIVERY_OPTIONS,
  TIME_SLOTS,
} from '../lib/customPricing';
import {
  WHATSAPP_DISPLAY,
  buildCustomOrderMessage,
  createWhatsAppUrl,
} from '../lib/whatsapp';

const MAX_FILES = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

function isValidHttpUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function CustomOrderStudio() {
  const searchParams = useSearchParams();
  const fileInputRef = useRef(null);

  const initialCatParam = searchParams.get('category') || '';
  const initialRefParam = searchParams.get('ref') || '';

  const validInitialCat = CUSTOM_CATEGORIES.some((c) => c.id === initialCatParam)
    ? initialCatParam
    : CUSTOM_CATEGORIES[0].id;

  const [categoryId, setCategoryId] = useState(validInitialCat);
  const [otherCategoryText, setOtherCategoryText] = useState('');
  const [sizeId, setSizeId] = useState('classic');
  const [paletteId, setPaletteId] = useState('pastel');
  const [wrapId, setWrapId] = useState('korean-matte');
  const [addonIds, setAddonIds] = useState(['card']);
  const [deliveryId, setDeliveryId] = useState('pickup');
  const [prefillRefUrl, setPrefillRefUrl] = useState(initialRefParam);

  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [cardMessage, setCardMessage] = useState('');
  const [extraNotes, setExtraNotes] = useState('');

  // Reference links (optional)
  const [linkDraft, setLinkDraft] = useState('');
  const [referenceLinks, setReferenceLinks] = useState([]);
  const [linkError, setLinkError] = useState('');

  // Uploaded reference images (optional)
  const [referenceFiles, setReferenceFiles] = useState([]);
  const [fileError, setFileError] = useState('');
  const [dragging, setDragging] = useState(false);

  // Submission / copy feedback
  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState('');
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    if (initialCatParam && CUSTOM_CATEGORIES.some((c) => c.id === initialCatParam)) {
      setCategoryId(initialCatParam);
    }
    if (initialRefParam) {
      setPrefillRefUrl(initialRefParam);
    }
  }, [initialCatParam, initialRefParam]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    return () => {
      referenceFiles.forEach((f) => URL.revokeObjectURL(f.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  const activeCategory = useMemo(
    () => CUSTOM_CATEGORIES.find((c) => c.id === categoryId) || CUSTOM_CATEGORIES[0],
    [categoryId]
  );
  const activeSize = useMemo(
    () => CUSTOM_SIZES.find((s) => s.id === sizeId) || CUSTOM_SIZES[0],
    [sizeId]
  );
  const activePalette = useMemo(
    () => COLOR_PALETTES.find((p) => p.id === paletteId) || COLOR_PALETTES[0],
    [paletteId]
  );
  const activeWrap = useMemo(
    () => WRAP_STYLES.find((w) => w.id === wrapId) || WRAP_STYLES[0],
    [wrapId]
  );
  const activeDelivery = useMemo(
    () => DELIVERY_OPTIONS.find((d) => d.id === deliveryId) || DELIVERY_OPTIONS[0],
    [deliveryId]
  );
  const selectedAddons = useMemo(
    () => ADDONS.filter((a) => addonIds.includes(a.id)),
    [addonIds]
  );

  const toggleAddon = (id) => {
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addLink = () => {
    const trimmed = linkDraft.trim();
    if (!trimmed) return;
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    if (!isValidHttpUrl(normalized)) {
      setLinkError('Please enter a valid Instagram, Pinterest, or web link.');
      return;
    }
    if (referenceLinks.includes(normalized)) {
      setLinkError('This link is already added.');
      return;
    }
    if (referenceLinks.length >= 5) {
      setLinkError('Maximum 5 reference links allowed.');
      return;
    }
    setReferenceLinks((prev) => [...prev, normalized]);
    setLinkDraft('');
    setLinkError('');
  };

  const removeLink = (url) => {
    setReferenceLinks((prev) => prev.filter((l) => l !== url));
  };

  const ingestFiles = (fileList) => {
    setFileError('');
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) return;

    const remaining = MAX_FILES - referenceFiles.length;
    if (remaining <= 0) {
      setFileError(`Maximum ${MAX_FILES} reference images allowed.`);
      return;
    }

    const accepted = [];
    const errors = [];
    for (const file of incoming.slice(0, remaining)) {
      if (!file.type.startsWith('image/')) {
        errors.push(`"${file.name}" is not an image file.`);
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        errors.push(`"${file.name}" exceeds 10 MB.`);
        continue;
      }
      accepted.push({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        file,
        url: URL.createObjectURL(file),
        name: file.name,
        size: file.size,
      });
    }

    if (incoming.length > remaining) {
      errors.push(`Only ${remaining} more image(s) could be added (limit ${MAX_FILES}).`);
    }
    if (errors.length > 0) setFileError(errors[0]);
    if (accepted.length > 0) setReferenceFiles((prev) => [...prev, ...accepted]);
  };

  const removeFile = (id) => {
    setReferenceFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((f) => f.id !== id);
    });
  };

  const orderMessage = useMemo(
    () =>
      buildCustomOrderMessage({
        categoryLabel: activeCategory.label,
        otherCategoryText: otherCategoryText.trim(),
        sizeLabel: activeSize.label,
        paletteLabel: activePalette.label,
        wrapLabel: activeWrap.label,
        selectedAddons,
        deliveryLabel: activeDelivery.label,
        date,
        timeSlot,
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        cardMessage: cardMessage.trim(),
        extraNotes: extraNotes.trim(),
        referenceLinks,
        referenceFiles,
        prefillRefUrl,
      }),
    [
      activeCategory,
      otherCategoryText,
      activeSize,
      activePalette,
      activeWrap,
      selectedAddons,
      activeDelivery,
      date,
      timeSlot,
      customerName,
      phone,
      address,
      cardMessage,
      extraNotes,
      referenceLinks,
      referenceFiles,
      prefillRefUrl,
    ]
  );

  const validateForm = () => {
    if (categoryId === 'other' && !otherCategoryText.trim()) {
      setFormError('Please briefly describe what you need under "Other".');
      return false;
    }
    if (!customerName.trim()) {
      setFormError('Please enter your name so our florists know who to address.');
      return false;
    }
    if (activeDelivery.requiresAddress && !address.trim()) {
      setFormError('Please enter your delivery area / address for local delivery.');
      return false;
    }
    setFormError('');
    return true;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setFormError('Could not copy automatically — please try sending on WhatsApp.');
    }
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const url = createWhatsAppUrl(orderMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    if (!validateForm()) return;
    const files = referenceFiles.map((f) => f.file);
    try {
      if (navigator.canShare && files.length > 0 && navigator.canShare({ files })) {
        await navigator.share({ title: "Petal'e Custom Order", text: orderMessage, files });
      } else {
        await navigator.share({ title: "Petal'e Custom Order", text: orderMessage });
      }
    } catch {
      // User cancelled share sheet
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  const arrangementSummaryLabel =
    categoryId === 'other' && otherCategoryText.trim()
      ? `Other (${otherCategoryText.trim()})`
      : activeCategory.label;

  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] text-[#0E0E0E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 md:pt-28 pb-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          {/* Header */}
          <div className="mb-10">
            <Link
              href="/#collections"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#555] hover:text-[#0E0E0E] transition-colors mb-5"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Petal&apos;e Home
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: BLOOM_EASE }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[11px] font-extrabold uppercase tracking-[0.14em] mb-3">
                  <Flower2 className="w-3.5 h-3.5" />
                  Custom Order Studio
                </span>
                <h1 className="text-[30px] sm:text-[36px] md:text-[50px] font-extrabold tracking-[-0.03em] leading-[1.03] text-[#0E0E0E]">
                  Build Your Dream Bouquet
                </h1>
              </div>
              <p className="text-[13.5px] md:text-[14.5px] text-[#6B6B6B] max-w-[390px] leading-[1.6]">
                Tell us what you have in mind — send your custom request straight to our WhatsApp (<span className="font-bold text-[#0E0E0E]">{WHATSAPP_DISPLAY}</span>) and we&apos;ll share availability &amp; quote.
              </p>
            </motion.div>
          </div>

          <form onSubmit={handleSendWhatsApp} className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* LEFT: Interactive Customizer Steps */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              {/* Prefilled reference photo banner */}
              <AnimatePresence>
                {prefillRefUrl && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="rounded-[20px] border border-[#0E0E0E]/15 bg-[#FFE347]/40 p-4 flex items-center gap-4"
                  >
                    <img
                      src={prefillRefUrl}
                      alt="Selected inspiration"
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-white ring-1 ring-[#0E0E0E]/10"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0E0E0E]/70">
                        Selected Inspiration Attached
                      </p>
                      <p className="text-[13.5px] font-bold text-[#0E0E0E] truncate">
                        Based on {activeCategory.label}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPrefillRefUrl('')}
                      aria-label="Remove attached inspiration"
                      className="w-8 h-8 rounded-full bg-white text-[#0E0E0E] flex items-center justify-center hover:bg-[#0E0E0E] hover:text-white transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step 1: Arrangement Type (includes "Other") */}
              <section className="rounded-[22px] bg-white border border-[#E6E6E6] p-5 sm:p-7">
                <h2 className="text-[16px] font-extrabold text-[#0E0E0E] mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#FFE347] text-[11px] flex items-center justify-center">1</span>
                  Arrangement Type
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                  {CUSTOM_CATEGORIES.map((cat) => {
                    const active = cat.id === categoryId;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setCategoryId(cat.id);
                          setFormError('');
                        }}
                        className={`px-3 py-3.5 rounded-2xl border text-center transition-all flex items-center justify-center ${
                          active
                            ? 'bg-[#0E0E0E] text-white border-[#0E0E0E] shadow-md'
                            : 'bg-[#FAFAFA] text-[#0E0E0E] border-[#E6E6E6] hover:border-[#0E0E0E]'
                        }`}
                      >
                        <p className="text-[12.5px] font-bold leading-tight">{cat.label}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Custom input when "Other" is picked */}
                <AnimatePresence>
                  {categoryId === 'other' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 pt-4 border-t border-[#F0F0F0]">
                        <label
                          htmlFor="other-category"
                          className="block text-[11.5px] font-bold text-[#555] mb-1.5"
                        >
                          Tell us what you need *
                        </label>
                        <input
                          id="other-category"
                          type="text"
                          value={otherCategoryText}
                          onChange={(e) => {
                            setOtherCategoryText(e.target.value);
                            setFormError('');
                          }}
                          placeholder="e.g., Surprise room decor, money bouquet, ribbon roses, indoor plant gift..."
                          className="w-full h-11 rounded-xl border border-[#E6E6E6] bg-[#FAFAFA] px-3.5 text-[13.5px] focus:outline-none focus:border-[#0E0E0E]"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>

              {/* Step 2: Size Tier */}
              <section className="rounded-[22px] bg-white border border-[#E6E6E6] p-5 sm:p-7">
                <h2 className="text-[16px] font-extrabold text-[#0E0E0E] mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#FFE347] text-[11px] flex items-center justify-center">2</span>
                  Size &amp; Volume
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {CUSTOM_SIZES.map((s) => {
                    const active = s.id === sizeId;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSizeId(s.id)}
                        className={`p-3.5 rounded-2xl border text-left transition-all ${
                          active
                            ? 'bg-[#FFE347] text-[#0E0E0E] border-[#0E0E0E] shadow-sm'
                            : 'bg-[#FAFAFA] text-[#0E0E0E] border-[#E6E6E6] hover:border-[#0E0E0E]'
                        }`}
                      >
                        <p className="text-[14px] font-extrabold">{s.label}</p>
                        <p className="text-[11.5px] opacity-75 mt-1 leading-snug">{s.subtitle}</p>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Step 3: Color Palette + Wrap Style */}
              <section className="rounded-[22px] bg-white border border-[#E6E6E6] p-5 sm:p-7 space-y-6">
                <div>
                  <h2 className="text-[16px] font-extrabold text-[#0E0E0E] mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#FFE347] text-[11px] flex items-center justify-center">3</span>
                    Color Palette
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {COLOR_PALETTES.map((p) => {
                      const active = p.id === paletteId;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPaletteId(p.id)}
                          className={`p-3 rounded-2xl border flex items-center gap-3 transition-all ${
                            active
                              ? 'border-[#0E0E0E] bg-[#FAFAFA] ring-1 ring-[#0E0E0E]'
                              : 'border-[#E6E6E6] bg-white hover:border-[#0E0E0E]/50'
                          }`}
                        >
                          <div className="flex -space-x-1.5 shrink-0">
                            {p.swatch.map((hex, i) => (
                              <span
                                key={i}
                                className="w-5 h-5 rounded-full ring-2 ring-white"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          <span className="text-[12.5px] font-bold text-[#0E0E0E] text-left leading-tight">
                            {p.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F0F0F0]">
                  <h3 className="text-[14px] font-extrabold text-[#0E0E0E] mb-3">
                    Wrapping &amp; Presentation
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {WRAP_STYLES.map((w) => {
                      const active = w.id === wrapId;
                      return (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => setWrapId(w.id)}
                          className={`px-4 py-2 rounded-full border text-[12.5px] font-semibold transition-all ${
                            active
                              ? 'bg-[#0E0E0E] text-white border-[#0E0E0E]'
                              : 'bg-[#FAFAFA] text-[#0E0E0E] border-[#E6E6E6] hover:border-[#0E0E0E]'
                          }`}
                        >
                          {w.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Step 4: Add-Ons */}
              <section className="rounded-[22px] bg-white border border-[#E6E6E6] p-5 sm:p-7">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="text-[16px] font-extrabold text-[#0E0E0E] flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#FFE347] text-[11px] flex items-center justify-center">4</span>
                    Add-Ons
                  </h2>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#6B6B6B] bg-[#FAFAFA] border border-[#E6E6E6] px-2.5 py-0.5 rounded-full">
                    Optional
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ADDONS.map((addon) => {
                    const checked = addonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-3.5 rounded-2xl border flex items-center gap-2.5 transition-all text-left ${
                          checked
                            ? 'bg-[#FFE347]/35 border-[#0E0E0E]'
                            : 'bg-[#FAFAFA] border-[#E6E6E6] hover:border-[#0E0E0E]/60'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 ${
                            checked
                              ? 'bg-[#0E0E0E] border-[#0E0E0E] text-[#FFE347]'
                              : 'bg-white border-[#D4D4D4]'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                        </span>
                        <span className="text-[13px] font-bold text-[#0E0E0E]">{addon.label}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Step 5: Reference Photos & Links (Purely Optional) */}
              <section className="rounded-[22px] bg-white border border-[#E6E6E6] p-5 sm:p-7 space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-[16px] font-extrabold text-[#0E0E0E] flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#FFE347] text-[11px] flex items-center justify-center">5</span>
                      Reference Images &amp; Links
                    </h2>
                    <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#6B6B6B] bg-[#FAFAFA] border border-[#E6E6E6] px-2.5 py-0.5 rounded-full">
                      Optional
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#6B6B6B] mt-1">
                    Have an inspiration photo or link? Feel free to add up to 5 images (max 10 MB each) or links — totally optional!
                  </p>
                </div>

                {/* Drag & Drop Image Upload */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    ingestFiles(e.dataTransfer.files);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`rounded-[18px] border-2 border-dashed p-6 text-center cursor-pointer transition-all ${
                    dragging
                      ? 'border-[#0E0E0E] bg-[#FFE347]/25'
                      : 'border-[#D4D4D4] bg-[#FAFAFA] hover:border-[#0E0E0E]'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      ingestFiles(e.target.files);
                      e.target.value = '';
                    }}
                  />
                  <div className="w-11 h-11 rounded-full bg-white border border-[#E6E6E6] mx-auto flex items-center justify-center mb-2.5 text-[#0E0E0E]">
                    <Upload className="w-4 h-4" />
                  </div>
                  <p className="text-[13.5px] font-bold text-[#0E0E0E]">
                    Tap or drag reference images here
                  </p>
                  <p className="text-[11.5px] text-[#6B6B6B] mt-0.5">
                    Optional · {referenceFiles.length} / {MAX_FILES} attached
                  </p>
                </div>

                {fileError && (
                  <p className="text-[12px] font-semibold text-rose-600 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {fileError}
                  </p>
                )}

                {referenceFiles.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                    {referenceFiles.map((f) => (
                      <div key={f.id} className="relative aspect-square rounded-xl overflow-hidden bg-[#F2F2F2] ring-1 ring-[#E6E6E6]">
                        <img src={f.url} alt={f.name} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile(f.id);
                          }}
                          aria-label={`Remove ${f.name}`}
                          className="absolute top-1 right-1 w-6 h-6 rounded-full bg-[#0E0E0E]/85 text-white flex items-center justify-center hover:bg-rose-600 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Paste Reference Link */}
                <div className="pt-2">
                  <label htmlFor="ref-link" className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#6B6B6B] mb-2">
                    Paste Instagram / Pinterest / Image Link (Optional)
                  </label>
                  <div className="flex gap-2">
                    <div className="flex-1 min-w-0 flex items-center gap-2 rounded-full border border-[#E6E6E6] bg-[#FAFAFA] px-3.5 sm:px-4 focus-within:border-[#0E0E0E]">
                      <Link2 className="w-4 h-4 text-[#6B6B6B] shrink-0" />
                      <input
                        id="ref-link"
                        type="text"
                        value={linkDraft}
                        onChange={(e) => {
                          setLinkDraft(e.target.value);
                          setLinkError('');
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addLink();
                          }
                        }}
                        placeholder="https://instagram.com/reel/..."
                        className="flex-1 min-w-0 h-11 bg-transparent text-[13px] focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={addLink}
                      className="h-11 px-4 sm:px-5 rounded-full bg-[#0E0E0E] text-white text-[12.5px] font-bold inline-flex items-center gap-1 hover:bg-[#FFE347] hover:text-[#0E0E0E] transition-colors shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </button>
                  </div>

                  {linkError && (
                    <p className="text-[12px] font-semibold text-rose-600 mt-2 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {linkError}
                    </p>
                  )}

                  {referenceLinks.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {referenceLinks.map((link) => (
                        <li
                          key={link}
                          className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#FAFAFA] border border-[#E6E6E6] text-[12px]"
                        >
                          <a
                            href={link}
                            target="_blank"
                            rel="noreferrer"
                            className="truncate text-[#0E0E0E] font-medium hover:underline"
                          >
                            {link}
                          </a>
                          <button
                            type="button"
                            onClick={() => removeLink(link)}
                            aria-label="Remove link"
                            className="text-[#888] hover:text-[#0E0E0E] shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>

              {/* Step 6: Delivery & Contact Details (no prices) */}
              <section className="rounded-[22px] bg-white border border-[#E6E6E6] p-5 sm:p-7 space-y-4">
                <h2 className="text-[16px] font-extrabold text-[#0E0E0E] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#FFE347] text-[11px] flex items-center justify-center">6</span>
                  Delivery &amp; Contact Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {DELIVERY_OPTIONS.map((d) => {
                    const active = d.id === deliveryId;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDeliveryId(d.id)}
                        className={`p-3.5 rounded-2xl border text-left transition-all ${
                          active
                            ? 'bg-[#0E0E0E] text-white border-[#0E0E0E]'
                            : 'bg-[#FAFAFA] text-[#0E0E0E] border-[#E6E6E6] hover:border-[#0E0E0E]'
                        }`}
                      >
                        <p className="text-[12.5px] font-bold leading-snug">{d.label}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <div>
                    <label htmlFor="cust-name" className="block text-[11.5px] font-bold text-[#555] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="cust-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        setFormError('');
                      }}
                      placeholder="e.g. Raziya Hussain"
                      className="w-full h-11 rounded-xl border border-[#E6E6E6] bg-[#FAFAFA] px-3.5 text-[13.5px] focus:outline-none focus:border-[#0E0E0E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cust-phone" className="block text-[11.5px] font-bold text-[#555] mb-1.5">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="cust-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className="w-full h-11 rounded-xl border border-[#E6E6E6] bg-[#FAFAFA] px-3.5 text-[13.5px] focus:outline-none focus:border-[#0E0E0E]"
                    />
                  </div>
                </div>

                {activeDelivery.requiresAddress && (
                  <div>
                    <label htmlFor="cust-address" className="block text-[11.5px] font-bold text-[#555] mb-1.5">
                      Delivery Area / Full Address *
                    </label>
                    <input
                      id="cust-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        setFormError('');
                      }}
                      placeholder="Landmark, street, area in Deralakatte / Mangalore"
                      className="w-full h-11 rounded-xl border border-[#E6E6E6] bg-[#FAFAFA] px-3.5 text-[13.5px] focus:outline-none focus:border-[#0E0E0E]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="cust-date" className="block text-[11.5px] font-bold text-[#555] mb-1.5 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Preferred Date
                    </label>
                    <input
                      id="cust-date"
                      type="date"
                      min={todayIso}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full h-11 rounded-xl border border-[#E6E6E6] bg-[#FAFAFA] px-3.5 text-[13.5px] focus:outline-none focus:border-[#0E0E0E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cust-slot" className="block text-[11.5px] font-bold text-[#555] mb-1.5">
                      Time Slot
                    </label>
                    <select
                      id="cust-slot"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full h-11 rounded-xl border border-[#E6E6E6] bg-[#FAFAFA] px-3.5 text-[13.5px] focus:outline-none focus:border-[#0E0E0E]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="card-msg" className="block text-[11.5px] font-bold text-[#555] mb-1.5">
                    Personal Card Message (Optional)
                  </label>
                  <textarea
                    id="card-msg"
                    rows={2}
                    value={cardMessage}
                    onChange={(e) => setCardMessage(e.target.value)}
                    placeholder="Happy Birthday! Hope your day blooms brightly..."
                    className="w-full rounded-xl border border-[#E6E6E6] bg-[#FAFAFA] px-3.5 py-2.5 text-[13.5px] focus:outline-none focus:border-[#0E0E0E] resize-none"
                  />
                </div>

                <div>
                  <label htmlFor="extra-notes" className="block text-[11.5px] font-bold text-[#555] mb-1.5">
                    Special Instructions (Optional)
                  </label>
                  <textarea
                    id="extra-notes"
                    rows={2}
                    value={extraNotes}
                    onChange={(e) => setExtraNotes(e.target.value)}
                    placeholder="Any flower allergies, exact flower count, ribbon color, or surprise timing..."
                    className="w-full rounded-xl border border-[#E6E6E6] bg-[#FAFAFA] px-3.5 py-2.5 text-[13.5px] focus:outline-none focus:border-[#0E0E0E] resize-none"
                  />
                </div>
              </section>
            </div>

            {/* RIGHT: Sticky Clean Summary Card (NO prices shown!) */}
            <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-[24px] bg-white border border-[#0E0E0E]/15 shadow-[0_18px_48px_rgba(14,14,14,0.08)] overflow-hidden">
                <div className="bg-[#FFE347] paint-grain px-6 py-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png"
                      alt="Petal'e emblem"
                      className="w-10 h-10 rounded-full object-cover ring-1 ring-[#0E0E0E]/15"
                    />
                    <div>
                      <p className="text-[14px] font-extrabold text-[#0E0E0E] leading-tight">
                        Your Request Summary
                      </p>
                      <p className="text-[11px] font-semibold text-[#0E0E0E]/70">
                        Quote shared on WhatsApp
                      </p>
                    </div>
                  </div>
                  <Flower2 className="w-5 h-5 text-[#0E0E0E]/70" />
                </div>

                <div className="p-6 space-y-3 text-[13px]">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[#6B6B6B]">Arrangement</span>
                    <span className="font-bold text-[#0E0E0E] text-right">{arrangementSummaryLabel}</span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#6B6B6B]">Size</span>
                    <span className="font-bold text-[#0E0E0E]">{activeSize.label}</span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#6B6B6B]">Palette</span>
                    <span className="font-bold text-[#0E0E0E]">{activePalette.label}</span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#6B6B6B]">Wrapping</span>
                    <span className="font-bold text-[#0E0E0E] text-right">{activeWrap.label}</span>
                  </div>

                  {selectedAddons.length > 0 && (
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-[#6B6B6B] shrink-0">Add-Ons</span>
                      <span className="font-bold text-[#0E0E0E] text-right">
                        {selectedAddons.map((a) => a.label).join(', ')}
                      </span>
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-3 pt-2 border-t border-dashed border-[#D4D4D4]">
                    <span className="text-[#6B6B6B] shrink-0">Delivery</span>
                    <span className="font-bold text-[#0E0E0E] text-right">
                      {activeDelivery.label}
                    </span>
                  </div>

                  {(date || timeSlot) && (
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-[#6B6B6B] shrink-0">Schedule</span>
                      <span className="font-bold text-[#0E0E0E] text-right">
                        {[date, timeSlot].filter(Boolean).join(' · ')}
                      </span>
                    </div>
                  )}

                  {(referenceFiles.length > 0 || referenceLinks.length > 0 || prefillRefUrl) && (
                    <div className="rounded-xl bg-[#FAFAFA] border border-[#E6E6E6] px-3.5 py-2.5 text-[11.5px] text-[#555] space-y-1 mt-1">
                      <p className="font-bold text-[#0E0E0E]">
                        {referenceFiles.length} photo(s) · {referenceLinks.length + (prefillRefUrl ? 1 : 0)} link(s) attached
                      </p>
                      {referenceFiles.length > 0 && (
                        <p className="leading-snug">
                          Tip: WhatsApp links can&apos;t attach files automatically — send the message, then attach your {referenceFiles.length} photo(s) in chat (or tap Share Photos on mobile).
                        </p>
                      )}
                    </div>
                  )}

                  <p className="text-[11.5px] leading-[1.5] text-[#6B6B6B] bg-[#FAFAFA] rounded-xl px-3.5 py-2.5 border border-[#EFEFEF]">
                    Final availability and pricing will be confirmed directly on WhatsApp by our Deralakatte florists.
                  </p>

                  {formError && (
                    <p className="text-[12px] font-semibold text-rose-600 flex items-start gap-1.5 pt-1">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      {formError}
                    </p>
                  )}

                  <div className="pt-2 space-y-2.5">
                    <button
                      type="submit"
                      className="w-full h-12 rounded-full bg-[#0E0E0E] text-white text-[13.5px] font-bold flex items-center justify-center gap-2 hover:bg-[#FFE347] hover:text-[#0E0E0E] transition-colors shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send Request on WhatsApp
                    </button>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="flex-1 h-10 rounded-full border border-[#E6E6E6] bg-white text-[#0E0E0E] text-[12px] font-semibold flex items-center justify-center gap-1.5 hover:border-[#0E0E0E] transition-colors"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copied!' : 'Copy Summary'}
                      </button>

                      {canNativeShare && referenceFiles.length > 0 && (
                        <button
                          type="button"
                          onClick={handleNativeShare}
                          className="h-10 px-4 rounded-full bg-[#FFE347] text-[#0E0E0E] text-[12px] font-bold flex items-center gap-1.5 hover:bg-[#0E0E0E] hover:text-[#FFE347] transition-colors"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                          Share Photos
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </form>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
