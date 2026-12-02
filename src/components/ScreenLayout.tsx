import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

interface ScreenLayoutProps {
    sidebar: ReactNode
    children: ReactNode
    /** Which pane phones show; desktop always shows both side by side. */
    mobilePane: 'sidebar' | 'content'
}

/** App shell: a sidebar next to the main content, owning page padding. */
const ScreenLayout = ({ sidebar, children, mobilePane }: ScreenLayoutProps) => (
    <div className="flex h-full">
        <aside
            className={cn(
                'min-h-0 w-full flex-col px-4 pt-6 lg:flex lg:w-100 lg:flex-none lg:px-8',
                mobilePane === 'sidebar' ? 'flex' : 'hidden',
            )}
        >
            {sidebar}
        </aside>
        <main
            className={cn(
                'min-w-0 flex-1 flex-col overflow-auto bg-muted p-4 lg:flex lg:p-12',
                mobilePane === 'content' ? 'flex' : 'hidden',
            )}
        >
            <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col">
                {children}
            </div>
        </main>
    </div>
)

export default ScreenLayout
