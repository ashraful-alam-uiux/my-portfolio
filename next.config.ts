import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 * Locally NEXT_PUBLIC_BASE_PATH is unset, so the site serves from "/".
 * The GitHub Actions deploy workflow sets NEXT_PUBLIC_BASE_PATH=/my-portfolio
 * so assets resolve under https://ashraful-alam-uiux.github.io/my-portfolio/
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
