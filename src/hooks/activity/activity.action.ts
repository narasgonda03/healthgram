import { ActivityService } from '@/lib/services/activity.service';
import { useQuery } from '@tanstack/react-query';

export const useActivities = () => {
  const activities = useQuery({
    queryKey: ['d'],
    queryFn: async () => {
      const data = await ActivityService.getActivities();
      console.log('Activities fetched:', data);
      return data;
    },
  });

  return { activities };
};
