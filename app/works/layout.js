export const metadata = {
  title: 'Work & Concept Studies — PixelMutiny DigiMedia',
  description:
    'Next.js websites, SaaS dashboards, and self-initiated concept explorations built by PixelMutiny DigiMedia in Delhi NCR.',
  alternates: { canonical: '/works' },
  openGraph: {
    title: 'Work & Concept Studies — PixelMutiny DigiMedia',
    description:
      'Filterable archive of client builds and labeled concept projects.',
    url: '/works',
    siteName: 'PixelMutiny DigiMedia',
    images: [{ url: '/projects/avenor.png', width: 1200, height: 630, alt: 'PixelMutiny Work' }],
    locale: 'en_US',
    type: 'website',
  },
};

export default function WorksLayout({ children }) {
  return children;
}
