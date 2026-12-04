import { afterEach, describe, expect, it } from 'vitest'

import { getApiUrl } from '@/api/apiClient'

describe('getApiUrl', () => {
    afterEach(() => {
        delete window.__RED_CANDLE_CONFIG__
    })

    it('uses VITE_GIRANDOLE_BASE_URL by default', () => {
        expect(getApiUrl('album/')).toBe('http://girandole.test/album/')
    })

    it('prefers the runtime config from the Docker image', () => {
        window.__RED_CANDLE_CONFIG__ = { girandoleBaseUrl: 'http://music.lan:8080/' }

        expect(getApiUrl('/album/1/art')).toBe('http://music.lan:8080/album/1/art')
    })
})
