import { useLocalStorage } from 'usehooks-ts';
import { User, userSchema } from '@/lib/validators/auth';

export const useAuth = () => {
  const [user, setUser, removeUser] = useLocalStorage<User | null>(
    'user',
    null,
    {
      initializeWithValue: true,
      deserializer: (value) => {
        try {
          if (value) {
            const parsedValue = JSON.parse(value);
            return userSchema.parse(parsedValue);
          }
          return null;
        } catch (error) {
          console.error('Error parsing user from localStorage:', error);
          return null;
        }
      },
    }
  );

  return { user, setUser, removeUser };
};
