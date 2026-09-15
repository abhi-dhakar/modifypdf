/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable "X-Powered-By: Next.js" header for security
  poweredByHeader: false,

  // Compress responses – better TTFB / LCP
  compress: true,

  // Ensure trailing slash is off and canonical stays consistent (no duplicate / vs no-/)
  trailingSlash: false,

  // Externalize native addons from the server bundle
  serverExternalPackages: ["muhammara", "canvas"],

  // Image optimization – modern formats + responsive sizes
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },

  // Turbopack alias (next dev with --turbo)
  turbopack: {
    resolveAlias: {
      canvas: { browser: "./empty-module.js" },
    },
  },

  // Webpack alias (next build uses webpack)
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        canvas: false,
      };
    }
    return config;
  },

  // Canonical host + HTTPS enforcement
  async redirects() {
    return [
      // Force www canonical: non-www -> www (helps avoid duplicate indexing)
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "modifypdf.in",
          },
        ],
        destination: "https://www.modifypdf.in/:path*",
        permanent: true,
      },
    ];
  },

  // Security + SEO headers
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
            value: "SAMEORIGIN",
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
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      // Cache static assets aggressively – good for PageSpeed
      {
        source: "/seo/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
