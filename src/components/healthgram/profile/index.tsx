'use client';
import { useState, useMemo } from 'react';
import ProfileSidebar from '../sidebar/profileSidebar';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useUserProfile } from '@/hooks/profile/userProfile.action';
import { Skeleton } from '@/components/ui/skeleton';
import { usePathname } from 'next/navigation'; // ⬅️ import this
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { gradientSchemes } from '@/lib/utils/gradientSchemes';

export default function Profile() {
  const { profile } = useUserProfile();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const data = profile?.data;
  const initials =
    `${data?.firstName?.[0] ?? ''}${data?.lastName?.[0] ?? ''}`.toUpperCase();

  const gradient = useMemo(() => {
    const index =
      ((data?.id ?? data?.firstName?.charCodeAt(0) ?? 0) +
        (data?.lastName?.charCodeAt(0) ?? 0)) %
      gradientSchemes.length;
    return gradientSchemes[index];
  }, [data]);

  if (profile.isLoading) {
    return (
      <div className="box-shadow mt-6 rounded-xl bg-white p-4 text-center">
        <div className="mb-4 flex justify-center">
          <Skeleton className="h-24 w-24 rounded-full" />
        </div>

        <Skeleton className="mx-auto mb-2 h-6 w-32" />
        <Skeleton className="mx-auto mb-4 h-4 w-24" />

        <div className="my-4 flex justify-around text-sm">
          <div className="flex flex-col items-center gap-1">
            <Skeleton className="h-4 w-10" />
            <Skeleton className="h-3 w-12" />
          </div>
          <div className="flex flex-col items-center gap-1">
            <Skeleton className="h-4 w-10" />
            <Skeleton className="h-3 w-12" />
          </div>
          <div className="flex flex-col items-center gap-1">
            <Skeleton className="h-4 w-10" />
            <Skeleton className="h-3 w-12" />
          </div>
        </div>

        <Skeleton className="mb-3 h-10 w-full rounded-2xl" />
        <Skeleton className="h-10 w-full rounded-2xl" />
      </div>
    );
  }

  if (profile.isError) {
    return (
      <div className="rounded-xl bg-violet-100 p-4 text-center shadow">
        <p className="text-red-500">Failed to load profile</p>
      </div>
    );
  }

  return (
    <div className="box-shadow relative mt-6 rounded-xl bg-white p-4 text-center">
      {/* Menu Button */}
      <button
        className="absolute left-4 top-4 rounded-full bg-indigo-900 p-3 text-white shadow-md transition hover:bg-indigo-800"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <br />
      <br />

      <Link href="/user-dashboard">
        <div className="mb-4 flex justify-center">
          <Avatar className="h-24 w-24">
            <AvatarImage
              src={data?.profileImageUrl || undefined}
              alt="userProfile"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
            <AvatarFallback
              className={cn(
                'flex items-center justify-center text-2xl font-semibold text-white',
                'rounded-full',
                gradient
              )}
            >
              {initials || 'U'}
            </AvatarFallback>
          </Avatar>
        </div>
        <h2 className="text-lg font-semibold">
          {data?.firstName} {data?.lastName}
        </h2>
        <p className="text-gray-500">{data?.bio ?? ''}</p>
      </Link>

      <div className="my-4 flex justify-around text-sm">
        <div>
          <p className="font-bold">{data?.posts ?? 0}</p>
          <p>Posts</p>
        </div>
        <div>
          <Link href="/user-dashboard?tab=Following">
            <p className="cursor-pointer font-bold">{data?.following ?? 0}</p>
            <p>Following</p>
          </Link>
        </div>
        <div>
          <Link href="/user-dashboard?tab=Followers">
            <p className="cursor-pointer font-bold">{data?.followers ?? 0}</p>
            <p>Followers</p>
          </Link>
        </div>
      </div>

      <Link href="/edit-profile">
        <button className="mb-3 w-full rounded-2xl bg-[#3E2ED1] py-2 text-white">
          Edit Profile
        </button>
      </Link>

      {/* ⬇️ Conditionally hide if route is /services */}
      {pathname !== '/user-dashboard' && (
        <button className="w-full rounded-2xl border border-[#3E2ED1] py-2 text-[#3E2ED1]">
          Share Profile
        </button>
      )}

      {isSidebarOpen && (
        <div className="absolute left-4 top-16 z-50 w-[200px]">
          <ProfileSidebar />
        </div>
      )}
    </div>
  );
}
