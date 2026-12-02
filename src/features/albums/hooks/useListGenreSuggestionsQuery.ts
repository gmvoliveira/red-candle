import { skipToken, useQuery } from '@tanstack/react-query'

import { listGenreSuggestions } from '../api/listGenreSuggestions'
import { albumKeys } from '../queryKeys'

export const useListGenreSuggestionsQuery = (albumId: number | null) =>
    useQuery({
        queryKey: albumKeys.genreSuggestions(albumId ?? -1),
        queryFn:
            albumId === null ? skipToken : () => listGenreSuggestions(albumId),
        // Suggestions come from an external service and rarely change.
        staleTime: 5 * 60_000,
    })
