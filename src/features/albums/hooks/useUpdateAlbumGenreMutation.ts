import { useMutation, useQueryClient } from '@tanstack/react-query'

import type { Album } from '@/types/album'

import { updateAlbumGenre } from '../api/updateAlbumGenre'
import { albumKeys } from '../queryKeys'

export const useUpdateAlbumGenreMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: updateAlbumGenre,
        onSuccess: (updatedAlbum) => {
            queryClient.setQueryData<Album[]>(albumKeys.list(), (albums) =>
                albums?.map((album) =>
                    album.id === updatedAlbum.id ? updatedAlbum : album,
                ),
            )
        },
    })
}
