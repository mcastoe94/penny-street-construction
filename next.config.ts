import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/projects/kitchen-remodel-tampa",
        destination: "/projects/kitchen-remodel",
        permanent: true,
      },
      {
        source: "/projects/whole-home-renovation-tampa",
        destination: "/projects/whole-home-renovation",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
