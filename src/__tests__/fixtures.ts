import type { Album } from '@/types/album'

export const makeAlbum = (overrides: Partial<Album> = {}): Album => ({
    id: 1,
    added: '2020-01-01T00:00:00+00:00',
    album: 'Memorious Earth',
    albumartist: '*AR',
    year: '2015',
    genre: 'Ambient',
    artpath: null,
    label: 'Corbel Stone Press',
    ...overrides,
})
