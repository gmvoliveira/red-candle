import { apiGet } from '@/api/apiClient'
import type { GenreSuggestion } from '@/types/album'

/**
 * Genre suggestions for one album; an empty list when Girandole has none.
 * Girandole returns `[""]` when it finds no genres, so blanks are dropped.
 */
export const listGenreSuggestions = async (
    albumId: number,
): Promise<string[]> => {
    const suggestions = await apiGet<GenreSuggestion[]>(
        `album/${albumId}/genres`,
    )

    const genres =
        suggestions.find((suggestion) => suggestion.album_id === albumId)
            ?.suggested_genres ?? []

    return genres.map((genre) => genre.trim()).filter(Boolean)
}
