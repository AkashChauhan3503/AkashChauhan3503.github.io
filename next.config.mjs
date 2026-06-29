/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export so the site can be hosted on GitHub Pages (no Node server).
  output: "export",

  // Served from the domain root (AkashChauhan3503.github.io). No basePath needed.
  // If you ever move this to a project repo (e.g. /portfolio), set:
  //   basePath: "/portfolio",
  //   assetPrefix: "/portfolio/",

  // GitHub Pages serves each route as a folder with an index.html.
  trailingSlash: true,

  images: {
    // next/image optimization requires a server; disable it for static export.
    unoptimized: true,
  },

  // Surface lint/type problems during `next build` instead of silently passing.
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },

  reactStrictMode: true,
};

export default nextConfig;
