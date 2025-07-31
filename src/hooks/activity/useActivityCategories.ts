import { useQuery } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';

export const useActivityCategories = () => {
  return useQuery({
    queryKey: ['activity-categories-list'],
    queryFn: ActivityService.getActivityCategories,
  });
};
