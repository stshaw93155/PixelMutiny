/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

// Strict baseline CSP compatible with Next.js App Router, next/font, and JSON-LD.
// 'unsafe-eval' is omitted in production.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? '' : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  isProd ? 'upgrade-insecure-requests' : '',
]
  .filter(Boolean)
  .join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
];

const nextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
  },
  async redirects() {
    return [
      { source: '/work', destination: '/works', permanent: true },
      { source: '/work/:slug', destination: '/works/:slug', permanent: true },
      { source: '/agency', destination: '/about', permanent: true },
      { source: '/pricing', destination: '/services', permanent: true },
      { source: '/pricing/:path*', destination: '/services', permanent: true },
      { source: '/portfolio', destination: '/works', permanent: true },
      { source: '/portfolio/:path*', destination: '/works', permanent: true },
      { source: '/projects', destination: '/works', permanent: true },
      { source: '/project/:slug', destination: '/works/:slug', permanent: true },
      { source: '/case-studies', destination: '/works', permanent: true },
      { source: '/case-study/:slug', destination: '/works/:slug', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
