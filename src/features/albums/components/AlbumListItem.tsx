import ButtonLayout from '@/components/ButtonLayout'
import ListItemLayout from '@/components/ListItemLayout'
import TextLayout from '@/components/TextLayout'
import { useTranslation } from '@/i18n'
import type { Album } from '@/types/album'

import AlbumCover from './AlbumCover'

interface AlbumListItemProps {
    album: Album
    isSelected: boolean
    onSelect: (albumId: number) => void
}

const AlbumListItem = ({ album, isSelected, onSelect }: AlbumListItemProps) => {
    const { t } = useTranslation()
    const title = t('albums.detail.title', {
        album: album.album,
        year: album.year,
    })

    return (
        <ListItemLayout variant="plain">
            <ButtonLayout
                variant="listItem"
                aria-current={isSelected}
                onClick={() => onSelect(album.id)}
            >
                <AlbumCover album={album} className="-my-2 -ml-2" />
                <span className="min-w-0">
                    <TextLayout variant="label" truncate title={title}>
                        {title}
                    </TextLayout>
                    <TextLayout
                        variant="muted"
                        as="span"
                        truncate
                        title={album.albumartist}
                    >
                        {album.albumartist}
                    </TextLayout>
                </span>
            </ButtonLayout>
        </ListItemLayout>
    )
}

export default AlbumListItem
