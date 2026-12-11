const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/PRADA-PERFUMES" : "";

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  ...(isPages
    ? {
        output: "export",
        basePath,
        assetPrefix: `${basePath}/`,
        images: { unoptimized: true }
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath
  }
};
