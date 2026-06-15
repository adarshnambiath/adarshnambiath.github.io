import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: 'export',

  trailingSlash: true,

  images: {
    unoptimized: true,

    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },

  // Needed only for GitHub Pages project sites
  // basePath: isProd ? '/portfolioa' : '',
  // assetPrefix: isProd ? '/portfolioa/' : '',
};

export default nextConfig;