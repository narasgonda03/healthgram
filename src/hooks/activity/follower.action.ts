import { FollowerService } from '@/lib/services/follower.service';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export const useFollowers = () => {
  const followers = useQuery({
    queryKey: ['followers'],
    queryFn: async () => {
      const data = await FollowerService.getFollowers();
      return data;
    },
  });
  return { followers };
};

export const useAddFollower = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: FollowerService.addFollower,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['followers'] });
    },
  });
};

export const useDeleteFollower = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (followerId: number) =>
      FollowerService.deleteFollower(followerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['followers'] });
    },
  });
};
