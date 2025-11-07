'use client';

import { ActivityCard } from '@/components/healthgram/cards';
import { useActivities } from '@/hooks/activity/activity.action';
import { useUserProfile } from '@/hooks/profile/userProfile.action';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface OverviewProps {
  filteredActivities?: any[];
  selectedDate?: Date | null;
}

export default function Overview({
  filteredActivities = [],
  selectedDate = null,
}: OverviewProps) {
  const { data, isLoading, isError, error } = useActivities();
  const { profile } = useUserProfile();

  const [visibleCount, setVisibleCount] = useState(5);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  const handleShowLess = () => {
    setVisibleCount((prev) => Math.max(5, prev - 5));
  };

  const allActivities = data?.data || [];
  const activitiesToShow = selectedDate
    ? filteredActivities
    : allActivities.slice(0, visibleCount);

  if (error) console.error('Activity Feed Error:', error);
  const user = profile.data;

  return (
    <div className="space-y-3 sm:space-y-4">
      {selectedDate && (
        <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-medium text-blue-800">
                Showing activities for {selectedDate.toLocaleDateString()}
              </span>
              <span className="ml-2 text-blue-600">
                ({filteredActivities.length}{' '}
                {filteredActivities.length !== 1 ? 'activities' : 'activity'})
              </span>
            </div>
          </div>
        </div>
      )}

      {isLoading && (
        <div className="py-4 text-center">Loading activities...</div>
      )}
      {isError && (
        <div className="py-4 text-center text-red-500">
          Error loading activities.
        </div>
      )}

      {activitiesToShow.length > 0 ? (
        <>
          {activitiesToShow.map((activity: any) => (
            <div
              key={activity.id}
              className="transform transition-transform hover:scale-[1.01]"
            >
              <ActivityCard
                id={activity.id}
                userId={activity.userId}
                time={activity.durationInMinutes}
                title={activity.title}
                avgSpeed={activity.avgSpeed}
                distanceInMetres={activity.distanceInMetres}
                userName={`${user.firstName} ${user.lastName}`}
                steps={activity.steps}
                locality={activity.locality}
                state={activity.state}
                date={activity.date}
                caloriesBurned={activity.caloriesBurned}
                distance={activity.distance}
                userAvatar={user.profileImageUrl || '/Assets/user.jpg'}
                activityMap={activity.imageLink ? [activity.imageLink] : []}
                description={activity.description}
                Likes={activity.likeCount}
                isLike={activity.isLike}
                updatedAt={activity.updatedAt}
                createdAt={activity.createdAt}
                isOwnActivity={true}
                comment={{
                  name: user.firstName,
                  avatar: user.profileImageUrl || '/Assets/user.jpg',
                  message: activity.description || '',
                  timeAgo: '',
                }}
              />
            </div>
          ))}

          {/* Action Buttons - Only show when not filtering by date */}
          {!selectedDate && (
            <div className="mt-4 flex flex-col justify-center gap-3 sm:mt-6 sm:flex-row">
              {visibleCount < allActivities.length && (
                <button
                  onClick={handleLoadMore}
                  className="flex min-w-[120px] items-center justify-center gap-1 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300"
                >
                  <ChevronDown className="h-4 w-4" />
                  Load More
                </button>
              )}

              {visibleCount > 5 && (
                <button
                  onClick={handleShowLess}
                  className="flex min-w-[120px] items-center justify-center gap-1 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300"
                >
                  <ChevronUp className="h-4 w-4" />
                  Show Less
                </button>
              )}
            </div>
          )}

          {!selectedDate &&
            visibleCount >= allActivities.length &&
            allActivities.length > 0 && (
              <div className="py-4 text-center text-sm text-gray-500 sm:text-base">
                All activities loaded ({allActivities.length} activities)
              </div>
            )}
        </>
      ) : (
        <div className="py-6 text-center text-gray-500 sm:py-8">
          {selectedDate
            ? `No activities found for ${selectedDate.toLocaleDateString()}`
            : 'No activities found.'}
        </div>
      )}
    </div>
  );
}
