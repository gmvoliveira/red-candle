import { useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'

import IllustrationMessage from '@/components/IllustrationMessage'
import albumImage from '@/images/album.svg'
import { useTranslation } from '@/i18n'
import type { Album } from '@/types/album'

import AlbumListItem from './AlbumListItem'

/** Height of one album row plus the gap below it, before measuring. */
const ESTIMATED_ROW_HEIGHT = 80
const ROW_GAP = 8

interface AlbumListProps {
    albums: Album[]
    selectedAlbumId: number | null
    onSelect: (albumId: number) => void
}

/**
 * Scrollable album list. Libraries hold thousands of albums, so only the
 * rows in view are rendered.
 */
const AlbumList = ({ albums, selectedAlbumId, onSelect }: AlbumListProps) => {
    const { t } = useTranslation()
    const scrollRef = useRef<HTMLDivElement>(null)

    // The virtualizer returns functions the React Compiler can't memoize;
    // that is expected for this library.
    // eslint-disable-next-line react-hooks/incompatible-library
    const virtualizer = useVirtualizer({
        count: albums.length,
        getScrollElement: () => scrollRef.current,
        estimateSize: () => ESTIMATED_ROW_HEIGHT,
        getItemKey: (index) => albums[index]?.id ?? index,
        gap: ROW_GAP,
        overscan: 6,
    })

    return (
        <div
            ref={scrollRef}
            className="min-h-0 flex-1 overflow-auto px-4 py-6 lg:px-8"
        >
            {albums.length === 0 ? (
                <IllustrationMessage
                    imageUrl={albumImage}
                    imageAlt={t('albums.list.emptyAlt')}
                    text={t('albums.list.empty')}
                    size="md"
                />
            ) : (
                <ul
                    aria-label={t('albums.list.label')}
                    className="relative"
                    // Positioning comes from the virtualizer.
                    style={{ height: virtualizer.getTotalSize() }}
                >
                    {virtualizer.getVirtualItems().map((row) => {
                        const album = albums[row.index]

                        return album ? (
                            <AlbumListItem
                                key={row.key}
                                ref={virtualizer.measureElement}
                                data-index={row.index}
                                aria-setsize={albums.length}
                                aria-posinset={row.index + 1}
                                className="absolute inset-x-0 top-0"
                                style={{ transform: `translateY(${row.start}px)` }}
                                album={album}
                                isSelected={album.id === selectedAlbumId}
                                onSelect={onSelect}
                            />
                        ) : null
                    })}
                </ul>
            )}
        </div>
    )
}

export default AlbumList
