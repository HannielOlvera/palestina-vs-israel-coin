/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  assetPrefix: process.env.NODE_ENV === 'production' ? '/palestina-vs-israel-coin/' : '',
  basePath: process.env.NODE_ENV === 'production' ? '/palestina-vs-israel-coin' : '',
  experimental: {
    appDir: true
  }
}

module.exports = nextConfig
