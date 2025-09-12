import { AuthService } from '@/lib/services/auth.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from './auth.action';
import Cookies from 'js-cookie';
// import { AUTH } from '@/lib/constants/keys';
import { LoginInput } from '@/lib/validators/auth';
import { useToast } from '../use-toast';
import { AxiosError } from 'axios';
// import { env } from '@/lib/config/env';
import { AccountService } from '@/lib/services/account.service';
import { useRouter } from 'next/navigation';

export const useLogin = () => {
  const queryClient = useQueryClient();
  const { setUser } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const { mutate: loginUser, isPending } = useMutation({
    mutationFn: async (data: LoginInput) => AuthService.login(data),
    onSuccess: async (data) => {
      Cookies.set('access_token', data.token.access, {
        expires: 365,
        sameSite: 'none',
        secure: true,
        path: '/',
      });

      Cookies.set('refresh_token', data.token.refresh, {
        expires: 365,
        sameSite: 'none',
        secure: true,
        path: '/',
      });

      // Fetch user data after login
      const userData = await AccountService.getUserData();
      setUser(userData);

      await queryClient.invalidateQueries();

      toast({
        title: 'Success',
        description: 'You have logged in successfully',
      });

      // Navigate without reload
      router.push('/');
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      toast({
        title: 'Error',
        description: error?.response?.data?.error?.message || 'Login failed',
        variant: 'destructive',
      });
    },
  });

  return { loginUser, isPending };
};
