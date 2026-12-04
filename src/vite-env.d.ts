/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_GIRANDOLE_BASE_URL: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}

/** Runtime config from `config.js`, written by the Docker image on startup. */
interface Window {
    __RED_CANDLE_CONFIG__?: {
        girandoleBaseUrl?: string
    }
}
