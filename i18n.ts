import { getRequestConfig } from 'next-intl/server';

const locales = ['en', 'ur'];

export default getRequestConfig(async ({ locale }) => {
  if (!locales.includes(locale as any)) {
    return {};
  }

  return {
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
