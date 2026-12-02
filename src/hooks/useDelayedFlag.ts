import { useEffect, useState } from 'react'

/**
 * Follows `active`, but only turns on after `delayMs`, so short loads never
 * flash a loading indicator. Turns off immediately.
 */
export const useDelayedFlag = (active: boolean, delayMs = 200): boolean => {
    const [delayed, setDelayed] = useState(false)

    useEffect(() => {
        if (!active) {
            return
        }

        const timeout = window.setTimeout(() => setDelayed(true), delayMs)
        return () => {
            window.clearTimeout(timeout)
            setDelayed(false)
        }
    }, [active, delayMs])

    return active && delayed
}
