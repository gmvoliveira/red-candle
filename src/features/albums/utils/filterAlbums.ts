import type { Album } from '@/types/album'

const MIN_TERM_LENGTH = 2

/**
 * Matches an album against the filter text. Plain text matches the album
 * title; `field::term` matches any album field, e.g. `genre::jazz`.
 * Terms shorter than two characters match everything.
 */
export const matchesAlbumFilter = (album: Album, query: string): boolean => {
    const [field = '', term] = query.split('::')

    if (term === undefined) {
        return (
            field.length < MIN_TERM_LENGTH ||
            album.album.toLowerCase().includes(field.toLowerCase())
        )
    }

    if (Object.hasOwn(album, field) && term.length >= MIN_TERM_LENGTH) {
        return String(album[field])
            .toLowerCase()
            .includes(term.toLowerCase())
    }

    return true
}

/** Albums matching the filter, most recently added first. */
export const filterAlbums = (albums: Album[], query: string): Album[] =>
    albums
        .filter((album) => matchesAlbumFilter(album, query))
        .sort((a, b) => b.added.localeCompare(a.added))
