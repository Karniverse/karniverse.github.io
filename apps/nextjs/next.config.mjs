/** @type {import('next').NextConfig} */
const rawBase = process.env.CHAMELEON_BASE || "/";
const cleanBase = rawBase === "/" ? "" : "/" + rawBase.replace(/^\/+|\/+$/g, "");

const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: `${cleanBase}/nextjs`,
  env: {
    NEXT_PUBLIC_CHAMELEON_BASE: rawBase,
  },
};

export default nextConfig;
