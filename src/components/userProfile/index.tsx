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
  const userId = Number(params.id); // from [id] route
  const { profile } = useViewProfile(userId);
  const { activities } = useUserActivities(userId);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const today = new Date();
  const last28Days = Array.from({ length: 28 }, (_, i) => {
    const date = new Date();
    date.setDate(today.getDate() - (27 - i));
    return date;
  });

  if (profile.isLoading || activities.isLoading) {
    return <div className="mt-10 text-center">Loading profile...</div>;
  }

  if (profile.isError || activities.isError) {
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
    <div className="mx-auto min-h-screen max-w-6xl bg-white">
      <div className="flex flex-col lg:flex-row">
        {/* Left section with profile info */}
        <div className="flex flex-col items-center lg:w-1/3 lg:items-start">
          <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-gray-200">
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

          <div className="mt-6 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-gray-900">
              {user.firstName} {user.lastName}
            </h2>

            <div className="mt-3 flex items-center justify-center space-x-3 lg:justify-start">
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
        <div className="flex items-end justify-end">
          <div className="h-auto w-fit text-center font-sans">
            <div className="grid grid-cols-7 gap-5 text-base font-medium text-black">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                <div key={index}>{day}</div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-7 grid-rows-6 gap-6">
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
                      className={`relative mx-auto flex h-1 w-1 items-center justify-center transition-all duration-150 ${
                        showDate
                          ? 'text-[15px] font-semibold text-black underline underline-offset-2'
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
      <div className="mt-8">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="lg:w-2/3">
            <ProfileFeaturesTab
              user={user}
              activities={activities.data || []}
            />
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
