import { apiGet } from '@/api/apiClient'
import type { Album } from '@/types/album'

export const listAlbums = (): Promise<Album[]> => apiGet<Album[]>('album/')
