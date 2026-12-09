import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 예전 주소(daeyong.vercel.app)로 들어오면 새 도메인으로 영구 이동 (검색엔진 중복 방지)
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "daeyong.vercel.app" }],
        destination: "https://www.officedepot-b2bmro.co.kr/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
