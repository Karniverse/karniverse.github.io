/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CHAMELEON_BASE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  __CHAMELEON__?: {
    base?: string;
    framework?: string;
  };
}
