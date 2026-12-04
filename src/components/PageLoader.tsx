import flame from '@/images/flame.svg'
import { useDelayedFlag } from '@/hooks/useDelayedFlag'
import { useTranslation } from '@/i18n'

interface PageLoaderProps {
    isLoading: boolean
}

/**
 * The single loading indicator of a page. Waits a moment before appearing,
 * so fast loads never flash it.
 */
const PageLoader = ({ isLoading }: PageLoaderProps) => {
    const { t } = useTranslation()
    const isVisible = useDelayedFlag(isLoading)

    if (!isVisible) {
        return null
    }

    return (
        <div
            role="status"
            aria-label={t('common.loading')}
            className="flex h-full items-center justify-center"
        >
            <div className="relative size-20">
                <div className="absolute inset-0 animate-spin rounded-full border-3 border-muted border-r-transparent border-b-transparent" />
                <img
                    src={flame}
                    alt=""
                    className="absolute inset-2 size-16 rounded-full bg-muted"
                />
            </div>
        </div>
    )
}

export default PageLoader
