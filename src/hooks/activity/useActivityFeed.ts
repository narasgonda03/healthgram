import { ActivityService } from '@/lib/services/activity.service';
import { useQuery } from '@tanstack/react-query';

export function useActivityFeed() {
  return useQuery({
    queryKey: ['activityFeed'],
    queryFn: async () => {
      try {
        const data = await ActivityService.getfetchActivityFeed();
        console.log('Fetched activity feed:', data);
        return data;
      } catch (error) {
        console.error('Error fetching activity feed:', error);
        throw error;
      }
    },
    staleTime: 1000 * 60, // 1 minute
    refetchOnWindowFocus: false,
  });
}
