import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { CommentService } from '@/lib/services/comment.service';

export const useComments = (params?: any) => {
  return useInfiniteQuery({
    queryKey: ['comments-list', params],
    queryFn: ({ pageParam = 1 }) =>
      CommentService.getComments({ ...params, page: pageParam }),
    getNextPageParam: (lastPage) => {
      return lastPage.next ? lastPage.page + 1 : undefined;
    },
    enabled: !!params?.activityId,
    initialPageParam: 1,
  });
};

export const useAddComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => CommentService.addComment(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['comments-list', { activityId: variables.activityId }],
      });
    },
  });
};

export const useUpdateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => CommentService.updateComment(data.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments-list'] });
    },
  });
};

export const useDeleteComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => CommentService.deleteComment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments-list'] });
    },
  });
};
