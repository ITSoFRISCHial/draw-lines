import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  // Static export served by Cloudflare Workers static assets (see DEPLOYMENT.md).
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
