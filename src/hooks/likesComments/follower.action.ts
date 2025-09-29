import { FollowerService } from '@/lib/services/follower.service';
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

export const useFollowing = () => {
  const following = useInfiniteQuery({
    queryKey: ['following'],
    queryFn: async ({ pageParam = 1 }) => {
      return await FollowerService.getFollowing(pageParam);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (!lastPage.next) return null;

      const params = new URLSearchParams(new URL(lastPage.next).search);
      return Number(params.get('page'));
    },
  });

  return {
    following: {
      data: following.data?.pages.flatMap((page) => page.data) || [],
      fetchNextPage: following.fetchNextPage,
      hasNextPage: following.hasNextPage,
      isFetchingNextPage: following.isFetchingNextPage,
      isLoading: following.isLoading,
      error: following.error,
    },
  };
};

export const useAddFollower = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { friendId: number }) =>
      FollowerService.addFollower(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['followers'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
      queryClient.invalidateQueries({
        queryKey: ['user-recommendations'],
        exact: false,
      });
    },
  });
};

export const useDeleteFollower = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (friendId: number) => FollowerService.deleteFollower(friendId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['followers'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
      queryClient.invalidateQueries({
        queryKey: ['user-recommendations'],
        exact: false,
      });
    },
  });
};

export const useUserFollowers = () => {
  const followers = useInfiniteQuery({
    queryKey: ['user-followers'],
    queryFn: async ({ pageParam = 1 }) => {
      return await FollowerService.getFollowers(pageParam);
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
