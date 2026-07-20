/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable "X-Powered-By: Next.js" header for security
  poweredByHeader: false,

  // Compress responses
  compress: true,

  // Externalize native addons from the server bundle
  serverExternalPackages: ["muhammara", "canvas"],

  // Image optimization config
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Turbopack alias (next dev with --turbo)
  turbopack: {
    resolveAlias: {
      canvas: { browser: "./empty-module.js" },
    },
  },

  // Webpack alias (next build uses webpack)
  webpack: (config, { isServer }) => {
    // Prevent canvas from being bundled on the client side
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        canvas: false,
      };
    }

    return config;
  },

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
