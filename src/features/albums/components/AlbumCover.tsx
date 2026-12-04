import { useTranslation } from '@/i18n'
import type { Album } from '@/types/album'
import { cn } from '@/utils/cn'

import { getAlbumArtUrl } from '../api/getAlbumArtUrl'

const sizes = {
    sm: 'size-12',
    lg: 'size-40 sm:size-32',
} as const

interface AlbumCoverProps {
    album: Album
    size?: keyof typeof sizes
    className?: string
}

const AlbumCover = ({ album, size = 'sm', className }: AlbumCoverProps) => {
    const { t } = useTranslation()

    return (
        <div
            className={cn(
                'flex shrink-0 items-start rounded-full bg-muted',
                sizes[size],
                className,
            )}
        >
            {album.artpath && (
                <img
                    src={getAlbumArtUrl(album.id)}
                    alt={t('albums.cover.alt')}
                    loading="lazy"
                    className="size-full rounded-md object-cover"
                />
            )}
        </div>
    )
}

export default AlbumCover
