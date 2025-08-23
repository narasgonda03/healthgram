import { LikesCommentsService } from '@/lib/services/likesComments.service';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export const useLikesComments = () => {
  const likesComments = useQuery({
    queryKey: ['likesComments'],
    queryFn: async () => {
      const data = await LikesCommentsService.getLikesComments();
      return data;
    },
  });
  return { likesComments };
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
