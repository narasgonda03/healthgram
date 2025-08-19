import { useQuery } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';

export const useActivityLikes = (params?: any) => {
  return useQuery({
    queryKey: ['activity-likes-list', params],
    queryFn: () => ActivityService.getActivityLikes(params),
  });
};
