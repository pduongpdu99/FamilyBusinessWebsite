import { getRequestConfig } from "next-intl/server";

const LOCALES = ["vi", "en"] as const;
const DEFAULT_LOCALE = "vi" as const;

export const LOCALE_PREFIX = "always" as const;

export type Locale = (typeof LOCALES)[number];

export default getRequestConfig(async ({ locale }) => ({
  messages: {
    ...(await import(`./messages/${locale}/common.json`)).default,
    ...(await import(`./messages/${locale}/home.json`)).default,
    ...(await import(`./messages/${locale}/services.json`)).default,
    ...(await import(`./messages/${locale}/contact.json`)).default,
    ...(await import(`./messages/${locale}/faq.json`)).default,
  },
}));

export { LOCALES, DEFAULT_LOCALE };
