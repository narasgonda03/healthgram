import Cookies from 'js-cookie';
import { useToast } from '../use-toast';
import { env } from '@/lib/config/env';
import { useAuth } from './auth.action';
import { useRouter } from 'next/navigation';

export const useLogout = () => {
  const { toast } = useToast();
  const { removeUser } = useAuth();
  const router = useRouter();

  const logout = async () => {
    try {
      const domain =
        env.NEXT_PUBLIC_NODE_ENV === 'production'
          ? 'healthgram.waitnjoy.com'
          : '';

      Cookies.remove('access_token', { path: '/', domain });
      Cookies.remove('refresh_token', { path: '/', domain });
      removeUser();

      // Show toast first
      toast({
        title: 'Success',
        description: 'You have logged out successfully',
      });

      // Use router.push instead of window.location.href
      // This allows the toast to remain visible during navigation
      router.push('/login');
    } catch (error) {
      console.error('Error during logout:', error);
      toast({
        title: 'Error',
        description: 'Failed to logout',
        variant: 'destructive',
      });
    }
  };

  return { logout };
};
