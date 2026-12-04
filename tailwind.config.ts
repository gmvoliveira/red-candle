import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

import {
    themeColors,
    themeTokens,
    toCssVariable,
    toKebabCase,
} from './src/constants/themeColors'

const cssVariables = (scheme: keyof typeof themeColors) =>
    Object.fromEntries(
        themeTokens.map((token) => [
            toCssVariable(token),
            themeColors[scheme][token],
        ]),
    )

export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: Object.fromEntries(
                themeTokens.map((token) => [
                    toKebabCase(token),
                    `var(${toCssVariable(token)})`,
                ]),
            ),
            fontFamily: {
                sans: ['Ubuntu', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                soft: `0 0 16px 0 var(${toCssVariable('shadow')})`,
            },
        },
    },
    plugins: [
        plugin(({ addBase }) => {
            addBase({
                ':root': { ...cssVariables('light'), colorScheme: 'light' },
                '.dark': { ...cssVariables('dark'), colorScheme: 'dark' },
            })
        }),
    ],
} satisfies Config
