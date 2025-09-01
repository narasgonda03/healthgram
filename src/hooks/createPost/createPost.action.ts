import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ActivityService,
  CreateActivityPayload,
} from '@/lib/services/createPost.service';

export const useCreateActivity = (options?: { onSuccess?: () => void }) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateActivityPayload) =>
      ActivityService.createActivity(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] });
      queryClient.invalidateQueries({ queryKey: ['user-activities'] });
      options?.onSuccess?.();
    },
  });
};
