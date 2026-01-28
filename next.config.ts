import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Picsum Photos (Lorem Picsum) - reliable placeholder service
      { protocol: "https", hostname: "picsum.photos", pathname: "/**" },
      // Unsplash images (for specific photo IDs)
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      // Pexels (alternative free image service)
      { protocol: "https", hostname: "images.pexels.com", pathname: "/**" },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
  // PWA optimizations
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
