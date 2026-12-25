import type { NextConfig } from 'next'

/**
 * The host publishes plain files from dist/, so the site is exported.
 * trailingSlash writes /solutions/index.html, which static hosts serve at /solutions/.
 */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  distDir: process.env.NODE_ENV === 'production' ? 'dist' : '.next',
  images: { unoptimized: true },
  agentRules: false,
  experimental: { agentUpgrade: false },
}

export default nextConfig
