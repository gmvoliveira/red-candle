import type { ButtonHTMLAttributes } from 'react'

import { buttonBaseClassName, buttonVariants, type ButtonVariant } from '@/constants/buttonVariants'
import { cn } from '@/utils/cn'

interface ButtonLayoutProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
}

const ButtonLayout = ({
    variant = 'primary',
    className,
    type = 'button',
    ...props
}: ButtonLayoutProps) => (
    <button
        type={type}
        className={cn(buttonBaseClassName, buttonVariants[variant], className)}
        {...props}
    />
)

export default ButtonLayout
