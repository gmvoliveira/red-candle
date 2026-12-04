import { useQuery } from '@tanstack/react-query'

import { listAlbums } from '../api/listAlbums'
import { albumKeys } from '../queryKeys'

export const useListAlbumsQuery = () =>
    useQuery({
        queryKey: albumKeys.list(),
        queryFn: listAlbums,
    })
