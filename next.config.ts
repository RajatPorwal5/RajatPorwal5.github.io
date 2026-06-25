import type { NextConfig } from "next";

const repositoryName = process.env.GITHUB_REPOSITORY_NAME ?? "";
const isGithubPages = process.env.GITHUB_PAGES === "true";
const isUserOrgPage = repositoryName.endsWith(".github.io");
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (isGithubPages && repositoryName && !isUserOrgPage ? `/${repositoryName}` : "");

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactCompiler: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
