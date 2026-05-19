const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const baseConfig = {
  trailingSlash: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

const nextConfig = withNextIntl(baseConfig);

nextConfig.env = {
  ...nextConfig.env,
  _next_intl_trailing_slash: 'false',
};

module.exports = nextConfig;
