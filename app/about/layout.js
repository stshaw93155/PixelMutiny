export const metadata = {
  title: 'About PixelMutiny — Next.js Web & Growth Agency',
  description:
    'PixelMutiny DigiMedia builds high-converting Next.js websites and automated lead systems for startups and service businesses.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About PixelMutiny — Next.js Web & Growth Agency',
    description:
      'PixelMutiny DigiMedia builds high-converting Next.js websites and automated lead systems for startups and service businesses.',
    url: '/about',
    siteName: 'PixelMutiny DigiMedia',
    images: [
      {
        url: '/projects/avenor.png',
        width: 1200,
        height: 630,
        alt: 'About PixelMutiny DigiMedia',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About PixelMutiny — Next.js Web & Growth Agency',
    description:
      'PixelMutiny DigiMedia builds high-converting Next.js websites and automated lead systems.',
    images: ['/projects/avenor.png'],
  },
};

export default function AboutLayout({ children }) {
  return children;
}
