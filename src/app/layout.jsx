import './globals.css';
import MotionProvider from '../components/MotionProvider';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://petaleflorals.in';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Petal'e Florals — Fresh Flower Shop in Deralakatte, Mangalore",
    template: "%s | Petal'e Florals",
  },
  description:
    "Order fresh hand-wrapped bouquets, tulip wraps, sunflowers, wedding bouquets, garlands, cake & engagement hampers, flower baskets, and car decor from Petal'e Florals in Deralakatte, Mangalore. Same-day delivery across Deralakatte, Konaje & University Road.",
  keywords: [
    "Petal'e Florals",
    'petale.florals',
    'flower shop in Deralakatte',
    'florist in Deralakatte',
    'flower delivery Mangalore',
    'bouquets Deralakatte',
    'fresh flowers Mangalore',
    'wedding bouquets Mangalore',
    'flower garlands Deralakatte',
    'car decoration Mangalore',
    'tulip bouquet Mangalore',
    'sunflower bouquet Mangalore',
    'cake and flower hamper Mangalore',
    'engagement hamper Deralakatte',
    'flower basket Mangalore',
    'University Road Deralakatte florist',
  ],
  authors: [{ name: "Petal'e Florals" }],
  creator: "Petal'e Florals",
  publisher: "Petal'e Florals",
  category: 'Florist & Gift Shop',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/logo.ico', type: 'image/x-icon' },
      { url: 'https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png', type: 'image/png' },
    ],
    apple: 'https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: "Petal'e Florals",
    title: "Petal'e Florals — Fresh Flowers & Custom Bouquets in Deralakatte, Mangalore",
    description:
      'Handpicked fresh bouquets, Korean wraps, wedding garlands, cake hampers, and car decor. Same-day delivery across Deralakatte & Mangalore.',
    images: [
      {
        url: 'https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798299958/petale/about-us-img.jpg',
        width: 1080,
        height: 1350,
        alt: "Fresh lilac lily and chrysanthemum bouquet at Petal'e Florals studio, Deralakatte",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Petal'e Florals — Fresh Flower Shop in Deralakatte, Mangalore",
    description:
      'Fresh hand-wrapped bouquets, wedding garlands, hampers & car decor. Same-day delivery in Deralakatte & Mangalore.',
    images: ['https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798299958/petale/about-us-img.jpg'],
  },
};

export const viewport = {
  themeColor: '#FFE347',
  width: 'device-width',
  initialScale: 1,
};

const floristSchema = {
  '@context': 'https://schema.org',
  '@type': 'Florist',
  '@id': `${SITE_URL}/#florist`,
  name: "Petal'e Florals",
  alternateName: ["Petal'e", 'petale.florals'],
  description:
    "Fresh flower shop and gift studio in Deralakatte, Mangalore offering hand-wrapped bouquets, tulips, sunflowers, wedding bouquets, garlands, cake and engagement hampers, flower baskets, and car decoration.",
  url: SITE_URL,
  logo: "https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png",
  image: ["https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798299958/petale/about-us-img.jpg", "https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798300020/petale/logo.png"],
  telephone: '+919606010343',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'NM Complex, University Road, Opp. Badriya Jumah Masjid',
    addressLocality: 'Deralakatte, Mangalore',
    addressRegion: 'Karnataka',
    postalCode: '575018',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Deralakatte' },
    { '@type': 'City', name: 'Mangalore' },
    { '@type': 'Place', name: 'Konaje' },
    { '@type': 'Place', name: 'Thokkottu' },
    { '@type': 'Place', name: 'Kotekar' },
  ],
  sameAs: ['https://instagram.com/petale.florals'],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '13',
    bestRating: '5',
    worstRating: '1',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Floral Arrangements & Gifts',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Fresh Flower Bouquets' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tulip Bouquets' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Floral Garlands' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding Bouquets' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cake & Flower Hampers' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sunflower Bouquets' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Engagement Hampers' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding Car Decoration' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Flower Baskets' } },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:wght@600;700;800&family=Caveat:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(floristSchema) }}
        />
      </head>
      <body className="bg-white text-[#0E0E0E] antialiased selection:bg-[#FFE347] selection:text-[#0E0E0E]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
