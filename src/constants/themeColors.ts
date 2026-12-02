import { colors } from './colors'

export const themeTokens = [
    'background',
    'foreground',
    'card',
    'cardForeground',
    'muted',
    'mutedForeground',
    'border',
    'input',
    'ring',
    'shadow',
    'primary',
    'primaryForeground',
    'accent',
    'accentForeground',
    'destructive',
    'destructiveForeground',
    'success',
    'successForeground',
    'overlay',
] as const

export type ThemeToken = (typeof themeTokens)[number]
export type ColorScheme = 'light' | 'dark'

export const themeColors: Record<ColorScheme, Record<ThemeToken, string>> = {
    light: {
        background: colors.white,
        foreground: colors.gray850,
        card: colors.white,
        cardForeground: colors.gray850,
        muted: colors.gray50,
        mutedForeground: colors.gray600,
        border: colors.gray100,
        input: colors.gray400,
        ring: colors.rose700,
        shadow: colors.blackAlpha8,
        primary: colors.rose700,
        primaryForeground: colors.white,
        accent: colors.gray100,
        accentForeground: colors.gray850,
        destructive: colors.red700,
        destructiveForeground: colors.white,
        success: colors.green800,
        successForeground: colors.white,
        overlay: colors.blackAlpha50,
    },
    dark: {
        background: colors.gray950,
        foreground: colors.gray75,
        card: colors.gray800,
        cardForeground: colors.gray75,
        muted: colors.gray900,
        mutedForeground: colors.gray300,
        border: colors.gray850,
        input: colors.gray500,
        ring: colors.rose400,
        shadow: colors.blackAlpha40,
        primary: colors.rose400,
        primaryForeground: colors.gray850,
        accent: colors.gray700,
        accentForeground: colors.gray75,
        destructive: colors.red400,
        destructiveForeground: colors.gray850,
        success: colors.green400,
        successForeground: colors.gray850,
        overlay: colors.blackAlpha70,
    },
}

/** Tailwind color name for a token, e.g. `cardForeground` -> `card-foreground`. */
export const toKebabCase = (token: string): string =>
    token.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

/** CSS variable that holds a token's value, e.g. `--rc-card-foreground`. */
export const toCssVariable = (token: ThemeToken): string =>
    `--rc-${toKebabCase(token)}`
