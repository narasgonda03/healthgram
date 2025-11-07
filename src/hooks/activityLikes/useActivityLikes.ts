import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
} from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activityLikes.service';

export const useActivityLikes = (params?: any) => {
  const activityLikes = useInfiniteQuery({
    queryKey: ['activity-likes-list', params],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await ActivityService.getActivityLikes(pageParam);
      return response;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (!lastPage.next) return null;

      const params = new URLSearchParams(new URL(lastPage.next).search);
      return Number(params.get('page'));
    },
  });

  return {
    activityLikes: {
      data: activityLikes.data?.pages.flatMap((page) => page.data) || [],
      fetchNextPage: activityLikes.fetchNextPage,
      hasNextPage: activityLikes.hasNextPage,
      isFetchingNextPage: activityLikes.isFetchingNextPage,
      isLoading: activityLikes.isLoading,
      error: activityLikes.error,
    },
  };
};

export const useAddActivityLike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => ActivityService.addActivityLike(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activity-likes-list'] });
    },
  });
};

export const useDeleteActivityLike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string | number) => ActivityService.deleteActivityLike(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activity-likes-list'] });
    },
  });
};

export const useActivityLikesById = (activityId: string) => {
  return useQuery({
    queryKey: ['activity-likes-by-id', activityId],
    queryFn: () => ActivityService.getActivityLikesById(activityId),
    enabled: !!activityId,
  });
};
