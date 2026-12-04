import { useSyncExternalStore } from 'react'

import { DESKTOP_MIN_WIDTH } from '@/constants/breakpoints'

const query = `(min-width: ${DESKTOP_MIN_WIDTH}px)`

const subscribe = (onChange: () => void) => {
    const mediaQuery = window.matchMedia(query)
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
}

const getSnapshot = () => window.matchMedia(query).matches

/** Whether the window is wide enough for the desktop layout. */
export const useIsDesktop = (): boolean =>
    useSyncExternalStore(subscribe, getSnapshot)
