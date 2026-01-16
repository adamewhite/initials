  /** @type {import('next').NextConfig} */
  const nextConfig = {
    async rewrites() {
      return [
        {
          source: '/stronglifts',
          destination: 'https://strongerlifts.vercel.app/stronglifts',
        },
        {
          source: '/stronglifts/:path*',
          destination: 'https://strongerlifts.vercel.app/stronglifts/:path*',
        },
      ];
    },
  };

  export default nextConfig;
