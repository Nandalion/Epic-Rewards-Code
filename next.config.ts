import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Firebase Admin external so Vercel does not bundle a second copy.
  // A bundled copy crashes staff routes before they can return JSON.
  serverExternalPackages: ["firebase-admin"],
};

export default nextConfig;
