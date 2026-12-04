import { en, type TranslationKey } from './en'

export type TranslationParams = Record<string, string | number>

/** Looks up a string and fills in `{name}` placeholders from `params`. */
export const translate = (
    key: TranslationKey,
    params?: TranslationParams,
): string =>
    en[key].replace(/\{(\w+)\}/g, (placeholder, name: string) =>
        params && name in params ? String(params[name]) : placeholder,
    )
