import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle for the Docker image; Vercel ignores this.
  output: "standalone",
  // Dev-only badge. Bottom-left sits on top of the theme toggle in the sidebar.
  devIndicators: { position: "bottom-right" },
};

export default nextConfig;
