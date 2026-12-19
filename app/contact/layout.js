export const metadata = {
  title: 'Contact — Book a 20-Min Call | PixelMutiny DigiMedia',
  description:
    'Book a 20-minute call or send a project inquiry. We reply within 1 business day.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact PixelMutiny DigiMedia',
    description: '20-minute call. We reply within 1 business day.',
    url: '/contact',
    siteName: 'PixelMutiny DigiMedia',
    images: [{ url: '/projects/avenor.png', width: 1200, height: 630, alt: 'Contact PixelMutiny' }],
    locale: 'en_US',
    type: 'website',
  },
};

export default function ContactLayout({ children }) {
  return children;
}
