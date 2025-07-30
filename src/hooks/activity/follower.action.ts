import { FollowerService } from '@/lib/services/follower.service';
import { useQuery } from '@tanstack/react-query';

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
