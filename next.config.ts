import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Vercel makes 5,000 sizes a month for free, and each width is one of them.
    imageSizes: [96, 256],
    deviceSizes: [480, 828, 1400, 2000],
    // 31 days. An uploaded photo never changes: a new one has a new address.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "loremflickr.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.bmwgroup-classic.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  // The posts used to live at /feed: old links and bookmarks still work.
  async redirects() {
    return [{ source: "/feed", destination: "/", permanent: true }];
  },
  output: "standalone",
  reactStrictMode: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  compress: true,
  reactCompiler: true,
  experimental: {
    optimizeCss: true,
  },
};

export default nextConfig;
