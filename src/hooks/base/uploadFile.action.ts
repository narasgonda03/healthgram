import { BaseService } from '@/lib/services/base.service';
import { UploadFile } from '@/lib/validators/base.schema';
import { useMutation } from '@tanstack/react-query';
import { useToast } from '../use-toast';

export const useUploadFile = () => {
  const { toast } = useToast();
  const { mutateAsync: uploadFile, isPending: uploading } = useMutation({
    mutationFn: async (data: UploadFile) => {
      const response = await BaseService.uploadFile(data);

      return response;
    },
    onSuccess: () => {
      toast({
        title: 'Success',
        description: 'File uploaded successfully',
        variant: 'default',
        duration: 2000,
      });
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to upload image',
        variant: 'destructive',
        duration: 2000,
      });
    },
  });
  return { uploadFile, uploading };
};

export const useUploadProfileImage = () => {
  const { toast } = useToast();
  const { mutateAsync: uploadProfileImage, isPending: uploadingProfileImage } =
    useMutation({
      mutationFn: async (formData: UploadFile) => {
        const response = BaseService.uploadProfileImage(formData);
        return response;
      },
      onSuccess: () => {
        toast({
          title: 'Success',
          description: 'Profile image uploaded successfully',
          variant: 'default',
          duration: 2000,
        });
      },
      onError: () => {
        toast({
          title: 'Error',
          description: 'Failed to upload profile image',
          variant: 'destructive',
          duration: 2000,
        });
      },
    });

  return {
    uploadProfileImage,
    uploadingProfileImage,
  };
};
