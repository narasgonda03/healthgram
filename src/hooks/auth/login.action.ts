import { AuthService } from '@/lib/services/auth.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from './auth.action';
import Cookies from 'js-cookie';
import { AUTH } from '@/lib/constants/keys';
import { LoginInput } from '@/lib/validators/auth';
import { useToast } from '../use-toast';
import { AxiosError } from 'axios';
import { env } from '@/lib/config/env';
import { AccountService } from '@/lib/services/account.service';

export const useLogin = () => {
  const queryClient = useQueryClient();
  const { setUser } = useAuth();
  const { toast } = useToast();

  const { mutate: loginUser, isPending } = useMutation({
    mutationFn: async (data: LoginInput) => AuthService.login(data),
    onSuccess: async (data) => {
      const domain =
        env.NEXT_PUBLIC_NODE_ENV === 'production' ? 'waitnjoy.com' : '';

      Cookies.set('access_token', data.token.access, {
        expires: 365,
        domain: domain,
        sameSite: 'none',
        secure: true,
        path: '/',
      });

      Cookies.set('refresh_token', data.token.refresh, {
        expires: 365,
        domain: domain,
        sameSite: 'none',
        path: '/',
        secure: true,
      });

      const userData = await AccountService.getUserData();

      setUser(userData);

      await queryClient.invalidateQueries();

      const urlParams = new URLSearchParams(window.location.search);
      const redirectUrl = urlParams.get('redirect') || '/';

      window.location.href = redirectUrl;
      // window.location.reload();
      toast({
        title: 'Success',
        description: 'You have logged in successfully',
      });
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
        queryKey: [AUTH.LOGIN],
      }),
  });

  return { loginUser, isPending };
};
