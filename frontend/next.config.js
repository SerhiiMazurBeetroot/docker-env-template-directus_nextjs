const directusPublicUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL || "http://localhost:8055";

let directusHostname = "localhost";
try {
  directusHostname = new URL(directusPublicUrl).hostname;
} catch {
  directusHostname = "localhost";
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: directusHostname,
      },
      {
        protocol: "http",
        hostname: directusHostname,
      },
    ],
    deviceSizes: [400, 600, 800, 1200],
  },
  webpack(config) {
    const fileLoaderRule = config.module.rules.find((rule) => rule.test?.test?.(".svg"));

    config.module.rules.push(
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/,
      },
      {
        test: /\.svg$/i,
        resourceQuery: { not: /url/ },
        use: [
          {
            loader: "@svgr/webpack",
            options: { svgoConfig: { plugins: [] } },
          },
        ],
      }
    );

    config.resolve.fallback = { fs: false };
    return config;
  },
};

export default nextConfig;
