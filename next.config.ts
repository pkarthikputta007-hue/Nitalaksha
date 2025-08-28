import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  outputFileTracingRoot: __dirname,
  images: {
    unoptimized: true,
    domains: [],
  },
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
