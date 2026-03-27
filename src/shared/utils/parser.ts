import * as Sentry from '@sentry/react';
import { z } from 'zod';
import { ParsingDataError } from '@/src/shared/errors';

export function safeParseZodObject<T>(
  schema: z.ZodType<T>,
  input: T,
  metadata?: Record<string, any>
) {
  const result = schema.safeParse(input);
  if (!result.success) {
    Sentry.withScope((scope) => {
      scope.setExtra('zod_issues', result.error.issues);
      if (metadata) {
        scope.setExtras(metadata);
      }

      Sentry.captureException(result.error, {
        mechanism: {
          type: 'zod_safe_parsing_error',
          handled: true,
        },
      });
    });

    throw new ParsingDataError();
  }

  return result.data;
}
