import type { ButtonHTMLAttributes } from 'react'

import { cn } from '@/utils/cn'

import { buttonBaseClassName, buttonVariants, type ButtonVariant } from './buttonVariants'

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
