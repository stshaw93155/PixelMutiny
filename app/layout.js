import { Space_Grotesk, Inter, IBM_Plex_Mono } from 'next/font/google';
import './druva-theme.css';
import GlobalShell from './components/GlobalShell';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://pixelmutiny.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'PixelMutiny DigiMedia — Next.js Website Development Company in Delhi NCR',
  description:
    'Next.js websites, CRM pipelines, and WhatsApp lead automation for service businesses, clinics, law firms, D2C brands, and startups in India.',
  alternates: { canonical: '/' },
  keywords: [
    'Next.js website development company in Delhi NCR',
    'Website design for startups India',
    'PixelMutiny DigiMedia',
    'CRM and WhatsApp lead automation',
    'Monthly website retainer India',
  ],
  authors: [{ name: 'PixelMutiny DigiMedia Private Limited' }],
  openGraph: {
    title: 'PixelMutiny DigiMedia — Next.js Website Development in Delhi NCR',
    description:
      'Custom Next.js websites, CRM pipelines, and WhatsApp automation built in 2–4 weeks.',
    url: '/',
    siteName: 'PixelMutiny DigiMedia',
    images: [
      {
        url: '/projects/avenor.png',
        width: 1200,
        height: 630,
        alt: 'Avenor Logistics interface by PixelMutiny DigiMedia',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PixelMutiny DigiMedia — Next.js Website Development in Delhi NCR',
    description:
      'Custom Next.js websites, CRM pipelines, and WhatsApp automation built in 2–4 weeks.',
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
  themeColor: '#0B0B0C',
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
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}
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
