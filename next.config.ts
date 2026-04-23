import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local mock images are served from /public/mock and need no config.
    // When real external assets are added (Cloudinary, Vimeo thumbnails, etc.),
    // add their hostnames here so next/image can optimize them.
    remotePatterns: [
      // { protocol: "https", hostname: "images.unsplash.com" },
      // { protocol: "https", hostname: "res.cloudinary.com" },
      // { protocol: "https", hostname: "i.vimeocdn.com" },
    ],
  },
};

export default nextConfig;
