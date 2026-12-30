import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const repoBasePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  assetPrefix: process.env.NEXT_PUBLIC_IMAGE_BASE_URL || '',
  trailingSlash: true,
  images: {
    unoptimized: true, // Required for static export without an image server
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isProd && repoBasePath
    ? {
        basePath: repoBasePath,
        assetPrefix: `${repoBasePath}/`,
      }
    : {}),
};

export default nextConfig;
