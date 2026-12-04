import type { ElementType, ReactNode } from 'react'

import { cn } from '@/utils/cn'

const textVariants = {
    title: 'text-2xl font-bold',
    subtitle: 'text-lg font-bold text-muted-foreground',
    heading: 'text-lg font-bold',
    body: 'text-base',
    label: 'text-sm font-bold',
    muted: 'text-sm text-muted-foreground',
} as const

type TextVariant = keyof typeof textVariants

const defaultElements: Record<TextVariant, ElementType> = {
    title: 'h1',
    subtitle: 'p',
    heading: 'h2',
    body: 'p',
    label: 'span',
    muted: 'p',
}

interface TextLayoutProps {
    variant?: TextVariant
    as?: ElementType
    truncate?: boolean
    className?: string
    title?: string
    children: ReactNode
}

const TextLayout = ({
    variant = 'body',
    as,
    truncate = false,
    className,
    ...props
}: TextLayoutProps) => {
    const Element = as ?? defaultElements[variant]

    return (
        <Element
            className={cn(
                textVariants[variant],
                truncate && 'block truncate',
                className,
            )}
            {...props}
        />
    )
}

export default TextLayout
