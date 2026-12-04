import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

const cardVariants = {
    default: 'rounded-xl bg-card p-4 text-card-foreground lg:p-8',
    raised: 'rounded-lg bg-card px-5 py-4 text-card-foreground shadow-soft',
} as const

interface CardLayoutProps {
    variant?: keyof typeof cardVariants
    as?: 'div' | 'section' | 'header'
    className?: string
    children: ReactNode
}

const CardLayout = ({
    variant = 'default',
    as: Element = 'div',
    className,
    children,
}: CardLayoutProps) => (
    <Element className={cn(cardVariants[variant], className)}>
        {children}
    </Element>
)

export default CardLayout
