import { Suspense } from 'react';
import CustomOrderStudio from '../../components/CustomOrderStudio';

export const metadata = {
  title: 'Custom Bouquet & Gift Order',
  description:
    "Design your custom bouquet, tulip wrap, wedding garland, cake hamper, flower basket, or car decor with Petal'e Florals in Deralakatte, Mangalore. Send your request straight to WhatsApp.",
  alternates: {
    canonical: '/custom',
  },
  openGraph: {
    title: "Custom Bouquet & Gift Order | Petal'e Florals",
    description:
      'Share your preferred flowers, colors, wrap, add-ons, and optional inspiration photos — we craft it fresh in Deralakatte, Mangalore.',
    url: '/custom',
    images: ['https://res.cloudinary.com/r1pgbw4a/image/upload/f_auto,q_auto/v1798299958/petale/about-us-img.jpg'],
  },
};

export default function CustomPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAFAFA]" />}>
      <CustomOrderStudio />
    </Suspense>
  );
}
