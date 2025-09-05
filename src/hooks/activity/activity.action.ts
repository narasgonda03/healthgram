import { ActivityService } from '@/lib/services/activity.service';
import { useQuery } from '@tanstack/react-query';

// export const useActivities = () => {
//   const activities = useQuery({
//     queryKey: ['d'],
//     queryFn: async () => {
//       const data = await ActivityService.getActivities();
//       console.log('Activities fetched:', data);
//       return data;
//     },
//   });

//   return { activities };
// };

export function useActivities() {
  return useQuery({
    queryKey: ['activitylist'],
    queryFn: async () => {
      try {
        const data = await ActivityService.getActivities();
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
