import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  // OpenNext publishes this value at /BUILD_ID alongside the Worker.
  generateBuildId: async () => process.env.WORKERS_CI_COMMIT_SHA || null,
  async redirects() {
    return [
      { source: "/space", destination: "/", permanent: true },
      { source: "/mission/:path*", destination: "/", permanent: true },
    ];
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
