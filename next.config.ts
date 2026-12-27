export default {
  experimental: { inlineCss: true },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  compress: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'portal.futes.edu.ng' },
      { protocol: 'https', hostname: 'futes.edu.ng' },
    ],
  },
};