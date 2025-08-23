import { UserProfileService } from '@/lib/services/userProfile.service';
import { useQuery } from '@tanstack/react-query';

export const useUserProfile = (params?: any) => {
  const profile = useQuery({
    queryKey: ['user-profile', params],
    queryFn: async () => {
      const data = await UserProfileService.getProfile(params);
      return data;
    },
  });
  return { profile };
};
