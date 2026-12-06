import path from "node:path";
import type { NextConfig } from "next";
import { routes } from "./lib/routes";

const modernPolyfill = path.join(__dirname, "lib/modern-polyfill.js");
const nextPolyfillModule = path.join(__dirname, "node_modules/next/dist/build/polyfills/polyfill-module.js");

const legacyRoutes = {
  home: "/transmuter_home_animated.html",
  homeAlt: "/transmuter_home.html",
  launchpad: "/transmuter_launchpad.html",
  docs: "/transmuter_docs.html",
  access: "/transmuter_access.html",
  contact: "/transmuter_contact.html",
} as const;

const nextConfig: NextConfig = {
  trailingSlash: true,
  experimental: {
    inlineCss: true,
  },
  transpilePackages: [
    "@coral-xyz/anchor",
    "@solana/spl-token",
    "@solana/wallet-adapter-base",
    "@solana/wallet-adapter-react",
    "@solana/wallet-adapter-react-ui",
  ],
  turbopack: {
    resolveAlias: {
      "../build/polyfills/polyfill-module": "./lib/modern-polyfill.js",
      "next/dist/build/polyfills/polyfill-module": "./lib/modern-polyfill.js",
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      [nextPolyfillModule]: modernPolyfill,
    };
    return config;
  },
  async headers() {
    return [
      {
        source: "/.well-known/ard.json",
        headers: [
          { key: "Content-Type", value: "application/ard+json; charset=utf-8" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/og-image.png", destination: "/opengraph-image" },
      { source: "/apple-touch-icon.png", destination: "/apple-icon" },
      { source: "/favicon.ico", destination: "/icon" },
      { source: "/logo.png", destination: "/apple-icon" },
    ];
  },
  async redirects() {
    return [
      { source: legacyRoutes.home, destination: routes.home, permanent: true },
      { source: legacyRoutes.homeAlt, destination: routes.home, permanent: true },
      { source: legacyRoutes.launchpad, destination: routes.launchpad, permanent: true },
      { source: legacyRoutes.docs, destination: routes.docs, permanent: true },
      { source: legacyRoutes.access, destination: routes.access, permanent: true },
      { source: legacyRoutes.contact, destination: routes.contact, permanent: true },
      // SEO pack: old marketing paths (native /launchpad and /contact stay on this app)
      { source: "/eol-tokens", destination: routes.glossary, permanent: true },
      { source: "/d-tokens", destination: routes.glossary, permanent: true },
      { source: "/dg", destination: routes.home, permanent: true },
      { source: "/dao", destination: routes.faq, permanent: true },
      { source: "/invest", destination: routes.home, permanent: true },
      { source: "/analytics", destination: routes.home, permanent: true },
    ];
  },
};

export default nextConfig;
