import { translate } from './translate'

/**
 * The app only ships English for now; this hook is the single entry point
 * so a locale switch can be added later without touching components.
 */
export const useTranslation = () => ({ t: translate })
