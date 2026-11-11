import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev server is reached over the LAN; without this Next blocks its client
  // resources, the page never hydrates, and typed entries are lost on reload.
  allowedDevOrigins: ["192.168.86.86"],
};

export default nextConfig;
