import { apiPost } from '@/api/apiClient'
import type { Album, UpdateAlbumGenreInput } from '@/types/album'

/** Writes the genre to the album's files and returns the updated album. */
export const updateAlbumGenre = async ({
    albumId,
    genre,
}: UpdateAlbumGenreInput): Promise<Album> => {
    const [album] = await apiPost<Album[]>(`album/${albumId}/genres`, [genre])

    if (!album) {
        throw new Error(`No album returned after updating album ${albumId}.`)
    }

    return album
}
