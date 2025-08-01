import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["images.unsplash.com"],
  },
  headers: async () => {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://gateway.sumup.com",
              "connect-src 'self' https://api.sumup.com",
              "img-src 'self' data: https://static.sumup.com",
              "style-src 'self' 'unsafe-inline'",
              "frame-src 'self' https://gateway.sumup.com"
            ].join('; ')
          }
        ]
      }
    ]
  }
};

export default nextConfig;
