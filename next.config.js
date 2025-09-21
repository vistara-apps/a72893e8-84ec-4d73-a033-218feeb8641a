/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['api.telegram.org', 'api.stability.ai'],
  },
  env: {
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    STABILITY_API_KEY: process.env.STABILITY_API_KEY,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    BASE_RPC_URL: process.env.BASE_RPC_URL,
  },
}

module.exports = nextConfig

