import type { LiHTMLAttributes } from 'react'

import { cn } from '@/utils/cn'

const listItemVariants = {
    /** A raised row with its own background, e.g. a genre suggestion. */
    default:
        'flex items-center gap-4 rounded-lg bg-card py-1 pr-1 pl-5 font-medium text-card-foreground shadow-soft',
    /** No styling of its own, for items that are a button themselves. */
    plain: 'flex',
} as const

interface ListItemLayoutProps extends LiHTMLAttributes<HTMLLIElement> {
    variant?: keyof typeof listItemVariants
}

const ListItemLayout = ({
    variant = 'default',
    className,
    ...props
}: ListItemLayoutProps) => (
    <li className={cn(listItemVariants[variant], className)} {...props} />
)

export default ListItemLayout
