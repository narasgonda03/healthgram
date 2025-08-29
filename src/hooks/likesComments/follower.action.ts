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
