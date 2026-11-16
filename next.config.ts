import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Keep links to the old static .html pages working
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/tapahtumat.html", destination: "/tapahtumat", permanent: true },
      { source: "/toimijat.html", destination: "/toimijat", permanent: true },
    ];
  },
};

export default nextConfig;
