/** @type {import('next').NextConfig} */
const nextConfig = {
  // Leaflet accesses `window`; prevent it from being bundled on the server
  webpack(config) {
    return config;
  },
};

export default nextConfig;
