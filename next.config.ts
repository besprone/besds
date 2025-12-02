import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  // Para deployment en servidor propio con Node.js
  output: 'standalone',
  
  // Para export estático (descomenta si necesitas export estático)
  // output: 'export',
  // trailingSlash: true,
  // images: {
  //   unoptimized: true,
  // },
  
  reactStrictMode: true,
  images: {
    domains: [],
    // Para export estático, descomenta:
    // unoptimized: true,
  },
  
  // Optimizaciones
  compress: true,
  poweredByHeader: false,
  
  // Configuración de basePath si está en subdirectorio
  // basePath: '/design-system',
  
  // Configuración de assetPrefix para CDN (opcional)
  // assetPrefix: process.env.ASSET_PREFIX || '',
};

export default nextConfig;

