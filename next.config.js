// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ['localhost'], 
  },
  // Другие экспериментальные функции (если нужны)
  experimental: {
    // другие допустимые experimental опции
  }
,
images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'img.freepik.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.googleusercontent.com',
        pathname: '/**',
      },
      // Добавьте другие домены по мере необходимости
    ],
    // Для локальных изображений
    domains: ['localhost'],
  },

};
module.exports = nextConfig;