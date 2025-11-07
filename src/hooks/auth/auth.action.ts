import { AuthService } from '@/lib/services/auth.service';
import { useQuery } from '@tanstack/react-query';

export const useAuth = () => {
  const user = useQuery({
    queryKey: ['User-Profile'],
    queryFn: async () => await AuthService.getUserProfile(),
  });

  return { user };
};
