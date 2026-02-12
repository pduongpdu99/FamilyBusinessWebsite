import createMiddleware from 'next-intl/middleware'
import { LOCALES, DEFAULT_LOCALE, LOCALE_PREFIX } from './next-intl.config'

export default createMiddleware({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: LOCALE_PREFIX,
})

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
}
