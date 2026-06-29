/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Keeps the build portable to any host (Vercel, Netlify, static, self-hosted)
    unoptimized: true,
  },
};
export default nextConfig;
