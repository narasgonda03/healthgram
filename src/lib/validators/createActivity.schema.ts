import { z } from 'zod';

export const createActivitySchema = z.object({
  distance: z.number().min(0, 'Distance must be positive'),
  hr: z.number().min(0).optional(),
  min: z.number().min(0).max(59).optional(),
  sec: z.number().min(0).max(59).optional(),
  steps: z.number().min(0, 'Steps must be non-negative'),
  sport: z.enum(['Run', 'Ride', 'Walk', 'Swimming']),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Start time is required'),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  imageLink: z.string().url('Invalid image URL').optional().or(z.literal('')),
  videoLink: z.string().url('Invalid video URL').optional().or(z.literal('')),
  pincode: z.string().min(1, 'Pincode required'),
  locality: z.string().min(1, 'Locality required'),
  state: z.string().min(1, 'State required'),
  caloriesBurned: z.number().min(0, 'Calories must be non-negative'),
});

export type CreateActivityFormValues = z.infer<typeof createActivitySchema>;

export const updateActivitySchema = createActivitySchema.partial().extend({
  id: z.string().min(1, 'id is required'),
});

export type UpdateActivityFormValues = z.infer<typeof updateActivitySchema>;
