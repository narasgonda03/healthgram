// hooks/useAuth.ts
import { useEffect, useState, useCallback } from 'react';
import { useLocalStorage } from 'usehooks-ts';
import Cookies from 'js-cookie';
import axios from 'axios';
import { User, userSchema } from '@/lib/validators/auth';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.main.com';

export const useAuth = () => {
  const [user, setUser, removeUser] = useLocalStorage<User | null>(
    'user',
    null
  );
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/profile/`, {
        withCredentials: true, // important for cookies
      });

      const parsedUser = userSchema.parse(res.data);
      setUser(parsedUser);

      // ✅ Save token in both localStorage + cookies (shared domain)
      const access = res.data?.access || Cookies.get('access_token');
      const refresh = res.data?.refresh || Cookies.get('refresh_token');

      if (access)
        Cookies.set('access_token', access, {
          domain: '.waitnjoy.com',
          path: '/',
        });
      if (refresh)
        Cookies.set('refresh_token', refresh, {
          domain: '.waitnjoy.com',
          path: '/',
        });
    } catch (err: any) {
      console.error('Fetch profile failed', err);

      // ❌ On 401 → clear everything
      if (err.response?.status === 401) {
        Cookies.remove('access_token', { domain: '.waitnjoy.com', path: '/' });
        Cookies.remove('refresh_token', { domain: '.waitnjoy.com', path: '/' });
        removeUser();
      }
    } finally {
      setLoading(false);
    }
  }, [setUser, removeUser]);

  useEffect(() => {
    // If no user in state, try fetching with token
    if (!user) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [user, fetchProfile]);

  const logout = useCallback(() => {
    Cookies.remove('access_token', { domain: '.waitnjoy.com', path: '/' });
    Cookies.remove('refresh_token', { domain: '.waitnjoy.com', path: '/' });
    removeUser();
  }, [removeUser]);

  return { user, setUser, removeUser, loading, fetchProfile, logout };
};
