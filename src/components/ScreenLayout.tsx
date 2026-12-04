import type { ReactNode } from 'react'

import { useIsDesktop } from '@/hooks/useIsDesktop'
import { cn } from '@/utils/cn'

interface ScreenLayoutProps {
    sidebar: ReactNode
    children: ReactNode
    /**
     * Which pane phones show. Desktop always shows both side by side; on
     * phones the content opens as a page on top of the sidebar, which stays
     * rendered underneath so its scroll position is kept.
     */
    mobilePane: 'sidebar' | 'content'
}

/** App shell: a sidebar next to the main content, owning page padding. */
const ScreenLayout = ({ sidebar, children, mobilePane }: ScreenLayoutProps) => {
    const isDesktop = useIsDesktop()
    const isSidebarCovered = !isDesktop && mobilePane === 'content'

    return (
        <div className="flex h-full">
            <aside
                inert={isSidebarCovered}
                aria-hidden={isSidebarCovered || undefined}
                className="flex min-h-0 w-full flex-col px-4 pt-6 lg:w-100 lg:flex-none lg:px-8"
            >
                {sidebar}
            </aside>
            <main
                className={cn(
                    // No top padding on phones: the content's own top bar sits flush
                    // against the top of the screen.
                    'min-w-0 flex-1 flex-col overflow-auto bg-muted px-4 pb-4 lg:static lg:z-auto lg:flex lg:p-12',
                    mobilePane === 'content' ? 'fixed inset-0 z-10 flex' : 'hidden',
                )}
            >
                <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col">
                    {children}
                </div>
            </main>
        </div>
    )
}

export default ScreenLayout
