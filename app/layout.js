import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './gilroy.css';
import './globals.css';
import './onlines-theme.css';
import './redesign.css';
import GlobalShell from './components/GlobalShell';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://pixelmutiny.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'PixelMutiny DigiMedia — High-Converting Next.js Websites & Growth Retainers',
  description:
    'High-converting Next.js websites and automated lead systems—launched fast and grown every month. Partner with PixelMutiny DigiMedia for setup sprints and monthly retainers.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'PixelMutiny',
    'PixelMutiny DigiMedia',
    'Next.js Web Development',
    'Conversion Website Sprint',
    'Lead Automation Systems',
    'Monthly Growth Retainers',
    'CRM & WhatsApp Automation',
    'UI/UX Design',
    'Landing Page Design',
  ],
  authors: [{ name: 'PixelMutiny DigiMedia Private Limited' }],
  openGraph: {
    title: 'PixelMutiny DigiMedia — High-Converting Next.js Websites & Growth Retainers',
    description:
      'High-converting Next.js websites and automated lead systems—launched fast and grown every month.',
    url: '/',
    siteName: 'PixelMutiny DigiMedia',
    images: [
      {
        url: '/projects/avenor.png',
        width: 1200,
        height: 630,
        alt: 'PixelMutiny DigiMedia — Next.js Websites and Growth Systems',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PixelMutiny DigiMedia — High-Converting Next.js Websites & Growth Retainers',
    description:
      'High-converting Next.js websites and automated lead systems—launched fast and grown every month.',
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
  themeColor: '#07070A',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'PixelMutiny DigiMedia Private Limited',
  alternateName: 'PixelMutiny',
  url: SITE_URL,
  logo: `${SITE_URL}/img/logo-main.png`,
  image: `${SITE_URL}/projects/avenor.png`,
  description:
    'High-converting Next.js websites and automated lead systems—launched fast and grown every month.',
  telephone: '+919315580036',
  email: 'hello@pixelmutiny.com',
  priceRange: '₹₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'DLF Cyber Hub Design Lab, Phase 2, Sector 24',
    addressLocality: 'Gurugram',
    addressRegion: 'Haryana',
    postalCode: '122002',
    addressCountry: 'IN',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '19:00',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'PixelMutiny Sprints & Retainers',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Conversion Website Sprint',
          description: 'Custom Next.js site (up to 5 pages), mobile-first UI, technical SEO, analytics, and launch support.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Website + Lead System Sprint',
          description: 'Custom Next.js site plus CRM/WhatsApp lead capture, booking calendar integration, and automated email follow-ups.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Growth & Lead Engine Retainer',
          description: 'Site care, new landing page or funnel test monthly, CRM/WhatsApp automation upkeep, ad/social creatives, and conversion review calls.',
        },
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <GlobalShell>{children}</GlobalShell>
      </body>
    </html>
  );
}
