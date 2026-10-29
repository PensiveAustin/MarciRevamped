import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The original site's photos live on Go Daddy's image CDN. Allow-listing
    // exactly this host + path prefix lets next/image resize them on Vercel.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img1.wsimg.com",
        pathname: "/isteam/ip/**",
      },
      { protocol: "https", hostname: "img1.wsimg.com", pathname: "/isteam/stock/**" },
    ],
  },
};

export default nextConfig;
