import type { ApiResponse } from '@/types/api'

export class ApiError extends Error {
    readonly status: number

    constructor(message: string, status: number) {
        super(message)
        this.name = 'ApiError'
        this.status = status
    }
}

/**
 * Girandole address: the runtime config from the Docker image if set,
 * otherwise `VITE_GIRANDOLE_BASE_URL` from `.env`.
 */
const getBaseUrl = (): string =>
    window.__RED_CANDLE_CONFIG__?.girandoleBaseUrl ||
    import.meta.env.VITE_GIRANDOLE_BASE_URL

/** Absolute URL of a Girandole endpoint, e.g. `getApiUrl('album/')`. */
export const getApiUrl = (path: string): string => {
    const baseUrl = getBaseUrl().replace(/\/+$/, '')
    return `${baseUrl}/${path.replace(/^\/+/, '')}`
}

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
    const response = await fetch(getApiUrl(path), init)

    if (!response.ok) {
        throw new ApiError(
            `Request to /${path} failed with status ${response.status}.`,
            response.status,
        )
    }

    const body = (await response.json()) as ApiResponse<T>
    return body.results
}

export const apiGet = <T>(path: string): Promise<T> => request<T>(path)

export const apiPost = <T>(path: string, data: unknown): Promise<T> =>
    request<T>(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
