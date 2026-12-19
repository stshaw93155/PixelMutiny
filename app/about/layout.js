export const metadata = {
  title: 'About — Next.js Website Development Studio in Delhi NCR | PixelMutiny',
  description:
    'How PixelMutiny DigiMedia works: founder-led Next.js engineering, CRM setup, and WhatsApp automation for businesses in India and abroad.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About PixelMutiny DigiMedia',
    description:
      'Small Next.js engineering and design studio based in Delhi NCR.',
    url: '/about',
    siteName: 'PixelMutiny DigiMedia',
    images: [{ url: '/projects/avenor.png', width: 1200, height: 630, alt: 'About PixelMutiny' }],
    locale: 'en_US',
    type: 'website',
  },
};

export default function AboutLayout({ children }) {
  return children;
}
