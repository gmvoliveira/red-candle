import type { Album } from '@/types/album'

/** RateYourMusic release search for the album. */
export const getRymSearchUrl = (album: Album): string => {
    const params = new URLSearchParams({
        searchtype: 'l',
        searchterm: `${album.albumartist} ${album.album}`,
    })

    return `https://rateyourmusic.com/search?${params.toString()}`
}
