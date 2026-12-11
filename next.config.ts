import type { NextConfig } from "next";

// Served from the organization site root (https://<org>.github.io/).
// Set NEXT_PUBLIC_BASE_PATH="/<repo>" to serve from a project path instead.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
process.env.NEXT_PUBLIC_BASE_PATH = base;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: base || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: base },
};

export default nextConfig;
