/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { appDir: true },
  i18n: {
    locales: ['en', 'es', 'de'],
    defaultLocale: 'en'
  }
};
module.exports = nextConfig;
