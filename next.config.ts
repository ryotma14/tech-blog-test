import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https", // 画像のURLのプロトコルを指定
        hostname: "pbs.twimg.com", // 画像のURLのホスト名を指定
        // port: "",
        // pathname: "/media/**",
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
