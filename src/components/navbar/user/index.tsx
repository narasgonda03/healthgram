'use client';

import { useAuth } from '@/hooks/auth/auth.action';
import { env } from '@/lib/config/env';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const User: React.FC = () => {
  const { data: user, isLoading } = useAuth().user;
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const mainAppUrl = env.NEXT_PUBLIC_MAIN_APP_URL;
  const accountUrl = `${mainAppUrl}/account`;

  if (!isLoading && !user) {
    // optional skeleton
    return (
      <div className="flex flex-col items-center">
        <div className="size-[50px] animate-pulse rounded-full bg-muted" />
        <p className="mt-2 h-4 w-24 animate-pulse rounded bg-muted" />
      </div>
    );
  }

  return (
    <Link href={accountUrl}>
      <div className="flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <div
            className={cn(
              'relative size-[50px] rounded-full border-4',
              user?.isDoctorVerified ? 'border-[#29b3ff]' : 'border-transparent'
            )}
          >
            <Avatar className="size-full">
              <AvatarImage
                src={
                  user?.displayImageLink ||
                  'https://ik.imagekit.io/g8p2yoxuc/user.svg?updatedAt=1743447473379'
                }
                alt={user?.firstName}
              />
              <AvatarFallback>
                {user?.firstName?.split('')[0]}
                {user?.lastName?.split('')[0]}
              </AvatarFallback>
            </Avatar>
            {user?.isDoctorVerified && (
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
          {user?.firstName + ' ' + user?.lastName}
        </p>
      </div>
    </Link>
  );
};

export default User;
