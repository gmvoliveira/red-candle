/** An album as returned by Girandole (a subset of the beets album fields). */
export interface Album {
    id: number
    added: string
    album: string
    albumartist: string
    year: string
    genre: string | null
    artpath?: string | null
    [field: string]: unknown
}

export interface GenreSuggestion {
    album_id: number
    suggested_genres: string[] | null
}

export interface UpdateAlbumGenreInput {
    albumId: number
    genre: string
}
