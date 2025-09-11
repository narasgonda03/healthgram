import { AUTH } from '@/lib/constants/keys';
import { AuthService } from '@/lib/services/auth.service';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { useToast } from '../use-toast';

export const useActivate = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get('uid');
  const token = searchParams.get('token');
  const { toast } = useToast();

  const activate = useQuery({
    queryKey: [AUTH.ACTIVATE],
    queryFn: async () => {
      if (!id || !token) return;
      const data = await AuthService.activateAccount({
        id,
        token,
      });

      if (data !== 200) {
        toast({
          title: 'Account activation failed',
          description: 'Please try again',
          variant: 'destructive',
        });

        throw new Error('Account activation failed');
      } else {
        toast({
          title: 'Account activated successfully',
          description: 'You can now log in',
          variant: 'default',
        });
        return data;
      }
    },
    enabled: !!id && !!token,
  });

  return { activate };
};
