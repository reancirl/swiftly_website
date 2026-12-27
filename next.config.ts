import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  async headers() {
    if (!isDev) return [];
    // Revalidate mutable dev chunks (prevents 4-hour CDN stale cache)
    // while still allowing 304 Not Modified for unchanged vendor chunks.
    return [
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, must-revalidate",
          },
        ],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.wigs.com",
        pathname: "/cdn/shop/files/**",
      },
      {
        protocol: "https",
        hostname: "thewildsvenue.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "symptomsweb.com",
        pathname: "/logo.png",
      },
      {
        protocol: "https",
        hostname: "www.canwell.com.au",
        pathname: "/images/v2/hero-natural-medicine.jpg",
      },
      {
        protocol: "https",
        hostname: "www.connectnigeria.com",
        pathname: "/og-image.png",
      },
    ],
  },
};

export default nextConfig;
