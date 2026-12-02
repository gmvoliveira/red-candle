import { create } from 'zustand'

interface AlbumsState {
    filterText: string
    selectedAlbumId: number | null
    setFilterText: (filterText: string) => void
    selectAlbum: (albumId: number) => void
    clearSelection: () => void
}

export const useAlbumsStore = create<AlbumsState>()((set) => ({
    filterText: '',
    selectedAlbumId: null,
    setFilterText: (filterText) => set({ filterText }),
    selectAlbum: (selectedAlbumId) => set({ selectedAlbumId }),
    clearSelection: () => set({ selectedAlbumId: null }),
}))
