
import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,

  basePath: isGitHubPages ? "/tarefa30" : undefined,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
