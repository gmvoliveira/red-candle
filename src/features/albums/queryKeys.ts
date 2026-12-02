export const albumKeys = {
    all: ['albums'] as const,
    list: () => [...albumKeys.all, 'list'] as const,
    detail: (albumId: number) => [...albumKeys.all, 'detail', albumId] as const,
    genreSuggestions: (albumId: number) =>
        [...albumKeys.detail(albumId), 'genre-suggestions'] as const,
}
