import { useQuery } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';

export const useCountries = () => {
  return useQuery({
    queryKey: ['countries-list'],
    queryFn: ActivityService.getCountries,
  });
};
