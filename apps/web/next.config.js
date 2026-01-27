/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@ai-assistant/shared', '@ai-assistant/ui', '@ai-assistant/i18n'],
};

module.exports = nextConfig;
