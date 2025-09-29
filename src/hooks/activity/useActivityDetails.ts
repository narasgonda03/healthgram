import { useQuery } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';

export const useActivityDetails = (id?: string | number) => {
  return useQuery({
    queryKey: ['activity-details', id],
    queryFn: async () => {
      if (!id) throw new Error('No activity ID provided');
      const res = await ActivityService.getActivityDetails(id);
      console.log('✅ Fetched Activity Details:', res);
      return res.data;
    },
    enabled: !!id, // only run if ID exists
  });
};
