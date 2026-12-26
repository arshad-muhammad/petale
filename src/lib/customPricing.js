// Single source of truth for /custom options — quote-on-WhatsApp flow (no fixed prices shown).

export const CUSTOM_CATEGORIES = [
  { id: 'bouquets', label: 'Bouquets' },
  { id: 'tulip-bouquet', label: 'Tulip Bouquets' },
  { id: 'sun-flower', label: 'Sunflowers' },
  { id: 'wedding-bouquet', label: 'Wedding Bouquets' },
  { id: 'garlands', label: 'Garlands' },
  { id: 'cake-hamper', label: 'Cake Hampers' },
  { id: 'engagement-hamper', label: 'Engagement Hampers' },
  { id: 'flower-basket', label: 'Flower Baskets' },
  { id: 'car-decor', label: 'Car Decor' },
  { id: 'other', label: 'Other' },
];

export const CUSTOM_SIZES = [
  { id: 'petite', label: 'Petite', subtitle: 'Sweet & minimal gesture' },
  { id: 'classic', label: 'Classic', subtitle: 'Balanced signature fullness' },
  { id: 'grand', label: 'Grand', subtitle: 'Lush statement volume' },
  { id: 'luxury', label: 'Luxury', subtitle: 'Showstopper centerpiece' },
];

export const COLOR_PALETTES = [
  { id: 'pastel', label: 'Pastel Dream', swatch: ['#F8D7E8', '#DCE9FF', '#FFF5D6'] },
  { id: 'blush', label: 'Blush & Ivory', swatch: ['#F3C3D0', '#FBF7F0', '#C7D3C0'] },
  { id: 'golden', label: 'Golden Sunshine', swatch: ['#FFE347', '#FFF4B8', '#5E7A45'] },
  { id: 'crimson', label: 'Crimson Romance', swatch: ['#A31621', '#E34A5F', '#202020'] },
  { id: 'royal', label: 'Royal Blue', swatch: ['#243E8F', '#8BA7F5', '#F4F7FF'] },
  { id: 'florist', label: "Florist's Choice", swatch: ['#FFE347', '#D9A7C7', '#A6C0FE'] },
];

export const WRAP_STYLES = [
  { id: 'korean-matte', label: 'Korean Matte Wrap' },
  { id: 'translucent', label: 'Translucent Frost' },
  { id: 'kraft', label: 'Kraft Minimal' },
  { id: 'satin-tie', label: 'Satin Ribbon Hand-Tie' },
  { id: 'woven-basket', label: 'Woven Basket' },
];

export const ADDONS = [
  { id: 'card', label: 'Handwritten Note Card' },
  { id: 'ferrero', label: 'Ferrero Rocher Box' },
  { id: 'lindt', label: 'Lindt Chocolate Bar' },
  { id: 'bento-cake', label: 'Mini Bento Cake' },
  { id: 'soft-toy', label: 'Mini Soft Toy' },
  { id: 'fairy-lights', label: 'Warm LED Fairy Lights' },
];

export const DELIVERY_OPTIONS = [
  { id: 'pickup', label: 'Pickup · NM Complex, Deralakatte', requiresAddress: false },
  { id: 'deralakatte', label: 'Local Delivery · Deralakatte / Konaje', requiresAddress: true },
  { id: 'mangalore', label: 'Mangalore City Delivery', requiresAddress: true },
];

export const TIME_SLOTS = [
  'Morning (9 AM – 12 PM)',
  'Afternoon (12 PM – 4 PM)',
  'Evening (4 PM – 8 PM)',
  'Flexible / ASAP',
];
