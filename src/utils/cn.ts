/** Joins class names, skipping falsy values. */
export const cn = (...classNames: (string | false | null | undefined)[]) =>
    classNames.filter(Boolean).join(' ')
