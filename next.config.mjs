/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    "169.254.83.107",
    "desktop-b4voljb.tailf87741.ts.net",
  ],
};

export default nextConfig;