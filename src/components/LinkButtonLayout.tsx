import type { AnchorHTMLAttributes } from 'react'

import { buttonBaseClassName, buttonVariants, type ButtonVariant } from '@/constants/buttonVariants'
import { cn } from '@/utils/cn'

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
