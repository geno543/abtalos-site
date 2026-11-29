import type { NextConfig } from 'next';

// Plain HTML per route in out/, served by any static host. No image server in an export, so images
// are prepared as WebP widths by tools/images.mjs and used as they are.
const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;
