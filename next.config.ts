import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''),
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join('; '),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920],
  },
  /** Old URLs from the first version of the site (product renames, Markets → Who We Serve). */
  async redirects() {
    return [
      { source: '/products/dried-smoked-catfish', destination: '/products/smoked-catfish', permanent: true },
      { source: '/products/dried-lake-malawi-sardines-usipa', destination: '/products/dried-usipa', permanent: true },
      { source: '/products/edible-dried-caterpillars', destination: '/products/dried-caterpillars', permanent: true },
      { source: '/products/african-spices', destination: '/products', permanent: true },
      { source: '/products/category/african-spices', destination: '/products', permanent: true },
      { source: '/products/category/other-products', destination: '/products/category/specialty-foods', permanent: true },
      { source: '/markets', destination: '/who-we-serve', permanent: true },
      { source: '/markets/canada', destination: '/who-we-serve', permanent: true },
      { source: '/markets/retail', destination: '/who-we-serve/retailers', permanent: true },
      { source: '/markets/wholesale', destination: '/who-we-serve/distributors', permanent: true },
      { source: '/markets/export', destination: '/who-we-serve/distributors', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
};

export default nextConfig;
