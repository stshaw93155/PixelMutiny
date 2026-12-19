import { Geist, Geist_Mono } from 'next/font/google';
import './spec.css';
import GlobalShell from './components/GlobalShell';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://pixelmutiny.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'PixelMutiny DigiMedia — Next.js Website Development Company in Delhi NCR',
  description:
    'Next.js websites, CRM and WhatsApp lead automation for service businesses, clinics, law firms, D2C brands, and early-stage startups in India.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Next.js website development company in Delhi NCR',
    'Website design for startups India',
    'PixelMutiny DigiMedia',
    'Lead automation India',
    'WhatsApp CRM integration',
    'Monthly website retainer',
  ],
  authors: [{ name: 'PixelMutiny DigiMedia Private Limited' }],
  openGraph: {
    title: 'PixelMutiny DigiMedia — Next.js Website Development in Delhi NCR',
    description:
      'Next.js websites and lead systems, built in 2–4 weeks and improved every month.',
    url: '/',
    siteName: 'PixelMutiny DigiMedia',
    images: [
      {
        url: '/projects/avenor.png',
        width: 1200,
        height: 630,
        alt: 'Avenor Logistics interface designed by PixelMutiny DigiMedia',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PixelMutiny DigiMedia — Next.js Website Development in Delhi NCR',
    description:
      'Next.js websites and lead systems, built in 2–4 weeks and improved every month.',
    images: ['/projects/avenor.png'],
  },
  icons: {
    icon: '/img/logo-main.png',
    shortcut: '/img/logo-main.png',
    apple: '/img/logo-main.png',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#F4F3EE',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'PixelMutiny DigiMedia Private Limited',
      alternateName: 'PixelMutiny',
      url: SITE_URL,
      logo: `${SITE_URL}/img/logo-main.png`,
      email: 'hello@pixelmutiny.com',
      telephone: '+919315580036',
      areaServed: ['IN', 'AE', 'EU', 'US'],
    },
    {
      '@type': 'WebSite',
      name: 'PixelMutiny DigiMedia',
      url: SITE_URL,
    },
    {
      '@type': 'Service',
      serviceType: 'Next.js website development and lead automation',
      provider: {
        '@type': 'Organization',
        name: 'PixelMutiny DigiMedia Private Limited',
      },
      areaServed: ['India', 'Middle East', 'Europe', 'North America'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Studio Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Launch Sprint',
              description: 'Custom Next.js website up to 5 pages, mobile layout, SEO setup, analytics, and optional CRM/WhatsApp integration.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Monthly Partner',
              description: 'Ongoing site care, landing page tests, CRM/WhatsApp maintenance, and Next.js updates.',
            },
          },
        ],
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <GlobalShell>{children}</GlobalShell>
      </body>
    </html>
  );
}
