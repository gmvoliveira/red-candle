import { useCallback, useEffect, useRef } from 'react'

import { useIsDesktop } from './useIsDesktop'

/**
 * On phones a detail view replaces the list, so it gets its own history
 * entry: the back gesture or browser back button closes it instead of
 * leaving the app. Returns a `close` function for an in-app back button.
 */
export const useDetailHistory = (isOpen: boolean, onClose: () => void) => {
    const isDesktop = useIsDesktop()
    const hasHistoryEntry = useRef(false)
    const onCloseRef = useRef(onClose)

    useEffect(() => {
        onCloseRef.current = onClose
    }, [onClose])

    useEffect(() => {
        if (isOpen && !isDesktop && !hasHistoryEntry.current) {
            window.history.pushState({ detail: true }, '')
            hasHistoryEntry.current = true
        }
    }, [isOpen, isDesktop])

    useEffect(() => {
        const handlePopState = () => {
            if (hasHistoryEntry.current) {
                hasHistoryEntry.current = false
                onCloseRef.current()
            }
        }

        window.addEventListener('popstate', handlePopState)
        return () => window.removeEventListener('popstate', handlePopState)
    }, [])

    return useCallback(() => {
        if (hasHistoryEntry.current) {
            // The popstate listener calls onClose.
            window.history.back()
        } else {
            onCloseRef.current()
        }
    }, [])
}
