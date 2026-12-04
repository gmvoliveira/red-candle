import { useTranslation } from '@/i18n'
import { cn } from '@/utils/cn'

interface SpinnerProps {
    className?: string
    /** Accessible name; defaults to a generic loading message. */
    label?: string
}

/** Small inline loading indicator, e.g. for a refetch or a pending update. */
const Spinner = ({ className, label }: SpinnerProps) => {
    const { t } = useTranslation()

    return (
        <span
            role="status"
            aria-label={label ?? t('common.loading')}
            className={cn(
                'inline-block size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent',
                className,
            )}
        />
    )
}

export default Spinner
