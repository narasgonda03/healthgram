import { useQuery } from '@tanstack/react-query';
import { CommentService } from '@/lib/services/comment.service';

export const useComments = (params?: any) => {
  return useQuery({
    queryKey: ['comments-list', params],
    queryFn: () => CommentService.getComments(params),
  });
};
