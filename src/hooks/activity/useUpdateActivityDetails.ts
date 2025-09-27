import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';
import { useToast } from '@/hooks/use-toast';

export const useUpdateActivity = (options?: {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}) => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string | number; data: any }) =>
      ActivityService.updateActivityDetails(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] });
      queryClient.invalidateQueries({ queryKey: ['activity-feed'] });
      queryClient.invalidateQueries({ queryKey: ['activitylist'] });
      queryClient.invalidateQueries({ queryKey: ['activity-details'] });

      toast({
        title: 'Success',
        description: 'Activity updated successfully!',
      });

      options?.onSuccess?.();
    },

    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update activity',
        variant: 'destructive',
      });

      options?.onError?.(error);
    },
  });
};
