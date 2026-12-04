/**
 * Raw palette. Only this file and `themeColors.ts` may reference raw color
 * values; everything else uses the semantic tokens from `themeColors.ts`.
 *
 * Every hue has a full scale from 50 (lightest) to 950 (darkest).
 */
export const colors = {
    white: "hsl(0 0% 100%)",
    black: "hsl(0 0% 0%)",

    gray: {
        50: "hsl(0 0% 96%)",
        100: "hsl(0 0% 91%)",
        200: "hsl(0 0% 83%)",
        300: "hsl(0 0% 65%)",
        400: "hsl(0 0% 56%)",
        500: "hsl(0 0% 50%)",
        600: "hsl(0 0% 40%)",
        700: "hsl(0 0% 30%)",
        800: "hsl(0 0% 20%)",
        900: "hsl(0 0% 14%)",
        950: "hsl(0 0% 9%)",
    },

    /** Brand pink; 400 is the brand color (#FF6A81). */
    rose: {
        50: "hsl(351 100% 97%)",
        100: "hsl(351 100% 94%)",
        200: "hsl(351 100% 88%)",
        300: "hsl(351 100% 80%)",
        400: "hsl(351 100% 71%)",
        500: "hsl(351 90% 62%)",
        600: "hsl(350 80% 53%)",
        700: "hsl(350 75% 46%)",
        800: "hsl(350 72% 38%)",
        900: "hsl(350 68% 30%)",
        950: "hsl(350 70% 18%)",
    },

    red: {
        50: "hsl(0 86% 97%)",
        100: "hsl(0 93% 94%)",
        200: "hsl(0 96% 89%)",
        300: "hsl(0 94% 82%)",
        400: "hsl(0 90% 71%)",
        500: "hsl(0 84% 60%)",
        600: "hsl(0 72% 51%)",
        700: "hsl(0 72% 45%)",
        800: "hsl(0 70% 35%)",
        900: "hsl(0 63% 31%)",
        950: "hsl(0 75% 15%)",
    },

    green: {
        50: "hsl(138 76% 97%)",
        100: "hsl(141 84% 93%)",
        200: "hsl(141 79% 85%)",
        300: "hsl(142 77% 73%)",
        400: "hsl(142 60% 60%)",
        500: "hsl(142 71% 45%)",
        600: "hsl(142 76% 36%)",
        700: "hsl(142 72% 29%)",
        800: "hsl(143 64% 24%)",
        900: "hsl(144 61% 20%)",
        950: "hsl(145 80% 10%)",
    },

    /** Black at a given opacity (percent), for shadows and overlays. */
    blackAlpha: {
        8: "hsl(0 0% 0% / 0.08)",
        40: "hsl(0 0% 0% / 0.4)",
        50: "hsl(0 0% 0% / 0.5)",
        70: "hsl(0 0% 0% / 0.7)",
    },
} as const;
