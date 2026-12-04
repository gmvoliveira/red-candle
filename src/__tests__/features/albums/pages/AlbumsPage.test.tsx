import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useAlbumsStore } from '@/features/albums/albumsStore'
import AlbumsPage from '@/features/albums/pages/AlbumsPage'
import type { Album } from '@/types/album'

import { makeAlbum } from '../../../fixtures'

const albums: Album[] = [
    makeAlbum({ id: 1, album: 'Memorious Earth', genre: 'Ambient', added: '2019-01-01' }),
    makeAlbum({ id: 2, album: 'Succession', genre: null, added: '2020-01-01' }),
]

const mockGirandole = ({ failUpdate = false } = {}) =>
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
        const url = String(input)

        if (url.endsWith('/album/')) {
            return Response.json({ results: albums })
        }
        if (url.endsWith('/album/2/genres') && init?.method === 'POST') {
            if (failUpdate) {
                return new Response(null, { status: 500 })
            }
            const [genre] = JSON.parse(String(init.body)) as string[]
            return Response.json({ results: [{ ...albums[1], genre }] })
        }
        if (url.endsWith('/album/2/genres')) {
            return Response.json({
                results: [{ album_id: 2, suggested_genres: ['Drone', 'Dark Ambient'] }],
            })
        }
        return new Response(null, { status: 404 })
    })

const renderPage = () => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    })

    return render(
        <QueryClientProvider client={queryClient}>
            <AlbumsPage />
        </QueryClientProvider>,
    )
}

describe('AlbumsPage', () => {
    beforeEach(() => {
        useAlbumsStore.setState({ filterText: '', selectedAlbumId: null })
    })

    it('lists albums newest first and filters them', async () => {
        mockGirandole()
        const user = userEvent.setup()
        renderPage()

        const list = await screen.findByRole('list', { name: 'Albums' })
        const titles = within(list)
            .getAllByRole('button')
            .map((button) => button.textContent)
        expect(titles[0]).toContain('Succession')
        expect(titles[1]).toContain('Memorious Earth')

        await user.type(screen.getByLabelText('Filter album'), 'earth')
        expect(within(list).getAllByRole('button')).toHaveLength(1)
        expect(within(list).getByRole('button')).toHaveTextContent('Memorious Earth')
    })

    it('shows suggestions for the selected album and sets a genre', async () => {
        const fetchSpy = mockGirandole()
        const user = userEvent.setup()
        renderPage()

        await user.click(await screen.findByRole('button', { name: /Succession/ }))
        expect(screen.getByRole('heading', { level: 1, name: 'Succession (2015)' })).toBeInTheDocument()
        expect(screen.getByText('Set a genre below...')).toBeInTheDocument()

        await user.click(await screen.findByRole('button', { name: 'Set genre to Drone' }))

        expect(await screen.findByText('Selected')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Set genre to Drone' })).toBeDisabled()
        expect(fetchSpy).toHaveBeenCalledWith(
            'http://girandole.test/album/2/genres',
            expect.objectContaining({ method: 'POST', body: '["Drone"]' }),
        )
    })

    it('closes the album on phones with the back button or browser back', async () => {
        mockGirandole()
        const user = userEvent.setup()
        renderPage()

        await user.click(await screen.findByRole('button', { name: /Succession/ }))
        await user.click(screen.getByRole('button', { name: 'Go back to the album list' }))
        await waitFor(() => expect(useAlbumsStore.getState().selectedAlbumId).toBeNull())

        await user.click(screen.getByRole('button', { name: /Succession/ }))
        window.history.back()
        await waitFor(() => expect(useAlbumsStore.getState().selectedAlbumId).toBeNull())
    })

    it('sets a custom genre with Enter', async () => {
        const fetchSpy = mockGirandole()
        const user = userEvent.setup()
        renderPage()

        await user.click(await screen.findByRole('button', { name: /Succession/ }))
        await user.click(await screen.findByRole('button', { name: 'Show custom genre' }))
        await user.type(screen.getByLabelText('Custom genre'), 'Drone Metal{Enter}')

        expect(fetchSpy).toHaveBeenCalledWith(
            'http://girandole.test/album/2/genres',
            expect.objectContaining({ method: 'POST', body: '["Drone Metal"]' }),
        )
    })

    it('shows an error when updating the genre fails', async () => {
        mockGirandole({ failUpdate: true })
        const user = userEvent.setup()
        renderPage()

        await user.click(await screen.findByRole('button', { name: /Succession/ }))
        await user.click(await screen.findByRole('button', { name: 'Set genre to Drone' }))

        expect(await screen.findByRole('alert')).toHaveTextContent(
            "Couldn't update the genre to Drone",
        )
    })

    it('shows an error when the albums cannot be loaded', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 500 }))
        renderPage()

        expect(await screen.findByRole('alert')).toHaveTextContent("Couldn't load the albums")
    })
})
