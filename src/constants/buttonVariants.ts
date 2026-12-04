export const buttonVariants = {
    primary:
        'inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-1.5 text-sm text-primary-foreground transition-opacity hover:opacity-90 active:opacity-75',
    icon: 'inline-flex size-12 shrink-0 items-center justify-center rounded-lg text-xl text-primary transition-[color,scale] duration-100 hover:text-foreground active:scale-90 disabled:pointer-events-none disabled:[&>svg]:opacity-30',
    toggle: 'inline-flex size-8 shrink-0 items-center justify-center rounded-md text-xl text-primary transition-[color,scale] duration-100 hover:text-foreground active:scale-90',
    /** A raised list row; `aria-current` marks the selected one. */
    listItem:
        "relative flex w-full items-center gap-4 rounded-lg bg-card px-5 py-4 text-left text-sm font-bold text-card-foreground shadow-soft transition-[box-shadow,background-color,scale] duration-100 active:scale-[0.98] after:absolute after:top-0 after:-left-4 after:h-full after:w-3 after:-translate-x-full after:rounded-r-md after:bg-primary after:content-[''] aria-[current=true]:bg-transparent aria-[current=true]:shadow-none aria-[current=true]:after:translate-x-0 lg:after:-left-8",
    ghost: 'inline-flex items-center gap-2 rounded-md text-sm text-primary transition-[color,scale] duration-100 hover:text-foreground active:scale-90',
} as const

export type ButtonVariant = keyof typeof buttonVariants

export const buttonBaseClassName =
    'cursor-pointer touch-manipulation select-none border-0 no-underline outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
