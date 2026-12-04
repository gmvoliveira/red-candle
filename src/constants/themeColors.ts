import { colors } from "./colors";

export const themeTokens = [
    "background",
    "foreground",
    "card",
    "cardForeground",
    "muted",
    "mutedForeground",
    "border",
    "input",
    "inputForeground",
    "inputBorder",
    "ring",
    "shadow",
    "primary",
    "primaryForeground",
    "accent",
    "accentForeground",
    "destructive",
    "destructiveForeground",
    "success",
    "successForeground",
    "overlay",
] as const;

export type ThemeToken = (typeof themeTokens)[number];
export type ColorScheme = "light" | "dark";

export const themeColors: Record<ColorScheme, Record<ThemeToken, string>> = {
    light: {
        background: colors.white,
        foreground: colors.gray[900],
        card: colors.white,
        cardForeground: colors.gray[900],
        muted: colors.gray[50],
        mutedForeground: colors.gray[600],
        border: colors.gray[100],
        input: colors.gray[50],
        inputForeground: colors.gray[900],
        inputBorder: colors.gray[100],
        ring: colors.rose[700],
        shadow: colors.blackAlpha[8],
        primary: colors.rose[400],
        primaryForeground: colors.white,
        accent: colors.gray[100],
        accentForeground: colors.gray[900],
        destructive: colors.red[700],
        destructiveForeground: colors.white,
        success: colors.green[700],
        successForeground: colors.white,
        overlay: colors.blackAlpha[50],
    },
    dark: {
        background: colors.gray[950],
        foreground: colors.gray[100],
        card: colors.gray[800],
        cardForeground: colors.gray[100],
        muted: colors.gray[900],
        mutedForeground: colors.gray[300],
        border: colors.gray[900],
        input: colors.gray[900],
        inputForeground: colors.gray[100],
        inputBorder: colors.gray[500],
        ring: colors.rose[400],
        shadow: colors.blackAlpha[40],
        primary: colors.rose[400],
        primaryForeground: colors.gray[900],
        accent: colors.gray[700],
        accentForeground: colors.gray[100],
        destructive: colors.red[400],
        destructiveForeground: colors.gray[900],
        success: colors.green[400],
        successForeground: colors.gray[900],
        overlay: colors.blackAlpha[70],
    },
};

/** Tailwind color name for a token, e.g. `cardForeground` -> `card-foreground`. */
export const toKebabCase = (token: string): string =>
    token.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** CSS variable that holds a token's value, e.g. `--rc-card-foreground`. */
export const toCssVariable = (token: ThemeToken): string =>
    `--rc-${toKebabCase(token)}`;
