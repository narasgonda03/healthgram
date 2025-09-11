import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CommentService } from '@/lib/services/comment.service';

export const useComments = (params?: any) => {
  return useQuery({
    queryKey: ['comments-list', params],
    queryFn: () => CommentService.getComments(params),
    enabled: !!params?.activityId,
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
