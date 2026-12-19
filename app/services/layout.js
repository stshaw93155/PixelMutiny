export const metadata = {
  title: 'Services & Monthly Retainers — PixelMutiny DigiMedia',
  description:
    'One-time Next.js setup sprints and predictable monthly growth retainers designed for startups and service businesses.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Services & Monthly Retainers — PixelMutiny DigiMedia',
    description:
      'One-time Next.js setup sprints and predictable monthly growth retainers designed for startups and service businesses.',
    url: '/services',
    siteName: 'PixelMutiny DigiMedia',
    images: [
      {
        url: '/projects/avenor.png',
        width: 1200,
        height: 630,
        alt: 'PixelMutiny Services and Monthly Retainers',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function ServicesLayout({ children }) {
  return children;
}
