import { useQuery } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';

export const useActivityDetails = (id: string | number) => {
  return useQuery({
    queryKey: ['activity-details', id],
    queryFn: () => ActivityService.getActivityDetails(id),
    enabled: !!id,
  });
};
