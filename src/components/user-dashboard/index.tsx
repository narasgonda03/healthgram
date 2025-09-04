'use client';

import React from 'react';
import Image from 'next/image';
import ProfileStats from './profile-Status';
import ProfileFeaturesTab from '../features-tab';
import { useUserProfile } from '@/hooks/profile/userProfile.action';
import { useState } from 'react';

const UserProfileDashboard: React.FC = () => {
  const { profile } = useUserProfile();
  const activityIcons = [
    { src: '/Assets/healthgram/lunch-run.png', alt: 'Running', hasDot: true },
    { src: '/Assets/healthgram/lunch-run1.png', alt: 'Cycling', hasDot: true },
    { src: '/Assets/healthgram/lunch-run2.png', alt: 'Swimming', hasDot: true },
    {
      src: '/Assets/healthgram/iconfirst.png',
      alt: 'Other Activities',
      hasDot: false,
    },
  ];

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
        Failed to load profile
      </div>
    );
  }

  const user = profile.data;

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-12 lg:flex-row">
          <div className="flex flex-col items-center lg:w-1/3 lg:items-start">
            <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-gray-200">
              <Image
                src={user?.profileImageUrl}
                alt={user?.name || 'User Avatar'}
                fill
                className="object-cover"
                unoptimized
              />
            </div>

            <div className="mt-6 text-center lg:text-left">
              <h2 className="text-3xl font-bold text-gray-900">
                {user?.firstName} {user?.lastName}
              </h2>
              {/* <p className="mt-2 flex items-center justify-center text-sm text-gray-600 lg:justify-start">
                <span className="mr-1">📍</span>
                Mumbai, MAHARASHTRA
              </p> */}

              <div className="mt-3 flex items-center justify-center space-x-3 lg:justify-start">
                <div className="border-gray-300 px-6 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                  {user?.following} Following
                </div>
                <div className="border-gray-300 px-2 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                  {user?.followers} Followers
                </div>
                {/* <button className="rounded-lg border border-gray-300 p-2 transition-colors hover:bg-gray-50">
                  <svg
                    className="h-5 w-5 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </button> */}
              </div>

              <p className="mt-4 text-sm italic text-gray-700">{user?.bio}</p>
            </div>
          </div>

          <div className="flex flex-col lg:w-2/3">
            <div className="flex flex-col items-start gap-8 lg:flex-row">
              {/* <div className="flex flex-col items-center lg:items-start">
                <h3 className="mb-2 text-sm font-medium text-gray-900">
                  Last 4 Weeks
                </h3>
                <div className="text-center lg:text-left">
                  <p className="text-7xl font-bold text-gray-900">0</p>
                  <p className="mt-1 text-sm text-gray-500">Total Activities</p>
                </div>
              </div> */}
              <div className="mx-auto w-fit text-center font-sans">
                <div className="grid grid-cols-7 gap-4 text-xs font-medium text-black">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                    <div key={index}>{day}</div>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-7 grid-rows-6 gap-6">
                  {last28Days.map((date, i) => {
                    const isToday = i === 27; // highlight last dot as today
                    const isHovered = hoveredIndex === i;
                    return (
                      <div
                        key={i}
                        onMouseEnter={() => setHoveredIndex(i)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        className={`mx-auto flex h-1 w-1 items-center justify-center ${
                          isToday || isHovered
                            ? 'text-[15px] font-semibold text-black underline underline-offset-2'
                            : 'rounded-full bg-gray-400'
                        }`}
                      >
                        {isToday || isHovered ? date.getDate() : ''}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex gap-4">
                {activityIcons.map((icon, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center space-y-1"
                  >
                    <div className="relative">
                      <Image
                        src={icon.src}
                        alt={icon.alt}
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                      {icon.hasDot && (
                        <div className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-gray-400"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12">
          <div className="flex flex-col gap-8 lg:flex-row">
            <div className="lg:w-2/3">
              <ProfileFeaturesTab />
            </div>
            <div className="lg:w-1/3">
              <ProfileStats />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileDashboard;
