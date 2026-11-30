import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const monorepoRoot = path.resolve(fileURLToPath(new URL("../..", import.meta.url)));

const nextConfig: NextConfig = {
  transpilePackages: ["@bma/ui", "@bma/api"],
  turbopack: {
    root: monorepoRoot,
  },
};

export default nextConfig;
