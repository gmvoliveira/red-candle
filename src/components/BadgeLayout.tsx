import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

const badgeVariants = {
    default: 'bg-muted text-foreground',
    subtle: 'bg-muted text-muted-foreground',
} as const

interface BadgeLayoutProps {
    variant?: keyof typeof badgeVariants
    className?: string
    children: ReactNode
}

const BadgeLayout = ({
    variant = 'default',
    className,
    children,
}: BadgeLayoutProps) => (
    <span
        className={cn(
            'inline-flex items-center gap-2 rounded-md px-4 py-1.5 text-sm font-normal',
            badgeVariants[variant],
            className,
        )}
    >
        {children}
    </span>
)

export default BadgeLayout
