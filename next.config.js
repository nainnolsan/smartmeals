/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuración para Next.js 14
  // El App Router ya es el comportamiento por defecto
  swcMinify: true,
  images: {
    domains: [],
  },
}

module.exports = nextConfig 