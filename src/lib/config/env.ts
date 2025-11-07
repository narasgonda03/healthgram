import { defaultEmptyString } from '../validators/base.schema';
import { createEnv } from '@t3-oss/env-nextjs';

export const env = createEnv({
  client: {
    NEXT_PUBLIC_API_URL: defaultEmptyString,
    NEXT_PUBLIC_NODE_ENV: defaultEmptyString,
    NEXT_PUBLIC_MAIN_APP_URL: defaultEmptyString,
    NEXT_PUBLIC_MAIN_API_URL: defaultEmptyString,
  },
  runtimeEnv: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_MAIN_APP_URL: process.env.NEXT_PUBLIC_MAIN_APP_URL,
    NEXT_PUBLIC_MAIN_API_URL: process.env.NEXT_PUBLIC_MAIN_API_URL,
  },
});
