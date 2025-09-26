import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';

export const useDeleteActivity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string | number) => ActivityService.deleteActivity(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activitylist'] });
      queryClient.invalidateQueries({ queryKey: ['activities'] });
    },
  });
};
