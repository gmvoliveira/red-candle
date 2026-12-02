import type { AnchorHTMLAttributes } from 'react'

import { cn } from '@/utils/cn'

import { buttonBaseClassName, buttonVariants, type ButtonVariant } from './buttonVariants'

interface LinkButtonLayoutProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    variant?: ButtonVariant
    /** Opens the link in a new tab, safely. */
    external?: boolean
}

const LinkButtonLayout = ({
    variant = 'primary',
    external = false,
    className,
    ...props
}: LinkButtonLayoutProps) => (
    <a
        className={cn(buttonBaseClassName, buttonVariants[variant], className)}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        {...props}
    />
)

export default LinkButtonLayout
