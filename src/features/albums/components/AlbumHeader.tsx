import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import BadgeLayout from '@/components/BadgeLayout'
import ButtonLayout from '@/components/ButtonLayout'
import CardLayout from '@/components/CardLayout'
import LinkButtonLayout from '@/components/LinkButtonLayout'
import Spinner from '@/components/Spinner'
import TextLayout from '@/components/TextLayout'
import { useTranslation } from '@/i18n'
import type { Album } from '@/types/album'

import { getRymSearchUrl } from '../utils/getRymSearchUrl'
import AlbumCover from './AlbumCover'

interface AlbumHeaderProps {
    album: Album
    /** Genre being written right now, if any. */
    pendingGenre: string | null
    onBack: () => void
}

const AlbumHeader = ({ album, pendingGenre, onBack }: AlbumHeaderProps) => {
    const { t } = useTranslation()

    return (
        <CardLayout as="header" className="flex flex-col gap-4">
            <ButtonLayout
                variant="ghost"
                aria-label={t('albums.detail.back')}
                onClick={onBack}
                className="self-start lg:hidden"
            >
                <FontAwesomeIcon icon={faArrowLeft} className="text-xl" />
            </ButtonLayout>
            <div className="flex gap-4 lg:gap-8">
                <AlbumCover album={album} size="lg" />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <TextLayout variant="title">
                        {t('albums.detail.title', {
                            album: album.album,
                            year: album.year,
                        })}
                    </TextLayout>
                    <TextLayout variant="subtitle">{album.albumartist}</TextLayout>
                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                        {pendingGenre !== null ? (
                            <BadgeLayout>
                                {pendingGenre}
                                <Spinner label={t('albums.genre.updating')} />
                            </BadgeLayout>
                        ) : (
                            <BadgeLayout variant={album.genre ? 'default' : 'subtle'}>
                                {album.genre || t('albums.genre.none')}
                            </BadgeLayout>
                        )}
                        <LinkButtonLayout
                            href={getRymSearchUrl(album)}
                            external
                            className="ml-auto"
                        >
                            {t('albums.detail.findOnRym')}
                        </LinkButtonLayout>
                    </div>
                </div>
            </div>
        </CardLayout>
    )
}

export default AlbumHeader
