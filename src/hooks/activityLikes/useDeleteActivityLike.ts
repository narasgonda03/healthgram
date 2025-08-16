import { useMutation } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';

export const useDeleteActivityLike = () => {
  return useMutation({
    mutationFn: (id: string | number) => ActivityService.deleteActivityLike(id),
  });
};
