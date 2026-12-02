/**
 * Raw palette. Only this file and `themeColors.ts` may reference raw color
 * values; everything else uses the semantic tokens from `themeColors.ts`.
 */
export const colors = {
    white: 'hsl(0 0% 100%)',
    gray50: 'hsl(0 0% 96%)',
    gray75: 'hsl(0 0% 93%)',
    gray100: 'hsl(0 0% 91%)',
    gray300: 'hsl(0 0% 65%)',
    gray400: 'hsl(0 0% 56%)',
    gray500: 'hsl(0 0% 50%)',
    gray600: 'hsl(0 0% 40%)',
    gray700: 'hsl(0 0% 24%)',
    gray800: 'hsl(0 0% 17%)',
    gray850: 'hsl(0 0% 14%)',
    gray900: 'hsl(0 0% 13%)',
    gray950: 'hsl(0 0% 9%)',

    blackAlpha8: 'hsl(0 0% 0% / 0.08)',
    blackAlpha40: 'hsl(0 0% 0% / 0.4)',
    blackAlpha50: 'hsl(0 0% 0% / 0.5)',
    blackAlpha70: 'hsl(0 0% 0% / 0.7)',

    /** Brand pink (#FF6A81). Too light for text or icons on a light background. */
    rose400: 'hsl(351 100% 71%)',
    /** Deeper brand pink that meets AA contrast on light backgrounds. */
    rose700: 'hsl(350 75% 46%)',

    red400: 'hsl(0 90% 71%)',
    red700: 'hsl(0 72% 45%)',
    green400: 'hsl(142 60% 60%)',
    green800: 'hsl(142 72% 29%)',
} as const
