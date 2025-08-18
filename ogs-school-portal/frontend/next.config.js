
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.guardian.ng' },
      { protocol: 'https', hostname: 'images.guardian.ng' },
      { protocol: 'https', hostname: 'scontent.cdninstagram.com' },
      { protocol: 'https', hostname: 'scontent.xx.fbcdn.net' },
      { protocol: 'https', hostname: 'lookaside.fbsbx.com' }
    ]
  }
};
module.exports = nextConfig;
