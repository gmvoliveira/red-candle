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

    const rymLink = (
        <LinkButtonLayout href={getRymSearchUrl(album)} external>
            {t('albums.detail.findOnRym')}
        </LinkButtonLayout>
    )

    return (
        <>
            {/*
                Below desktop: a sticky bar with back on the left, actions on the
                right. `-top-4` cancels the page padding, so it sticks flush to
                the top instead of leaving a gap content scrolls through.
            */}
            <div className="sticky -top-4 z-10 -mx-4 -mt-4 -mb-4 flex items-center justify-between bg-muted/90 py-2 pr-4 pl-2 backdrop-blur lg:hidden">
                <ButtonLayout
                    variant="icon"
                    aria-label={t('albums.detail.back')}
                    onClick={onBack}
                >
                    <FontAwesomeIcon icon={faArrowLeft} />
                </ButtonLayout>
                {rymLink}
            </div>

            <CardLayout
                as="header"
                className="flex flex-col gap-4 sm:flex-row sm:gap-6 lg:gap-8"
            >
                <AlbumCover album={album} size="lg" />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <TextLayout variant="title">
                        {t('albums.detail.title', {
                            album: album.album,
                            year: album.year,
                        })}
                    </TextLayout>
                    <TextLayout variant="subtitle">{album.albumartist}</TextLayout>
                    <div className="flex items-center justify-between gap-2 pt-3 sm:mt-auto sm:pt-4">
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
                        <div className="hidden lg:block">{rymLink}</div>
                    </div>
                </div>
            </CardLayout>
        </>
    )
}

export default AlbumHeader
