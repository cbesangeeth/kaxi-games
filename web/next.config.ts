import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isPages && {
    output: "export",
    basePath: "/kaxi-games",
    assetPrefix: "/kaxi-games/",
    images: { unoptimized: true },
  }),
  /* config options here */
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
  // Not yet supported together with `output: "export"`
  cacheComponents: !isPages,
  partialPrefetching: !isPages,
};

export default nextConfig;
