import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin()

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    resolveAlias: {
      "next-intl/config": "./i18n/request.ts", // alias thủ công nếu vẫn fail
    },
  },
}

export default withNextIntl(nextConfig)
