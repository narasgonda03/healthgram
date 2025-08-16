import { useMutation } from '@tanstack/react-query';
import { CommentService } from '@/lib/services/comment.service';

export const useAddComment = () => {
  return useMutation({
    mutationFn: (data: any) => CommentService.addComment(data),
  });
};
