import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "image-worker.mindtrip.ai" },
      { protocol: "https", hostname: "images.mindtrip.ai" },
      { protocol: "https", hostname: "img02.restaurantguru.com" }
    ]
  }
};

export default nextConfig;
