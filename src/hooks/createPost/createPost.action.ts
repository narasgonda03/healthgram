import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ActivityService,
  CreateActivityPayload,
} from '@/lib/services/createPost.service';
import { useToast } from '@/hooks/use-toast';

export const useCreateActivity = (options?: { onSuccess?: () => void }) => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (payload: CreateActivityPayload) =>
      ActivityService.createActivity(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] });
      queryClient.invalidateQueries({ queryKey: ['user-activities'] });

      toast({
        title: 'Success',
        description: 'Activity created successfully!',
      });

      options?.onSuccess?.();
    },

    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to create activity.',
        variant: 'destructive',
      });
    },
  });
};
