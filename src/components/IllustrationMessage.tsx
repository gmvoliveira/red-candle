import { cn } from '@/utils/cn'

const sizes = {
    md: 'max-w-[200px] text-base',
    lg: 'max-w-[300px] text-lg',
} as const

interface IllustrationMessageProps {
    imageUrl: string
    imageAlt: string
    text: string
    size?: keyof typeof sizes
}

const IllustrationMessage = ({
    imageUrl,
    imageAlt,
    text,
    size = 'lg',
}: IllustrationMessageProps) => (
    <div
        className={cn(
            'm-auto flex flex-col items-center pb-[15vh] text-center',
            sizes[size],
        )}
    >
        <img src={imageUrl} alt={imageAlt} className="ml-4" />
        <p className="-mt-8">{text}</p>
    </div>
)

export default IllustrationMessage
