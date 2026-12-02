import { useId, useState, type FormEvent } from 'react'
import { faArrowRight, faMinus, faPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import ButtonLayout from '@/components/ButtonLayout'
import CardLayout from '@/components/CardLayout'
import InputLayout from '@/components/InputLayout'
import TextLayout from '@/components/TextLayout'
import { useTranslation } from '@/i18n'
import { cn } from '@/utils/cn'

interface CustomGenreFormProps {
    isUpdating: boolean
    onSubmit: (genre: string) => void
}

const CustomGenreForm = ({ isUpdating, onSubmit }: CustomGenreFormProps) => {
    const { t } = useTranslation()
    const contentId = useId()
    const [isOpen, setIsOpen] = useState(false)
    const [genre, setGenre] = useState('')

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const trimmed = genre.trim()
        if (trimmed) {
            onSubmit(trimmed)
        }
    }

    return (
        <CardLayout
            variant="raised"
            className={cn(
                'mt-2 flex flex-col transition-opacity',
                !isOpen && 'opacity-60 hover:opacity-100 focus-within:opacity-100',
            )}
        >
            <div className="flex items-center justify-between gap-4">
                <TextLayout variant="label" as="h3" className="text-base">
                    {t('genres.custom.title')}
                </TextLayout>
                <ButtonLayout
                    variant="toggle"
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    aria-label={t(isOpen ? 'genres.custom.hide' : 'genres.custom.show')}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <FontAwesomeIcon icon={isOpen ? faMinus : faPlus} />
                </ButtonLayout>
            </div>
            <div id={contentId} hidden={!isOpen}>
                {isOpen && (
                    <form
                        onSubmit={handleSubmit}
                        className="mt-4 motion-safe:animate-fade-slide-in"
                    >
                        <InputLayout
                            label={t('genres.custom.label')}
                            placeholder={t('genres.custom.placeholder')}
                            value={genre}
                            onChange={(event) => setGenre(event.target.value)}
                            autoComplete="off"
                            enterKeyHint="send"
                            trailing={
                                <ButtonLayout
                                    type="submit"
                                    variant="icon"
                                    aria-label={t('genres.custom.submit')}
                                    disabled={isUpdating || !genre.trim()}
                                >
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </ButtonLayout>
                            }
                        />
                    </form>
                )}
            </div>
        </CardLayout>
    )
}

export default CustomGenreForm
