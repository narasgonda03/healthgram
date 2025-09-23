import { ViewProfileService } from '@/lib/services/viewProfile.service';
import { useQuery } from '@tanstack/react-query';

export const useViewProfile = (userId: number) => {
  const query = useQuery({
    queryKey: ['view-profile', userId],
    queryFn: async () => {
      if (!userId) throw new Error('Invalid userId');
      return await ViewProfileService.getUserProfile(userId);
    },
    enabled: !!userId,
  });

  return { profile: query };
};

export const useUserActivities = (userId: number) => {
  const query = useQuery({
    queryKey: ['user-activities', userId],
    queryFn: () => ViewProfileService.getUserActivities(userId),
    enabled: !!userId,
  });

  return { activities: query };
};
