import {
  UserRecommendationService,
  UserRecommendationsResponse,
} from '@/lib/services/userRecommendation.service';
import { useQuery } from '@tanstack/react-query';

export const useUserRecommendations = (params?: any) => {
  const recommendations = useQuery<UserRecommendationsResponse>({
    queryKey: ['user-recommendations', params],
    queryFn: async () =>
      await UserRecommendationService.getUserRecommendations(params),
  });

  return { recommendations };
};
