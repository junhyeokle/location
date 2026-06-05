import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    // Serve AVIF first (≈50% smaller), fall back to WebP (≈30% smaller) — per-browser automatic
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes:  [64, 128, 240, 384, 640],
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },
};

export default nextConfig;
