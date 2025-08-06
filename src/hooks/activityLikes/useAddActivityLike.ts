import { useMutation } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';

export const useAddActivityLike = () => {
  return useMutation({
    mutationFn: (data: any) => ActivityService.addActivityLike(data),
  });
};
