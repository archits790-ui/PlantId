/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PLANT_ID_API_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}