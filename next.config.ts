import { NextConfig } from 'next';
import bundleAnalyzer from '@next/bundle-analyzer';
import { withSentryConfig } from '@sentry/nextjs';

const config = {
  inProductionAppEnvironment: process.env.APP_ENV === 'production',
  sentryEnabled: !!process.env.NEXT_PUBLIC_SENTRY_DSN,
  inBuildEnvironment: process.env.NODE_ENV === 'production',
  usingAnalyze: process.env.ANALYZE === 'true',
};

const distDir = config.inBuildEnvironment
  ? `./dist/${process.env.APP_ENV}`
  : '.next';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: config.usingAnalyze,
});

const nextConfig: NextConfig = {
  distDir,
  output: 'standalone',
  experimental: {
    authInterrupts: true,
    optimizePackageImports: ['@mantine/core', '@mantine/hooks'],
  },
  devIndicators: false,
};

export default config.sentryEnabled
  ? withSentryConfig(nextConfig, {
      sentryUrl: process.env.SENTRY_URL,
      org: process.env.SENTRY_ORG,
      project: process.env.NEXT_PUBLIC_SENTRY_PROJECT,
      authToken: process.env.SENTRY_AUTH_TOKEN,
      widenClientFileUpload: true,
      useRunAfterProductionCompileHook: config.inProductionAppEnvironment,
      sourcemaps: {
        disable: !config.inProductionAppEnvironment,
        deleteSourcemapsAfterUpload: false,
      },
      // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
      // This can increase your server load as well as your hosting bill.
      // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
      // side errors will fail.
      tunnelRoute: '/monitoring',
      webpack: {
        treeshake: {
          removeDebugLogging: true,
        },
      },
    })
  : withBundleAnalyzer(nextConfig);
