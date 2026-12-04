import { useEffect } from 'react'

const query = '(prefers-color-scheme: dark)'

/** Keeps the `dark` class on <html> in sync with the system color scheme. */
export const useSystemColorScheme = () => {
    useEffect(() => {
        const mediaQuery = window.matchMedia(query)
        const apply = () =>
            document.documentElement.classList.toggle('dark', mediaQuery.matches)

        apply()
        mediaQuery.addEventListener('change', apply)
        return () => mediaQuery.removeEventListener('change', apply)
    }, [])
}
