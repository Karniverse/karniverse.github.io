/// <reference types="@sveltejs/kit" />

interface ImportMetaEnv {
  readonly VITE_CHAMELEON_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
