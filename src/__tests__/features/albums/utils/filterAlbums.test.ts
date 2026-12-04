import { describe, expect, it } from 'vitest'

import { filterAlbums, matchesAlbumFilter } from '@/features/albums/utils/filterAlbums'

import { makeAlbum } from '../../../fixtures'

const album = makeAlbum()

describe('matchesAlbumFilter', () => {
    it('matches everything for an empty or one-letter query', () => {
        expect(matchesAlbumFilter(album, '')).toBe(true)
        expect(matchesAlbumFilter(album, 'x')).toBe(true)
    })

    it('matches the album title, ignoring case', () => {
        expect(matchesAlbumFilter(album, 'earth')).toBe(true)
        expect(matchesAlbumFilter(album, 'succession')).toBe(false)
    })

    it('matches a specific field with field::term', () => {
        expect(matchesAlbumFilter(album, 'label::corbel')).toBe(true)
        expect(matchesAlbumFilter(album, 'genre::jazz')).toBe(false)
    })

    it('ignores unknown fields and short terms', () => {
        expect(matchesAlbumFilter(album, 'nope::jazz')).toBe(true)
        expect(matchesAlbumFilter(album, 'genre::j')).toBe(true)
    })
})

describe('filterAlbums', () => {
    it('sorts the matches by date added, newest first', () => {
        const older = makeAlbum({ id: 1, added: '2019-01-01T00:00:00+00:00' })
        const newer = makeAlbum({ id: 2, added: '2021-01-01T00:00:00+00:00' })

        expect(filterAlbums([older, newer], '').map(({ id }) => id)).toEqual([2, 1])
    })

    it('does not mutate the input', () => {
        const albums = [
            makeAlbum({ id: 1, added: '2019-01-01T00:00:00+00:00' }),
            makeAlbum({ id: 2, added: '2021-01-01T00:00:00+00:00' }),
        ]

        filterAlbums(albums, '')
        expect(albums.map(({ id }) => id)).toEqual([1, 2])
    })
})
