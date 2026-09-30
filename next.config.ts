import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  images: {
    // Next 16 restricts quality to [75] unless configured — allow the
    // project's editorial quality range (spec: 70–85).
    qualities: [70, 75, 78, 80, 85],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
