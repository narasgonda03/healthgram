'use client';

import { Button } from '@/components/ui/button';
import { useActivate } from '@/hooks/auth/activate.action';
import { Check, Info, Loader2 } from 'lucide-react';
import Link from 'next/link';

const Activate: React.FC = () => {
  const { data, isLoading, error } = useActivate().activate;

  return (
    <div className="flex h-full flex-col items-center gap-4 pt-10 desktop:w-[328px] desktop:justify-center desktop:pt-0">
      {isLoading ? (
        <>
          <Loader2 className="size-10 animate-spin text-primary-600 desktop:size-20" />
          <p className="text-center text-heading-2 text-primary-700 desktop:text-desktop-heading-2">
            Thank you for signing up with HealthFirstPriority! Please wait while
            your account is being activated.
          </p>
        </>
      ) : error ? (
        <>
          <Info className="size-10 text-red-500 desktop:size-20" />
          <p className="text-center text-heading-2 text-primary-700 desktop:text-desktop-heading-2">
            Failed to activate your account!
          </p>
        </>
      ) : data === 200 ? (
        <>
          <Check className="size-10 text-green-500 desktop:size-20" />
          <p className="text-center text-heading-2 text-primary-700 desktop:text-desktop-heading-2">
            Congratulations! Your account has been successfully activated. To
            get started, please log in and complete your account details in the
            Dashboard section.
          </p>
          <Link href={'/login'}>
            <Button>Login</Button>
          </Link>
        </>
      ) : null}
    </div>
  );
};

export default Activate;
