import Cookies from 'js-cookie';
import { useToast } from '../use-toast';
import { env } from '@/lib/config/env';
import { useAuth } from './auth.action';

export const useLogout = () => {
  const { toast } = useToast();
  const { removeUser } = useAuth();

  const logout = async () => {
    try {
      const domain =
        env.NEXT_PUBLIC_NODE_ENV === 'production' ? 'waitnjoy.com' : '';

      Cookies.remove('access_token', { path: '/', domain });
      Cookies.remove('refresh_token', { path: '/', domain });
      removeUser();

      window.location.href = '/login';

      toast({
        title: 'Success',
        description: 'You have logged out successfully',
      });
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  return { logout };
};
