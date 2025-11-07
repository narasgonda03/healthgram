import { LikesCommentsService } from '@/lib/services/likesComments.service';
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

export const useLikesComments = () => {
  const likesComments = useInfiniteQuery({
    queryKey: ['likesComments'],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await LikesCommentsService.getLikesComments(pageParam);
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
    likesComments: {
      data: likesComments.data?.pages.flatMap((page) => page.data) || [],
      fetchNextPage: likesComments.fetchNextPage,
      hasNextPage: likesComments.hasNextPage,
      isFetchingNextPage: likesComments.isFetchingNextPage,
      isLoading: likesComments.isLoading,
      error: likesComments.error,
    },
  };
};

export const useAddLikeComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: LikesCommentsService.addLikeComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['likesComments'] });
    },
  });
};

export const useDeleteLikeComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (likeCommentId: number) =>
      LikesCommentsService.deleteLikeComment(likeCommentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['likesComments'] });
    },
  });
};
