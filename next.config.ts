import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    // Screenshots are already small webp files, and /_next/image returns 400 on Netlify.
    unoptimized: true,
  },
};

export default nextConfig;
