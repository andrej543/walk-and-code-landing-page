/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/onboarding/password',
        destination: '/onboarding/auth',
        permanent: true,
      },
      {
        source: '/onboarding/welcome',
        destination: '/onboarding/auth',
        permanent: true,
      },
    ]
  },
}

export default nextConfig