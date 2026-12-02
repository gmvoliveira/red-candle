import IllustrationMessage from '@/components/IllustrationMessage'
import albumImage from '@/images/album.svg'
import { useTranslation } from '@/i18n'
import type { Album } from '@/types/album'

import AlbumListItem from './AlbumListItem'

interface AlbumListProps {
    albums: Album[]
    selectedAlbumId: number | null
    onSelect: (albumId: number) => void
}

const AlbumList = ({ albums, selectedAlbumId, onSelect }: AlbumListProps) => {
    const { t } = useTranslation()

    if (albums.length === 0) {
        return (
            <IllustrationMessage
                imageUrl={albumImage}
                imageAlt={t('albums.list.emptyAlt')}
                text={t('albums.list.empty')}
                size="md"
            />
        )
    }

    return (
        <ul aria-label={t('albums.list.label')} className="flex flex-col gap-2">
            {albums.map((album) => (
                <AlbumListItem
                    key={album.id}
                    album={album}
                    isSelected={album.id === selectedAlbumId}
                    onSelect={onSelect}
                />
            ))}
        </ul>
    )
}

export default AlbumList
