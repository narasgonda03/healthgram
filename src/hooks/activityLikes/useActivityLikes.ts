import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activityLikes.service';

export const useActivityLikes = (params?: any) => {
  return useQuery({
    queryKey: ['activity-likes-list', params],
    queryFn: () => ActivityService.getActivityLikes(params),
  });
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
