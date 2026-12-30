import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const repoBasePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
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
  async redirects() {
    return [
      {
        source: `${repoBasePath}/`,
        destination: '/upload',
        permanent: false, // Use true (308) for permanent SEO redirects, false (307) for temporary
      },
      {
        source: '/',
        destination: '/upload',
        permanent: false, // Use true (308) for permanent SEO redirects, false (307) for temporary
      },
    ];
  },
};

export default nextConfig;
