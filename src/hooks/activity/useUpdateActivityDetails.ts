import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';

export const useUpdateActivity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string | number; data: any }) =>
      ActivityService.updateActivityDetails(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] });
      queryClient.invalidateQueries({ queryKey: ['activity-feed'] });
    },
  });
};
