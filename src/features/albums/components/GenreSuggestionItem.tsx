import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import BadgeLayout from '@/components/BadgeLayout'
import ButtonLayout from '@/components/ButtonLayout'
import ListItemLayout from '@/components/ListItemLayout'
import Spinner from '@/components/Spinner'
import { useTranslation } from '@/i18n'

interface GenreSuggestionItemProps {
    genre: string
    isSelected: boolean
    isUpdating: boolean
    onSelect: (genre: string) => void
}

const GenreSuggestionItem = ({
    genre,
    isSelected,
    isUpdating,
    onSelect,
}: GenreSuggestionItemProps) => {
    const { t } = useTranslation()

    return (
        <ListItemLayout>
            <span className="min-w-0 flex-1">{genre}</span>
            {isSelected && (
                <BadgeLayout variant="subtle">
                    {isUpdating ? (
                        <Spinner label={t('albums.genre.updating')} />
                    ) : (
                        t('genres.selected')
                    )}
                </BadgeLayout>
            )}
            <ButtonLayout
                variant="icon"
                aria-label={t('genres.select', { genre })}
                disabled={isSelected || isUpdating}
                onClick={() => onSelect(genre)}
            >
                <FontAwesomeIcon icon={faArrowRight} />
            </ButtonLayout>
        </ListItemLayout>
    )
}

export default GenreSuggestionItem
