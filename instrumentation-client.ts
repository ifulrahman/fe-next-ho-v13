import * as Sentry from '@sentry/nextjs';

const sentryIsEnabled = process.env.NEXT_PUBLIC_SENTRY_ENABLED === 'true';

if (sentryIsEnabled) {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    sendDefaultPii: true,
    serverName: process.env.NEXT_PUBLIC_SENTRY_SERVER_NAME,
    environment: 'production',
    release: process.env.NEXT_PUBLIC_APP_VERSION,
    tracesSampleRate: 1.0,
    enableLogs: true,
    integrations: [
      Sentry.replayIntegration({
        mask: ['.sentry-mask'],
        block: ['.sentry-block'],
        maskAllText: false,
        maskAllInputs: false,
        blockAllMedia: false,
      }),
    ],
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
  });
}

export const onRouterTransitionStart = sentryIsEnabled
  ? Sentry.captureRouterTransitionStart
  : undefined;
