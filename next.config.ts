import type { NextConfig } from "next";

const THREE_MONTHS_CACHE = [
  { key: "Cache-Control", value: "public, max-age=7776000" },
];

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 7776000,
    // Next 16 restricts quality to [75] unless configured — allow the
    // project's editorial quality range (spec: 70–85).
    qualities: [70, 75, 78, 80, 85],
  },
  async headers() {
    return [
      { source: "/videos/:path*", headers: THREE_MONTHS_CACHE },
      { source: "/images/:path*", headers: THREE_MONTHS_CACHE },
    ];
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
