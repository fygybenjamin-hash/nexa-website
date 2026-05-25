import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    /* Évite les erreurs d’optimisation (projet sur OneDrive / Windows) */
    unoptimized: true,
  },
};

export default nextConfig;
