import { z } from 'zod';

export const defaultEmptyString = z.string().trim().default('');
export type _Function<P = unknown, R = unknown> = (props: P) => R;
export type _AsyncFunction<P = unknown, R = unknown> = _Function<P, Promise<R>>;

const uploadPrescriptionSchema = z.object({
  file: z.instanceof(File),
  type: z.string(),
  order_id: z.string().optional(),
});

const uploadProfilePictureSchema = z.object({
  file: z.instanceof(File),
  type: z.string(),
});

const _uploadFileSchema = z.union([
  uploadPrescriptionSchema,
  uploadProfilePictureSchema,
]);

export type UploadFile = z.infer<typeof _uploadFileSchema>;
