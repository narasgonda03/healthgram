import { useMutation } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';

export const useUpdateActivityDetails = () => {
  return useMutation({
    mutationFn: ({ id, data }: { id: string | number; data: any }) =>
      ActivityService.updateActivityDetails(id, data),
  });
};
