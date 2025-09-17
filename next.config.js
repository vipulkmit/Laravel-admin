/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["utfs.io","182.77.63.150", "rollingaround.s3.eu-north-1.amazonaws.com"],
  },
  env: {
    NEXT_API_URL: process.env.NEXT_API_URL,
  },
};

module.exports = nextConfig;
