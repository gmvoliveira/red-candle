import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

const messageVariants = {
    info: "border-border bg-card text-foreground",
    success: "border-success bg-card text-foreground",
    error: "border-destructive bg-card text-foreground",
} as const;

interface MessageLayoutProps {
    variant?: keyof typeof messageVariants;
    className?: string;
    children: ReactNode;
}

const MessageLayout = ({
    variant = "info",
    className,
    children,
}: MessageLayoutProps) => (
    <div
        role={variant === "error" ? "alert" : "status"}
        aria-live={variant === "error" ? "assertive" : "polite"}
        className={cn(
            "rounded-lg border-l-4 px-4 py-3 text-sm",
            messageVariants[variant],
            className,
        )}
    >
        {children}
    </div>
);

export default MessageLayout;
