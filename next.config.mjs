/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    "100.86.81.1",
    "desktop-b4voljb.tailf87741.ts.net",
  ],
};

export default nextConfig;