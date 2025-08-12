/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["localhost"],
    unoptimized: true, // For development purposes
  },
  // Enable static exports if needed
  // output: 'export',
};

module.exports = nextConfig;
