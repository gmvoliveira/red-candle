import { useId, type InputHTMLAttributes, type ReactNode } from "react";

import { cn } from "@/utils/cn";

interface InputLayoutProps extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "id"
> {
    label: string;
    /** Decorative icon shown inside the input, on the left. */
    icon?: ReactNode;
    /** Content next to the input, such as a submit button. */
    trailing?: ReactNode;
    className?: string;
}

const InputLayout = ({
    label,
    icon,
    trailing,
    className,
    type = "text",
    ...props
}: InputLayoutProps) => {
    const id = useId();

    return (
        <div className={cn("flex flex-col gap-2", className)}>
            <label htmlFor={id} className="text-sm">
                {label}
            </label>
            <div className="flex items-center gap-2">
                <div className="relative min-w-0 flex-1">
                    {icon && (
                        <span
                            aria-hidden
                            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-xl text-primary"
                        >
                            {icon}
                        </span>
                    )}
                    <input
                        id={id}
                        type={type}
                        className={cn(
                            "h-12 w-full appearance-none rounded-lg border-2 border-input-border bg-input px-5 text-base text-input-foreground outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring",
                            icon !== undefined && "pl-12",
                        )}
                        {...props}
                    />
                </div>
                {trailing}
            </div>
        </div>
    );
};

export default InputLayout;
