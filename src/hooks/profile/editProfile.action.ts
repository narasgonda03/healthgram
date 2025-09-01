import { EditProfileService } from '@/lib/services/editProfile.service';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export const useEditProfile = (params?: any) => {
  const profile = useQuery({
    queryKey: ['edit-profile', params],
    queryFn: async () => {
      const data = await EditProfileService.getProfile(params);
      return data;
    },
  });
  return { profile };
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: any) => {
      const data = await EditProfileService.updateProfile(payload);
      return data;
    },
    onSuccess: () => {
      // Refetch profile after successful update
      queryClient.invalidateQueries({ queryKey: ['edit-profile'] });
    },
  });
};
