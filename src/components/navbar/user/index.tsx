'use client';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/auth/auth.action';
import { env } from '@/lib/config/env';
import Link from 'next/link';
import Cookies from 'js-cookie';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

const User: React.FC = () => {
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // While not mounted, render nothing (or skeleton) to avoid mismatch
  if (!mounted) {
    return null;
  }

  if (!user) {
    const domain =
      env.NEXT_PUBLIC_NODE_ENV === 'production' ? 'waitnjoy.com' : '';

    Cookies.remove('access_token', { path: '/', domain });
    Cookies.remove('refresh_token', { path: '/', domain });

    return (
      <Link href="/">
        <Button>Login</Button>
      </Link>
    );
  }

  const mainAppUrl = env.NEXT_PUBLIC_MAIN_APP_URL;
  const accountUrl = `${mainAppUrl}/account`;

  return (
    <Link href={accountUrl}>
      <div className="flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <div
            className={cn(
              'relative size-[50px] rounded-full border-4',
              user.isDoctorVerified ? 'border-[#29b3ff]' : 'border-transparent'
            )}
          >
            <img
              className="size-full rounded-full object-cover"
              src={
                user.displayImageLink ||
                'https://ik.imagekit.io/g8p2yoxuc/user.svg?updatedAt=1743447473379'
              }
              onError={(e) => (e.currentTarget.src = '/user.svg')}
              alt=""
            />
            {user.isDoctorVerified && (
              <div className="absolute bottom-1 right-1 z-10 translate-x-1/2 translate-y-1/2">
                <img
                  src="https://ik.imagekit.io/g8p2yoxuc/verify.png?updatedAt=1750783407040"
                  alt="Verified"
                  className="size-4 rounded-full border border-white bg-white shadow"
                />
              </div>
            )}
          </div>
        </div>
        <p className="text-center text-heading-2-medium text-primary-600">
          {user.firstName + ' ' + user.lastName}
        </p>
      </div>
    </Link>
  );
};

export default User;
