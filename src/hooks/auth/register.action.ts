import { AUTH } from '@/lib/constants/keys';
import { AuthService } from '@/lib/services/auth.service';
import { RegisterInput } from '@/lib/validators/auth';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useToast } from '../use-toast';
import { AxiosError } from 'axios';

export const useRegister = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { toast } = useToast();

  const { mutateAsync: registerUser, isPending: registering } = useMutation({
    mutationFn: async (data: RegisterInput) => AuthService.register(data),
    onSuccess: () => {
      toast({
        title: 'Account created successfully',
        description: 'Verification mail has been sent to your email address',
      });

      router.push('/login');
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const errorMessage = error?.response?.data?.error?.message;

      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    },
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: [AUTH.REGISTER],
      }),
  });

  return { registerUser, registering };
};
