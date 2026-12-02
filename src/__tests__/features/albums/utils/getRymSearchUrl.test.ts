import { describe, expect, it } from 'vitest'

import { getRymSearchUrl } from '@/features/albums/utils/getRymSearchUrl'

import { makeAlbum } from '../../../fixtures'

describe('getRymSearchUrl', () => {
    it('searches for artist and album, encoding every space', () => {
        const url = getRymSearchUrl(
            makeAlbum({ albumartist: 'Bohren & der Club of Gore', album: 'Sunset Mission' }),
        )

        expect(url).toBe(
            'https://rateyourmusic.com/search?searchtype=l&searchterm=Bohren+%26+der+Club+of+Gore+Sunset+Mission',
        )
    })
})
