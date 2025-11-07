'use client';

import React, { useEffect, useState, useMemo } from 'react';
import ProfileStats from './profile-Status';
import { useSearchParams } from 'next/navigation';
import ProfileFeaturesTab from '../features-tab';
import { useUserProfile } from '@/hooks/profile/userProfile.action';
import { useActivities } from '@/hooks/activity/activity.action';
import { Skeleton } from '../ui/skeleton';
import { UserAvatar } from '../ui/UserAvatar';

const UserProfileDashboard: React.FC = () => {
  const { profile } = useUserProfile();
  const { data: activitiesData } = useActivities();
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState('Overview');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const today = new Date();
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(today.getDate() - (29 - i));
    return date;
  });

  const activityDates = useMemo(() => {
    if (!activitiesData?.data) return new Set<string>();

    return new Set(
      activitiesData.data.map((activity: any) => {
        const [datePart] = activity.updatedAt.split(' ');
        const [day, month, year] = datePart.split('-').map(Number);
        return new Date(year, month - 1, day).toDateString();
      })
    );
  }, [activitiesData]);

  const filteredActivities = useMemo(() => {
    if (!selectedDate || !activitiesData?.data)
      return activitiesData?.data || [];

    return activitiesData.data.filter((activity: any) => {
      const [datePart] = activity.updatedAt.split(' ');
      const [day, month, year] = datePart.split('-').map(Number);
      const activityDate = new Date(year, month - 1, day);

      return activityDate.toDateString() === selectedDate.toDateString();
    });
  }, [activitiesData, selectedDate]);

  const handleDateClick = (date: Date) => {
    const dateKey = date.toDateString();
    const hasActivity = activityDates.has(dateKey);

    if (hasActivity) {
      if (selectedDate && selectedDate.toDateString() === dateKey) {
        setSelectedDate(null);
      } else {
        setSelectedDate(date);
      }
    }
  };

  useEffect(() => {
    return () => setSelectedDate(null);
  }, []);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  if (profile.isLoading) {
    return (
      <div className="mx-auto min-h-screen max-w-6xl bg-white p-6">
        <div className="flex flex-col items-center pt-6 lg:flex-row lg:items-start lg:gap-8">
          <div className="flex flex-col items-center lg:w-1/3 lg:items-start">
            <Skeleton className="h-28 w-28 rounded-full" />
            <div className="mt-4 text-center lg:text-left">
              <Skeleton className="mx-auto mb-2 h-6 w-40 lg:mx-0" />
              <div className="flex justify-center gap-6 lg:justify-start">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-20" />
              </div>
              <Skeleton className="mx-auto mt-3 h-4 w-48 lg:mx-0" />
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <div className="h-auto w-fit text-center">
              <div className="grid grid-cols-7 gap-4 text-sm font-medium text-black">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <div key={i}>{d}</div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-7 gap-4">
                {Array.from({ length: 30 }).map((_, i) => (
                  <Skeleton key={i} className="h-3 w-3 rounded-full" />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-b border-gray-300">
          <div className="flex space-x-6 text-lg font-semibold">
            <span className="text-blue-600">Overview</span>
            <span className="text-gray-500">Following</span>
            <span className="text-gray-500">Followers</span>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-6 lg:flex-row">
          <div className="flex w-full flex-col gap-4 lg:w-2/3">
            {[...Array(2)].map((_, idx) => (
              <div key={idx} className="rounded-lg border p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div>
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="mt-1 h-3 w-20" />
                  </div>
                </div>
                <Skeleton className="mt-3 h-4 w-1/2" />
                <Skeleton className="mt-2 h-4 w-full" />
                <Skeleton className="mt-1 h-4 w-3/4" />

                <div className="mt-3 flex items-center gap-4">
                  <Skeleton className="h-4 w-4" />
                  <Skeleton className="h-4 w-4" />
                  <Skeleton className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
          <div className="hidden w-full lg:block lg:w-1/3">
            <h3 className="mb-2 text-lg font-semibold">
              Side by Side Comparison
            </h3>
            <div className="overflow-hidden rounded-lg border">
              {[...Array(3)].map((_, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-4 gap-2 border-b p-2 text-sm"
                >
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-4 w-16" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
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
    <div className="mx-auto min-h-screen max-w-6xl bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
        <div className="flex flex-col items-center lg:w-1/3 lg:items-start">
          <UserAvatar
            id={user.id}
            firstName={user.firstName}
            lastName={user.lastName}
            image={user.profileImageUrl}
            size="h-24 w-24 sm:h-32 sm:w-32"
            textSize="flex items-center justify-center text-2xl font-semibold text-white"
          />

          <div className="mt-4 text-center sm:mt-6 lg:text-left">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              {user.firstName} {user.lastName}
            </h2>

            <div className="mt-3 flex items-center justify-center space-x-3 lg:justify-start">
              <button
                onClick={() => setActiveTab('Following')}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-black"
              >
                {user?.following} Following
              </button>

              <button
                onClick={() => setActiveTab('Followers')}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-black"
              >
                {user?.followers} Followers
              </button>
            </div>

            <p className="mt-2 text-sm italic text-gray-800">{user?.bio}</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center lg:items-end lg:justify-end">
          <h3 className="mb-2 text-sm font-semibold text-gray-600 sm:text-base md:text-lg">
            Activity (Last {last30Days.length} Days)
          </h3>
          <div className="h-auto max-w-md text-center font-sans">
            <div className="grid grid-cols-7 gap-2 text-xs font-medium text-black sm:gap-4 sm:text-sm md:text-base">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                <div key={index}>{day}</div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-2 sm:gap-4 md:gap-6">
              {Array.from({ length: (last30Days[0].getDay() + 6) % 7 }).map(
                (_, i) => (
                  <div key={`empty-${i}`} />
                )
              )}

              {last30Days.map((date, i) => {
                const dateKey = date.toDateString();
                const hasActivity = activityDates.has(dateKey);
                const isHovered = hoveredIndex === i;
                const isSelected =
                  selectedDate && selectedDate.toDateString() === dateKey;
                const showDate =
                  isHovered || isSelected || (!hoveredIndex && i === 29);

                return (
                  <div
                    key={i}
                    className="relative flex items-center justify-center"
                  >
                    <div
                      className="absolute inset-0 z-10 cursor-pointer"
                      onMouseEnter={() => setHoveredIndex(i)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onClick={() => handleDateClick(date)}
                    />

                    <div
                      className={`relative flex h-1 w-1 items-center justify-center rounded-full transition-all duration-150 sm:h-1 sm:w-1 md:h-1 md:w-1 ${
                        showDate
                          ? 'text-[10px] font-semibold text-black underline underline-offset-2 sm:text-xs md:text-sm'
                          : hasActivity
                            ? 'text-[10px] font-semibold text-green-500 sm:text-xs md:text-sm'
                            : 'bg-gray-400'
                      }`}
                    >
                      {showDate || hasActivity ? date.getDate() : ''}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-center gap-4 text-xs text-gray-600 sm:text-sm">
              <div className="flex items-center gap-1">
                <span className="font-semibold text-green-500">●</span>
                <span>Activity posted</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="font-semibold text-black">●</span>
                <span>Current date</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-6 lg:mt-8">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="lg:w-2/3">
            <ProfileFeaturesTab
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              filteredActivities={filteredActivities}
              selectedDate={selectedDate}
            />
          </div>
          <div className="lg:w-1/3">
            <ProfileStats />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileDashboard;
