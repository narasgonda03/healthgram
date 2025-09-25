import { ViewProfileService } from '@/lib/services/viewProfile.service';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

export const useViewProfile = (userId: number) => {
  const query = useQuery({
    queryKey: ['view-profile', userId],
    queryFn: async () => {
      if (!userId) throw new Error('Invalid userId');
      return await ViewProfileService.getUserProfile(userId);
    },
    enabled: !!userId,
  });

  return { profile: query };
};

export const useUserActivities = (userId: number) => {
  const query = useInfiniteQuery({
    queryKey: ['user-activities', userId],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await ViewProfileService.getUserActivities(
        userId,
        pageParam
      );
      return {
        activities: response.data || [],
        nextPage: response.next ? pageParam + 1 : null,
        totalCount: response.count,
      };
    },
    getNextPageParam: (lastPage) => lastPage.nextPage,
    enabled: !!userId,
    initialPageParam: 1,
  });

  // Flatten all activities from all pages
  const allActivities =
    query.data?.pages.flatMap((page) => page.activities) || [];

  return {
    activitiesQuery: query,
    allActivities,
  };
};
