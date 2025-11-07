import { ActivityService } from '@/lib/services/activity.service';
import { useInfiniteQuery } from '@tanstack/react-query';

export function useActivityFeed() {
  const query = useInfiniteQuery({
    queryKey: ['activityFeed'],
    queryFn: async ({ pageParam = 1 }) => {
      try {
        const data = await ActivityService.getfetchActivityFeed(pageParam);
        return data;
      } catch (error) {
        console.error('Error fetching activity feed:', error);
        throw error;
      }
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      // Assumes API returns a `next` URL for next page
      if (!lastPage.next) return null;
      const params = new URLSearchParams(new URL(lastPage.next).search);
      return Number(params.get('page'));
    },
    staleTime: 1000 * 60, // 1 minute
    refetchOnWindowFocus: false,
  });

  // Flatten all pages into a single array
  const activityFeed = query.data?.pages.flatMap((page) => page.data) || [];

  return {
    activityFeed,
    fetchNextPage: query.fetchNextPage,
    hasNextPage: query.hasNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
}
