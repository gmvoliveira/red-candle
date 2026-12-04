import { useMemo } from 'react'

import IllustrationMessage from '@/components/IllustrationMessage'
import MessageLayout from '@/components/MessageLayout'
import PageLoader from '@/components/PageLoader'
import ScreenLayout from '@/components/ScreenLayout'
import candlestickImage from '@/images/candlestick-holder.svg'
import { useDetailHistory } from '@/hooks/useDetailHistory'
import { useTranslation } from '@/i18n'

import { useAlbumsStore } from '../albumsStore'
import AlbumFilter from '../components/AlbumFilter'
import AlbumHeader from '../components/AlbumHeader'
import AlbumList from '../components/AlbumList'
import GenreSuggestions from '../components/GenreSuggestions'
import { useListAlbumsQuery } from '../hooks/useListAlbumsQuery'
import { useListGenreSuggestionsQuery } from '../hooks/useListGenreSuggestionsQuery'
import { useUpdateAlbumGenreMutation } from '../hooks/useUpdateAlbumGenreMutation'
import { filterAlbums } from '../utils/filterAlbums'

const AlbumsPage = () => {
    const { t } = useTranslation()
    const filterText = useAlbumsStore((state) => state.filterText)
    const selectedAlbumId = useAlbumsStore((state) => state.selectedAlbumId)
    const selectAlbum = useAlbumsStore((state) => state.selectAlbum)
    const clearSelection = useAlbumsStore((state) => state.clearSelection)

    const albumsQuery = useListAlbumsQuery()
    const suggestionsQuery = useListGenreSuggestionsQuery(selectedAlbumId)
    const updateGenre = useUpdateAlbumGenreMutation()

    const visibleAlbums = useMemo(
        () => filterAlbums(albumsQuery.data ?? [], filterText),
        [albumsQuery.data, filterText],
    )
    const selectedAlbum =
        albumsQuery.data?.find((album) => album.id === selectedAlbumId) ?? null
    const closeAlbum = useDetailHistory(selectedAlbum !== null, clearSelection)

    // Only report the mutation state for the album that is on screen.
    const isMutationForSelectedAlbum =
        updateGenre.variables?.albumId === selectedAlbumId
    const pendingGenre =
        updateGenre.isPending && isMutationForSelectedAlbum
            ? updateGenre.variables.genre
            : null
    const failedGenre =
        updateGenre.isError && isMutationForSelectedAlbum
            ? updateGenre.variables.genre
            : null

    const handleSelectAlbum = (albumId: number) => {
        if (!updateGenre.isPending) {
            updateGenre.reset()
        }
        selectAlbum(albumId)
    }

    const handleSelectGenre = (genre: string) => {
        if (selectedAlbumId !== null) {
            updateGenre.mutate({ albumId: selectedAlbumId, genre })
        }
    }

    if (albumsQuery.isLoading) {
        return <PageLoader isLoading />
    }

    return (
        <ScreenLayout
            mobilePane={selectedAlbum ? 'content' : 'sidebar'}
            sidebar={
                <>
                    <AlbumFilter />
                    <nav className="-mx-4 mt-6 flex min-h-0 flex-1 flex-col border-t border-border lg:-mx-8">
                        {albumsQuery.isError ? (
                            <MessageLayout variant="error" className="mx-4 my-6 lg:mx-8">
                                {t('albums.list.error')}
                            </MessageLayout>
                        ) : (
                            <AlbumList
                                albums={visibleAlbums}
                                selectedAlbumId={selectedAlbumId}
                                onSelect={handleSelectAlbum}
                            />
                        )}
                    </nav>
                </>
            }
        >
            {selectedAlbum ? (
                <div className="flex flex-col gap-8">
                    <AlbumHeader
                        album={selectedAlbum}
                        pendingGenre={pendingGenre}
                        onBack={closeAlbum}
                    />
                    <GenreSuggestions
                        key={selectedAlbum.id}
                        suggestions={suggestionsQuery.data}
                        isLoading={suggestionsQuery.isLoading}
                        isError={suggestionsQuery.isError}
                        currentGenre={pendingGenre ?? selectedAlbum.genre}
                        isUpdating={updateGenre.isPending}
                        failedGenre={failedGenre}
                        onSelect={handleSelectGenre}
                    />
                </div>
            ) : (
                <IllustrationMessage
                    imageUrl={candlestickImage}
                    imageAlt={t('albums.detail.emptyAlt')}
                    text={t('albums.detail.empty')}
                />
            )}
        </ScreenLayout>
    )
}

export default AlbumsPage
