/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'bkaigyrrzsqbfscyznzw.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  // Serve sw.js with correct headers so the browser registers it at root scope
  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          { key: 'Content-Type',  value: 'application/javascript; charset=utf-8' },
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
      {
        source: '/manifest.json',
        headers: [
          { key: 'Content-Type',  value: 'application/manifest+json' },
          { key: 'Cache-Control', value: 'public, max-age=3600' },
        ],
      },
    ]
  },
  transpilePackages: ['@tabeza/schedule'],
  // Backwards compatibility: the waiter routes were renamed from /waiter to
  // /start. Existing push-notification action URLs and old installed-PWA deep
  // links still point at /waiter, so rewrite them onto /start permanently.
  async redirects() {
    return [
      {
        source: '/waiter/:path*',
        destination: '/start/:path*',
        permanent: true,
      },
    ];
  },
}

export default nextConfig