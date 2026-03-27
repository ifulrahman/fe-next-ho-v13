import * as Sentry from '@sentry/nextjs';

const sentryIsEnabled = process.env.NEXT_PUBLIC_SENTRY_ENABLED === 'true';

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./src/lib/sentry/sentry.server.config');
  }

  if (process.env.NEXT_RUNTIME === 'edge') {
    await import('./src/lib/sentry/sentry.edge.config');
  }
}

// Capture errors from Server Components
export const onRequestError = sentryIsEnabled
  ? Sentry.captureRequestError
  : undefined;
