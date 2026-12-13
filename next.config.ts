import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{ source: '/:path*', headers: securityHeaders }],

  // Addresses that worked on the previous site.
  redirects: async () => [
    { source: '/technology', destination: '/tech', permanent: true },
    { source: '/contact', destination: '/#contact', permanent: false },
    { source: '/about', destination: '/#contact', permanent: false },
    { source: '/brand/original', destination: '/brand', permanent: true },
  ],
};

export default nextConfig;
