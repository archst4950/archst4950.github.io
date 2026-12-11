import type { NextConfig } from "next";

// Served from amanjayedi.com/digital-fabrication-fall-2026/ (GitHub Pages project site).
// Set NEXT_PUBLIC_BASE_PATH="" to serve from a domain root instead.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "/digital-fabrication-fall-2026";
process.env.NEXT_PUBLIC_BASE_PATH = base;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: base || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: base },
};

export default nextConfig;
