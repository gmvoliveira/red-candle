import { getApiUrl } from '@/api/apiClient'

export const getAlbumArtUrl = (albumId: number): string =>
    getApiUrl(`album/${albumId}/art`)
