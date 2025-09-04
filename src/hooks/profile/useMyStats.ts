import { useQuery } from '@tanstack/react-query';
import { ProfileService } from '@/lib/services/profile.service';

export const useMyStats = () => {
  return useQuery({
    queryKey: ['my-stats'],
    queryFn: async () => {
      try {
        const response = await ProfileService.getMyStats();
        console.log('useMyStats API response:', response);
        return response;
      } catch (error) {
        console.error('useMyStats API error:', error);
        throw error;
      }
    },
  });
};
