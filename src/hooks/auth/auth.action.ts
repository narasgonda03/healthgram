import { useEffect, useCallback } from 'react';
import { useLocalStorage } from 'usehooks-ts';
import { User, userSchema } from '@/lib/validators/auth';
import { AuthService } from '@/lib/services/auth.service';

export const useAuth = () => {
  const [user, setUser, removeUser] = useLocalStorage<User | null>(
    'user',
    null,
    {
      initializeWithValue: true,
      deserializer: (value) => {
        if (!value) return null;
        try {
          const parsed = JSON.parse(value);
          return userSchema.parse(parsed) as User;
        } catch {
          // If corrupted, clear by returning null
          return null;
        }
      },
      // serializer left default (JSON.stringify)
    }
  );

  // Bootstrap from API when no user is in LS
  useEffect(() => {
    let cancelled = false;

    const loadProfile = async () => {
      if (user) return;
      try {
        const data = await AuthService.getUserProfile();
        const validated = userSchema.parse(data) as User;
        if (!cancelled) setUser(validated);
      } catch {
        // optional: removeUser() to clear corrupt LS
        // keep silently null on 401/403
      }
    };

    loadProfile();
    return () => {
      cancelled = true;
    };
  }, [user, setUser]);

  const refreshUser = useCallback(async () => {
    const data = await AuthService.getUserProfile();
    const validated = userSchema.parse(data) as User;
    setUser(validated);
    return validated;
  }, [setUser]);

  return { user, setUser, removeUser, refreshUser };
};
