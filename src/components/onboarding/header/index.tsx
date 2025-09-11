'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  return (
    <div className="flex items-center justify-center gap-4 text-heading-2-medium desktop:text-xl">
      <Link
        href="/login"
        className={cn(
          pathname === '/login' ? 'text-primary-600' : 'text-[#A9A9D4]'
        )}
      >
        Login
      </Link>
      <span className="text-[#A9A9D4]">/</span>
      <Link
        href="/signup"
        className={cn(
          pathname === '/signup' ? 'text-primary-600' : 'text-[#A9A9D4]'
        )}
      >
        Signup
      </Link>
    </div>
  );
}
