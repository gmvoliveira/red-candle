import { describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/apiClient'
import { listAlbums } from '@/features/albums/api/listAlbums'
import { listGenreSuggestions } from '@/features/albums/api/listGenreSuggestions'
import { updateAlbumGenre } from '@/features/albums/api/updateAlbumGenre'

import { makeAlbum } from '../../../fixtures'

const mockFetch = (body: unknown, status = 200) =>
    vi
        .spyOn(globalThis, 'fetch')
        .mockResolvedValue(Response.json(body, { status }))

describe('albums api', () => {
    it('lists albums from the results field', async () => {
        const album = makeAlbum()
        const fetchSpy = mockFetch({ results: [album] })

        await expect(listAlbums()).resolves.toEqual([album])
        expect(fetchSpy).toHaveBeenCalledWith('http://girandole.test/album/', undefined)
    })

    it('throws an ApiError on a failed response', async () => {
        mockFetch({}, 500)

        await expect(listAlbums()).rejects.toBeInstanceOf(ApiError)
    })

    it('returns the suggestions for the requested album only', async () => {
        mockFetch({
            results: [
                { album_id: 2, suggested_genres: ['Jazz'] },
                { album_id: 1, suggested_genres: ['Ambient', 'Drone'] },
            ],
        })

        await expect(listGenreSuggestions(1)).resolves.toEqual(['Ambient', 'Drone'])
    })

    it('returns no suggestions when Girandole has none', async () => {
        mockFetch({ results: [] })

        await expect(listGenreSuggestions(1)).resolves.toEqual([])
    })

    it('drops the blank suggestion Girandole returns when it has none', async () => {
        mockFetch({ results: [{ album_id: 1, suggested_genres: [''] }] })

        await expect(listGenreSuggestions(1)).resolves.toEqual([])
    })

    it('posts the new genre and returns the updated album', async () => {
        const updated = makeAlbum({ genre: 'Drone' })
        const fetchSpy = mockFetch({ results: [updated] })

        await expect(updateAlbumGenre({ albumId: 1, genre: 'Drone' })).resolves.toEqual(updated)
        expect(fetchSpy).toHaveBeenCalledWith(
            'http://girandole.test/album/1/genres',
            expect.objectContaining({ method: 'POST', body: '["Drone"]' }),
        )
    })
})
