export const metadata = {
  title: 'Book a Strategy Call — PixelMutiny DigiMedia',
  description:
    'Book a 20-minute strategy call to map your Next.js setup sprint or monthly growth retainer. Direct founder review within 24 business hours.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Book a Strategy Call — PixelMutiny DigiMedia',
    description:
      'Book a 20-minute strategy call to map your Next.js setup sprint or monthly growth retainer.',
    url: '/contact',
    siteName: 'PixelMutiny DigiMedia',
    images: [
      {
        url: '/projects/avenor.png',
        width: 1200,
        height: 630,
        alt: 'Contact PixelMutiny DigiMedia',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Book a Strategy Call — PixelMutiny DigiMedia',
    description:
      'Book a 20-minute strategy call to map your Next.js setup sprint or monthly growth retainer.',
    images: ['/projects/avenor.png'],
  },
};

export default function ContactLayout({ children }) {
  return children;
}
