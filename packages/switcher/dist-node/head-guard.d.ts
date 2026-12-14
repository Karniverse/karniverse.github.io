/**
 * Generates the compact, synchronous inline <script> injected into <head>
 * for root (currentFw = null) and each framework HTML document.
 */
export declare function buildHeadGuardScript(currentFw: string | null, basePath: string): string;
