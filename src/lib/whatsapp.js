// Centralized WhatsApp ordering & exact message builders for Petal'e Florals
export const WHATSAPP_NUMBER = '919606010343';
export const WHATSAPP_DISPLAY = '+91 96060 10343';

/**
 * Resolve a root-relative path (/images/...) to a full clickable URL in the browser.
 */
export function toAbsoluteUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}${path.startsWith('/') ? '' : '/'}${path}`;
  }
  return path;
}

/**
 * Format an integer INR amount reliably with Indian comma grouping (₹1,299).
 */
export function formatINR(amount) {
  const num = Math.round(Number(amount) || 0);
  return `₹${num.toLocaleString('en-IN')}`;
}

/**
 * Safe wa.me URL builder with strict UTF-8 encoding.
 */
export function createWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Build WhatsApp message for ordering a specific item or category from "What We Craft" / Gallery.
 */
export function buildCategoryWhatsAppUrl({
  categoryTitle,
  mediaType = 'category',
  mediaUrl = '',
  itemNumber = null,
  totalCount = null,
}) {
  const lines = [
    `Hello Petal'e Florals! 💐`,
    `I would like to order from *${categoryTitle}*.`,
  ];

  if (itemNumber !== null && totalCount !== null) {
    const label = mediaType === 'video' ? 'Reel' : 'Photo';
    lines.push(`Reference: ${label} #${itemNumber} of ${totalCount}`);
  } else if (totalCount !== null) {
    lines.push(`Collection: ${totalCount} designs available`);
  }

  if (mediaUrl) {
    lines.push(`Link: ${toAbsoluteUrl(mediaUrl)}`);
  }

  lines.push(``);
  lines.push(`Please share availability, pricing, and delivery time for Deralakatte / Mangalore. Thank you!`);

  return createWhatsAppUrl(lines.join('\n'));
}

/**
 * Build WhatsApp message for ordering directly from a Bouquet/Bloom Detail Modal.
 */
export function buildSingleItemWhatsAppUrl(item) {
  const lines = [
    `Hello Petal'e Florals! 💐`,
    `I'd like to order:`,
    `• *${item.name}*${item.kind === 'stem' ? ' (Individual Stem)' : ''} — ${item.price > 0 ? formatINR(item.price) : 'FREE'}`,
  ];
  if (item.image) {
    lines.push(`Image: ${toAbsoluteUrl(item.image)}`);
  }
  lines.push(``);
  lines.push(`Please confirm availability & delivery details. Thank you!`);
  return createWhatsAppUrl(lines.join('\n'));
}

/**
 * Build WhatsApp message for ordering the entire Bouquet Bag / Cart with exact integer math.
 */
export function buildCartWhatsAppUrl({ items = [], note = '' }) {
  const safeItems = items.map((item) => {
    const qty = Math.max(1, Math.round(Number(item.qty) || 1));
    const unitPrice = Math.max(0, Math.round(Number(item.price) || 0));
    const lineTotal = qty * unitPrice;
    return { ...item, qty, unitPrice, lineTotal };
  });

  const subtotal = safeItems.reduce((sum, i) => sum + i.lineTotal, 0);
  const totalUnits = safeItems.reduce((sum, i) => sum + i.qty, 0);

  const lines = [
    `Hello Petal'e Florals! 💐`,
    `I'd like to place an order from my Bouquet Bag (${totalUnits} ${totalUnits === 1 ? 'item' : 'items'}):`,
    ``,
  ];

  safeItems.forEach((item, idx) => {
    const pricePart =
      item.unitPrice === 0
        ? 'FREE'
        : `${item.qty} × ${formatINR(item.unitPrice)} = ${formatINR(item.lineTotal)}`;
    const kindPart = item.kind === 'stem' ? ' (Stem)' : '';
    lines.push(`${idx + 1}. *${item.name}*${kindPart}`);
    lines.push(`   ${pricePart}`);
    if (item.image) {
      lines.push(`   Ref: ${toAbsoluteUrl(item.image)}`);
    }
  });

  lines.push(``);
  lines.push(`*Estimated Subtotal: ${formatINR(subtotal)}*`);

  const trimmedNote = note.trim();
  if (trimmedNote) {
    lines.push(`Card Note (Free): "${trimmedNote}"`);
  }

  lines.push(``);
  lines.push(`Please confirm delivery slot & payment details. Thank you!`);

  return createWhatsAppUrl(lines.join('\n'));
}

/**
 * Build WhatsApp message from the /custom Bouquet Builder Studio (no prices shown — quote shared on WhatsApp).
 */
export function buildCustomOrderMessage({
  categoryLabel,
  otherCategoryText,
  sizeLabel,
  paletteLabel,
  wrapLabel,
  selectedAddons,
  deliveryLabel,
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
}) {
  const arrangementText =
    categoryLabel === 'Other' && otherCategoryText
      ? `Other (${otherCategoryText})`
      : categoryLabel;

  const lines = [
    `Hello Petal'e Florals! 💐`,
    `I'd like to share a *Custom Order Request*:`,
    ``,
    `*Arrangement:* ${arrangementText}`,
    `*Size / Volume:* ${sizeLabel}`,
    `*Color Palette:* ${paletteLabel}`,
    `*Wrap / Style:* ${wrapLabel}`,
  ];

  if (selectedAddons.length > 0) {
    lines.push(`*Add-ons:* ${selectedAddons.map((a) => a.label).join(', ')}`);
  }

  lines.push(`*Fulfillment:* ${deliveryLabel}`);
  lines.push(``);

  if (date || timeSlot) {
    lines.push(`*Preferred Date/Time:* ${[date, timeSlot].filter(Boolean).join(' · ')}`);
  }
  if (customerName) lines.push(`*Name:* ${customerName}`);
  if (phone) lines.push(`*Phone:* ${phone}`);
  if (address) lines.push(`*Delivery Area / Address:* ${address}`);
  if (cardMessage) lines.push(`*Card Note:* "${cardMessage}"`);
  if (extraNotes) lines.push(`*Instructions:* ${extraNotes}`);

  if (prefillRefUrl || referenceLinks.length > 0 || referenceFiles.length > 0) {
    lines.push(``);
    lines.push(`*References:*`);
    if (prefillRefUrl) {
      lines.push(`  • Site item: ${toAbsoluteUrl(prefillRefUrl)}`);
    }
    referenceLinks.forEach((link) => {
      lines.push(`  • Link: ${link}`);
    });
    if (referenceFiles.length > 0) {
      const names = referenceFiles.map((f) => f.name).join(', ');
      lines.push(`  • 📎 Reference photo(s) to attach in chat: ${names}`);
    }
  }

  lines.push(``);
  lines.push(`Please share availability and quote for this custom order. Thank you!`);

  return lines.join('\n');
}
