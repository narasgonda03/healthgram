'use client';

import { ActivityCard } from '@/components/healthgram/cards';
import { UseInfiniteQueryResult } from '@tanstack/react-query';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface OverviewProps {
  user: any;
  activitiesQuery: UseInfiniteQueryResult<any, Error>;
  filteredActivities: any[];
  selectedDate: Date | null;
}

export default function Overview({
  user,
  activitiesQuery,
  filteredActivities,
  selectedDate,
}: OverviewProps) {
  const { fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError } =
    activitiesQuery;

  // const allActivities =
  //   data?.pages.flatMap((page: any) => page.activities) || [];

  const [visibleCount, setVisibleCount] = useState(5);

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage && !selectedDate) {
      fetchNextPage();
    }
    setVisibleCount((prev) => prev + 5);
  };

  const handleShowLess = () => {
    setVisibleCount((prev) => Math.max(5, prev - 5));
  };

  if (isLoading) {
    return <div className="py-4 text-center">Loading activities...</div>;
  }

  if (isError) {
    return (
      <div className="py-4 text-center text-red-500">
        Failed to load activities
      </div>
    );
  }

  const activitiesToShow = selectedDate
    ? filteredActivities
    : filteredActivities.slice(0, visibleCount);

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Date filter indicator */}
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
                createdAt={activity.createdAt}
                comment={{
                  name: user.firstName,
                  avatar: user.profileImageUrl || '/Assets/user.jpg',
                  message: activity.description || '',
                  timeAgo: '',
                }}
              />
            </div>
          ))}

          {/* Action Buttons */}
          {!selectedDate && (
            <div className="mt-4 flex flex-col justify-center gap-3 sm:mt-6 sm:flex-row">
              {(hasNextPage || visibleCount < filteredActivities.length) && (
                <button
                  onClick={handleLoadMore}
                  disabled={isFetchingNextPage}
                  className="flex min-w-[120px] items-center justify-center gap-1 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 disabled:opacity-50"
                >
                  <ChevronDown className="h-4 w-4" />
                  {isFetchingNextPage ? 'Loading...' : 'Load More'}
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
            !hasNextPage &&
            visibleCount >= filteredActivities.length && (
              <div className="py-4 text-center text-sm text-gray-500 sm:text-base">
                All activities loaded ({filteredActivities.length} activities)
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
