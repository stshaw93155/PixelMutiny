export const metadata = {
  title: 'Services & Pricing — Next.js Website Sprints & Monthly Plans | PixelMutiny',
  description:
    'Website design for startups India: fixed-scope Launch Sprints from ₹49,999 and monthly website retainers from ₹14,999/mo in Delhi NCR.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services & Pricing — PixelMutiny DigiMedia',
    description:
      'Fixed-scope Next.js Launch Sprints and monthly retainers with clear deliverables.',
    url: '/services',
    siteName: 'PixelMutiny DigiMedia',
    images: [{ url: '/projects/avenor.png', width: 1200, height: 630, alt: 'PixelMutiny Services' }],
    locale: 'en_US',
    type: 'website',
  },
};

export default function ServicesLayout({ children }) {
  return children;
}
