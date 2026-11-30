import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const monorepoRoot = path.resolve(fileURLToPath(new URL("../..", import.meta.url)));

const nextConfig: NextConfig = {
  // Bundle the S3 client instead of loading it as a Turbopack external. Next lists it as a
  // default server external, and under `bun --bun next dev` the hashed external symlink in
  // .next/dev/node_modules fails to resolve, which turns every /api route into an empty 500.
  transpilePackages: ["@bma/ui", "@bma/api", "@aws-sdk/client-s3"],
  turbopack: {
    root: monorepoRoot,
  },
};

export default nextConfig;
