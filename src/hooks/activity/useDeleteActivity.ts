import { useMutation } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';

export const useDeleteActivity = () => {
  return useMutation({
    mutationFn: (id: string | number) => ActivityService.deleteActivity(id),
  });
};
