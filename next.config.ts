// /** @type {import('next').NextConfig} */
// const nextConfig = {

//   /* ========= PREVIOUS CONFIG =========
//   allowedDevOrigins: [
//     "http://10.173.13.155:3000",
//     "http://localhost:3000"
//   ],
//   ===================================== */

//   /* ⭐ FINAL FIX FOR MOBILE TESTING (LAN + Hotspot)
//      Next.js blocks assets when opened from mobile IP.
//      We allow full local network ranges below.
//   */
//   allowedDevOrigins: [
//     "http://localhost",
//     "http://127.0.0.1",
//     "http://0.0.0.0",
//     "http://10.0.0.0/8",
//     "http://192.168.0.0/16"
//   ],

//   /* IMAGE CONFIG (unchanged) */
//   images: {
//     remotePatterns: [
//       { protocol: 'https', hostname: 'hfp-dev.s3.amazonaws.com' },
//       { protocol: 'https', hostname: 'as1.ftcdn.net' },
//       { protocol: 'https', hostname: 'stock.adobe.com' },
//       { protocol: 'https', hostname: 'example.com' },
//       { protocol: 'https', hostname: 'www.google.com' },
//       { protocol: 'https', hostname: 'health-priority-dev.s3.amazonaws.com' },
//     ],
//   },

// };

// module.exports = nextConfig;
/** @type {import('next').NextConfig} */
const nextConfig = {
  /* ⭐ FINAL allowed origins (EXACT HOSTS ONLY) */
  allowedDevOrigins: [
    'http://localhost',
    'http://127.0.0.1',
    'http://10.173.13.155',
  ],

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'hfp-dev.s3.amazonaws.com' },
      { protocol: 'https', hostname: 'as1.ftcdn.net' },
      { protocol: 'https', hostname: 'stock.adobe.com' },
      { protocol: 'https', hostname: 'example.com' },
      { protocol: 'https', hostname: 'www.google.com' },
      { protocol: 'https', hostname: 'health-priority-dev.s3.amazonaws.com' },
    ],
  },
};

module.exports = nextConfig;
