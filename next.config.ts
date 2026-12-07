import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Pin Turbopack root to prevent it scanning parent dirs with stray lockfiles */
  turbopack: {
    root: process.cwd(),
  },

  /* Image optimization for better performance */
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Allow images from any https source - narrow this down in production
      },
    ],
  },

  async redirects() {
    return [{ source: "/homepage", destination: "/", permanent: true }];
  },

  /* Security and performance headers */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
        ],
      },
    ]
  },

  /* Trailing slash behavior - consistent URLs are important for SEO */
  trailingSlash: false,

  /* Enable compression */
  compress: true,
};

export default nextConfig;
