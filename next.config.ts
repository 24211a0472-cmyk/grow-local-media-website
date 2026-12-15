import { existsSync } from 'node:fs'
import { join } from 'node:path'
import type { NextConfig } from 'next'

const officialLogoExists = existsSync(join(process.cwd(), 'public/logo/glm-logo.png'))

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_OFFICIAL_LOGO: officialLogoExists ? '1' : '0',
  },
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
}

export default nextConfig
