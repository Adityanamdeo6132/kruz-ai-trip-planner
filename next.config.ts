import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mma.mnewswire.com",
        pathname: "/media/**",
      },
    ],
  },
  /* config options here */
  
};

export default nextConfig;
