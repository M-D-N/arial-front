import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    quietDeps: true, // 🔕 глушит deprecated warning’и из SCSS libs (HTML5UP)
  },
};

export default nextConfig;
