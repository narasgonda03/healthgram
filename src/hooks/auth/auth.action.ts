import { useEffect } from 'react';
import { useLocalStorage } from 'usehooks-ts';
import Cookies from 'js-cookie';
import axios from 'axios';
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

  // Fetch user profile if not found in localStorage
  useEffect(() => {
    if (!user) {
      axios
        .get(`${process.env.NEXT_PUBLIC_API_URL}/user/profile/`, {
          withCredentials: true, // important for cookies
        })
        .then((res) => {
          const parsed = userSchema.parse(res.data);
          setUser(parsed);
        })
        .catch(() => {
          // remove tokens if profile fails
          const domain =
            process.env.NEXT_PUBLIC_NODE_ENV === 'production'
              ? 'waitnjoy.com'
              : '';

          Cookies.remove('access_token', { path: '/', domain });
          Cookies.remove('refresh_token', { path: '/', domain });
          removeUser();
        });
    }
  }, [user, setUser, removeUser]);

  return { user, setUser, removeUser };
};
