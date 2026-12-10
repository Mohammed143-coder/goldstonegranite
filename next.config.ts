// import type { NextConfig } from "next";



// const nextConfig: NextConfig = {
//   output: "standalone",
//   images: {
//     formats: ["image/avif", "image/webp"],
//     deviceSizes: [480, 640, 750, 1080, 1200, 1920],
//     minimumCacheTTL: 7776000,
//     // Next 16 restricts quality to [75] unless configured — allow the
//     // project's editorial quality range (spec: 70–85).
//     qualities: [70, 75, 78, 80, 85],
//   },
  
//   typescript: {
//     ignoreBuildErrors: true,
//   },
//   experimental: {
//     inlineCss: true,
//   },
//   reactStrictMode: false,
// };

// export default nextConfig;
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    inlineCss: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
