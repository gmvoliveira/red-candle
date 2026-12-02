import { apiGet } from '@/api/apiClient'
import type { GenreSuggestion } from '@/types/album'

/** Genre suggestions for one album; an empty list when Girandole has none. */
export const listGenreSuggestions = async (
    albumId: number,
): Promise<string[]> => {
    const suggestions = await apiGet<GenreSuggestion[]>(
        `album/${albumId}/genres`,
    )

    return (
        suggestions.find((suggestion) => suggestion.album_id === albumId)
            ?.suggested_genres ?? []
    )
}
