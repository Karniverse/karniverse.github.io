export * from "./schema.js";
export { FRAMEWORKS, portfolioData } from "./portfolio.js";

/**
 * Normalizes a base path so it always starts and ends with "/".
 */
export function normalizeBase(base?: string | null): string {
  if (!base || base === "/") return "/";
  const trimmed = base.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}/` : "/";
}

/**
 * Resolves a shared static asset path (copied into dist/shared/assets/)
 * using runtime window.__CHAMELEON__.base or build-time fallback base.
 */
export function resolveSharedAsset(filename: string, buildBase = "/"): string {
  const clean = filename.replace(/^\/+/, "");
  if (typeof window !== "undefined") {
    const winBase = (window as unknown as { __CHAMELEON__?: { base?: string } }).__CHAMELEON__?.base;
    if (winBase) {
      return `${normalizeBase(winBase)}shared/assets/${clean}`;
    }
  }
  return `${normalizeBase(buildBase)}shared/assets/${clean}`;
}
