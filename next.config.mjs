import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tells the browser-side editor whether GitHub storage is switched on.
  env: { NEXT_PUBLIC_KEYSTATIC_REPO: process.env.KEYSTATIC_REPO ?? "" },
  // Some server pages read the content folder while running, so it must be deployed with them.
  outputFileTracingIncludes: { "/*": ["./content/**/*"] },
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
};
export default nextConfig;
