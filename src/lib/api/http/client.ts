import { AxiosInstance } from 'axios';
import { generateCustomHttpClient } from './factory';
import {
  onFullFilledAuthRequestInterceptor,
  onRejectedAuthResponseInterceptor,
} from './interceptors/auth';
import { reqFullfilled, resRejected } from './utils';

/**
 * An object containing pre-configured HTTP clients for different services.
 * Each client is set up with its own base URL and any necessary interceptors.
 *
 * To add a new service client, simply add a new entry to this object.
 * Example:
 * ```typescript
 * 'newService': generateCustomHttpClient(
 *   {
 *     baseURL: getServiceBaseUrl({
 *       basePrefix: process.env.NEXT_PUBLIC_NEW_SERVICE_BASE_PREFIX!,
 *     }),
 *   },
 *   {
 *     interceptors: {
 *       request: [reqFullfilled(yourRequestInterceptor)],
 *       response: [resRejected(yourResponseInterceptor)],
 *     },
 *   }
 * ),
 * ```
 */
const httpClient: Record<string, AxiosInstance> = {
  izmoAuth: generateCustomHttpClient(
    {
      baseURL: process.env.NEXT_PUBLIC_IZMO_AUTH_API_BASE_URL,
    },
    {
      interceptors: {
        request: [reqFullfilled(onFullFilledAuthRequestInterceptor)],
        response: [resRejected(onRejectedAuthResponseInterceptor)],
      },
    }
  ),
} as const;

export default httpClient;
