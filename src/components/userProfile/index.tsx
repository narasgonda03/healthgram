'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import {
  useViewProfile,
  useUserActivities,
} from '@/hooks/profile/useViewProfile';
import Image from 'next/image';
import ProfileStats from './profileStats';
import ProfileFeaturesTab from './featuresTab';

const UserProfilePage: React.FC = () => {
  const params = useParams();
  const userId = Number(params.id);
  const { profile } = useViewProfile(userId);
  const { activitiesQuery } = useUserActivities(userId);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const today = new Date();
  const last28Days = Array.from({ length: 28 }, (_, i) => {
    const date = new Date();
    date.setDate(today.getDate() - (27 - i));
    return date;
  });

  if (profile.isLoading) {
    return <div className="mt-10 text-center">Loading profile...</div>;
  }

  if (profile.isError) {
    return (
      <div className="mt-10 text-center text-red-500">
        Failed to load profile or activities
      </div>
    );
  }

  const user = profile.data?.data ?? profile.data;

  if (!user) {
    return <div className="mt-10 text-center text-gray-500">No user found</div>;
  }

  return (
    <div className="mx-auto min-h-screen max-w-6xl bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
        {/* Left section with profile info */}
        <div className="flex flex-col items-center lg:w-1/3 lg:items-start">
          <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-gray-200 sm:h-32 sm:w-32">
            <Image
              src={
                user.profileImageUrl ||
                'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg'
              }
              alt={user.firstName || 'User Avatar'}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          <div className="mt-4 text-center sm:mt-6 lg:text-left">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              {user.firstName} {user.lastName}
            </h2>

            <div className="mt-2 flex items-center justify-center space-x-3 sm:mt-3 lg:justify-start">
              <div className="text-sm font-medium text-gray-700">
                {user.following} Following
              </div>
              <div className="text-sm font-medium text-gray-700">
                {user.followers} Followers
              </div>
            </div>

            <p className="mt-2 text-sm italic text-gray-800">{user.bio}</p>
          </div>
        </div>

        {/* Right section with 28-day activity dots */}
        <div className="flex items-end justify-center lg:justify-end">
          <div className="h-auto max-w-md text-center font-sans">
            <div className="grid grid-cols-7 gap-2 text-xs font-medium text-black sm:gap-4 sm:text-sm md:text-base">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                <div key={index}>{day}</div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-2 sm:gap-4 md:gap-6">
              {Array.from({ length: (last28Days[0].getDay() + 6) % 7 }).map(
                (_, i) => (
                  <div key={`empty-${i}`} />
                )
              )}

              {last28Days.map((date, i) => {
                const isHovered = hoveredIndex === i;
                const showDate = isHovered || (!hoveredIndex && i === 27);

                return (
                  <div
                    key={i}
                    className="relative flex items-center justify-center"
                  >
                    <div
                      className="absolute inset-0 z-10 cursor-pointer"
                      onMouseEnter={() => setHoveredIndex(i)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    />

                    <div
                      className={`relative flex h-1 w-1 items-center justify-center transition-all duration-150 sm:h-1 sm:w-1 md:h-1 md:w-1 ${
                        showDate
                          ? 'text-[10px] font-semibold text-black underline underline-offset-2 sm:text-xs md:text-sm'
                          : 'rounded-full bg-gray-400'
                      }`}
                    >
                      {showDate ? date.getDate() : ''}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section with tabs and stats */}
      <div className="mt-6 lg:mt-8">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="lg:w-2/3">
            <ProfileFeaturesTab user={user} activitiesQuery={activitiesQuery} />
          </div>
          <div className="lg:w-1/3">
            <ProfileStats user={user} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
