import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Trang đơn: nhúng CSS vào HTML để bỏ một lượt tải chặn hiển thị
  experimental: { inlineCss: true },
  images: {
    // Ảnh đã dựng sẵn từng cỡ bằng `npm run images`; các cỡ phải khớp WIDTHS trong scripts/build-images.mjs
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [480, 640, 828, 1080, 1280, 1920],
    imageSizes: [],
  },
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
