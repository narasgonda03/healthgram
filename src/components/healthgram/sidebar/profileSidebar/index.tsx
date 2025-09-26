'use client';
import Link from 'next/link';
import React from 'react';
import Image from 'next/image';
import { User } from 'lucide-react';
import { useUserProfile } from '@/hooks/profile/userProfile.action';
import { useLogout } from '@/hooks/auth/logout.action';

const ProfileSidebar: React.FC = () => {
  const { profile } = useUserProfile();
  const { logout } = useLogout();

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    logout();
  };

  if (profile.isLoading) {
    return (
      <div className="w-full max-w-[300px] rounded-lg bg-indigo-900 p-6 text-white shadow-lg">
        <p>Loading...</p>
      </div>
    );
  }

  if (profile.isError) {
    return (
      <div className="w-full max-w-[300px] rounded-lg bg-indigo-900 p-6 text-white shadow-lg">
        <p className="text-red-400">Failed to load profile</p>
      </div>
    );
  }

  const data = profile.data;

  return (
    <div className="rounded-lg bg-indigo-900 p-6 text-white shadow-lg desktop:h-80 desktop:w-[500px]">
      <div className="z-20 mb-6 flex items-center space-x-3">
        {data?.profileImageUrl ? (
          <Image
            src={
              data.profileImageUrl ||
              'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg'
            }
            onError={(e) =>
              (e.currentTarget.src =
                'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg')
            }
            alt="User Profile"
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
            unoptimized
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
            <User className="text-gray-600" size={28} />
          </div>
        )}
        <h2 className="text-lg font-semibold">
          {data?.firstName} {data?.lastName}
        </h2>
      </div>

      <nav className="flex flex-col space-y-4 text-sm">
        <a
          href="/create-post"
          className="border-b border-white/30 pb-2 transition hover:text-gray-300"
        >
          Create Post
        </a>

        <Link
          href="/user-dashboard"
          className="border-b border-white/30 pb-2 transition hover:text-gray-300"
        >
          Profile
        </Link>
        <a
          href="/notification"
          className="border-b border-white/30 pb-2 transition hover:text-gray-300"
        >
          Notifications
        </a>
        {/* Changed to button to avoid href issues */}
        <button
          onClick={handleLogout}
          className="w-full border-b border-white/30 pb-2 text-left transition hover:text-gray-300"
        >
          Logout
        </button>
      </nav>
    </div>
  );
};

export default ProfileSidebar;
