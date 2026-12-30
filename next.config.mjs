/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  experimental: { cpus: 1 },
  allowedDevOrigins: [
    "111.227.122.119",
  ],
  images: {
    unoptimized: true,
  },
}

export default nextConfig
