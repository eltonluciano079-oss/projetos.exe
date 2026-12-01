import type { NextConfig } from "next";

// STATIC_EXPORT=1 gera uma versão estática só para pré-visualização (sem servidor).
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(staticExport
    ? { output: "export", distDir: ".next-export", images: { unoptimized: true } }
    : { images: { formats: ["image/avif", "image/webp"] } }),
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
