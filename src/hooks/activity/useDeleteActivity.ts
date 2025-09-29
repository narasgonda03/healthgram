import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ActivityService } from '@/lib/services/activity.service';
import { useToast } from '@/hooks/use-toast';

export const useDeleteActivity = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (id: string | number) => ActivityService.deleteActivity(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activitylist'] });
      queryClient.invalidateQueries({ queryKey: ['activities'] });

      toast({
        title: 'Deleted',
        description: 'Activity has been deleted successfully.',
      });
    },

    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to delete activity.',
        variant: 'destructive',
      });
    },
  });
};
