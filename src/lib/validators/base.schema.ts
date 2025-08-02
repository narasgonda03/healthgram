import { z } from 'zod';

export const defaultEmptyString = z.string().trim().default('');
export type _Function<P = unknown, R = unknown> = (props: P) => R;
export type _AsyncFunction<P = unknown, R = unknown> = _Function<P, Promise<R>>;
