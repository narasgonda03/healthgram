import { useInfiniteQuery } from '@tanstack/react-query';
import { UserFollowersService } from '@/lib/services/userFollowers.service';

export const useUserFollowers = () => {
  const followers = useInfiniteQuery({
    queryKey: ['user-followers'],
    queryFn: async ({ pageParam = 1 }) => {
      return await UserFollowersService.getFollowers(pageParam);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (!lastPage.next) return null;

      const params = new URLSearchParams(new URL(lastPage.next).search);
      return Number(params.get('page'));
    },
  });

  return {
    followers: {
      data: followers.data?.pages.flatMap((page) => page.data) || [],
      fetchNextPage: followers.fetchNextPage,
      hasNextPage: followers.hasNextPage,
      isFetchingNextPage: followers.isFetchingNextPage,
      isLoading: followers.isLoading,
      error: followers.error,
    },
  };
};
