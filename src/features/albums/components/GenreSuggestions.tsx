import MessageLayout from '@/components/MessageLayout'
import Spinner from '@/components/Spinner'
import TextLayout from '@/components/TextLayout'
import { useTranslation } from '@/i18n'

import CustomGenreForm from './CustomGenreForm'
import GenreSuggestionItem from './GenreSuggestionItem'

interface GenreSuggestionsProps {
    suggestions: string[] | undefined
    isLoading: boolean
    isError: boolean
    /** The album's genre, or the one being written right now. */
    currentGenre: string | null
    isUpdating: boolean
    /** Genre whose update failed, if any. */
    failedGenre: string | null
    onSelect: (genre: string) => void
}

const GenreSuggestions = ({
    suggestions,
    isLoading,
    isError,
    currentGenre,
    isUpdating,
    failedGenre,
    onSelect,
}: GenreSuggestionsProps) => {
    const { t } = useTranslation()

    return (
        <section className="flex flex-col gap-4 lg:max-w-md">
            <div className="flex items-center gap-3">
                <TextLayout variant="heading">
                    {t(isLoading ? 'genres.loadingTitle' : 'genres.title')}
                </TextLayout>
                {isLoading && <Spinner className="text-primary" />}
            </div>

            {failedGenre !== null && (
                <MessageLayout variant="error">
                    {t('genres.updateError', { genre: failedGenre })}
                </MessageLayout>
            )}

            {isError && (
                <MessageLayout variant="error">{t('genres.error')}</MessageLayout>
            )}

            {suggestions?.length === 0 && (
                <MessageLayout>{t('genres.empty')}</MessageLayout>
            )}

            {suggestions && suggestions.length > 0 && (
                <ul aria-label={t('genres.list.label')} className="flex flex-col gap-2">
                    {suggestions.map((genre) => (
                        <GenreSuggestionItem
                            key={genre}
                            genre={genre}
                            isSelected={genre === currentGenre}
                            isUpdating={isUpdating}
                            onSelect={onSelect}
                        />
                    ))}
                </ul>
            )}

            {!isLoading && (
                <CustomGenreForm isUpdating={isUpdating} onSubmit={onSelect} />
            )}
        </section>
    )
}

export default GenreSuggestions
