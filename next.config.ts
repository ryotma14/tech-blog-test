import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "qiita-image-store.s3.ap-northeast-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "images.microcms-assets.io",
      },
    ],
  },
  cacheComponents: true, // キャッシュを有効にする
};

export default nextConfig;
