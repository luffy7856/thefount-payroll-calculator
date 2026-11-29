import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  basePath: '/payroll',
  async rewrites() {
    return [{
      source: '/_vercel/insights/:path*',
      destination: `https://${(process.env.VERCEL_ENV === 'production' ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_URL) || 'payroll.thefount.co.kr'}/_vercel/insights/:path*`,
    }];
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: 'https://www.thefount.co.kr/payroll',
        permanent: true,
        basePath: false,
      },
    ];
  },
};

export default nextConfig;
