'use client';

import { ActivityCard } from '@/components/healthgram/cards';
import { UseInfiniteQueryResult } from '@tanstack/react-query';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface OverviewProps {
  user: any;
  activitiesQuery: UseInfiniteQueryResult<any, Error>;
}

export default function Overview({ user, activitiesQuery }: OverviewProps) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = activitiesQuery;

  // Flatten all activities from all pages
  const allActivities =
    data?.pages.flatMap((page: any) => page.activities) || [];

  // State to control how many activities are visible
  const [visibleCount, setVisibleCount] = useState(10);

  const handleLoadMore = () => {
    // If backend has more pages, fetch next page first
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
    // Also increase visible activities count by 10
    setVisibleCount((prev) => prev + 10);
  };

  const handleShowLess = () => {
    setVisibleCount((prev) => Math.max(10, prev - 10));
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

  // Slice the activities list to show only visibleCount
  const visibleActivities = allActivities.slice(0, visibleCount);

  return (
    <div className="space-y-4">
      {allActivities.length > 0 ? (
        <>
          {visibleActivities.map((activity: any) => (
            <ActivityCard
              id={activity.id}
              userId={activity.userId}
              key={activity.id}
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
              userAvatar={user.profileImageUrl || '/Assets/user.svg'}
              activityMap={activity.imageLink ? [activity.imageLink] : []}
              description={activity.description}
              Likes={activity.likeCount}
              isLike={activity.isLike}
              comment={{
                name: user.firstName,
                avatar: user.profileImageUrl || '/Assets/user.svg',
                message: activity.description || '',
                timeAgo: '',
              }}
            />
          ))}

          {/* Action Buttons */}
          <div className="mt-6 flex justify-center gap-4">
            {(hasNextPage || visibleCount < allActivities.length) && (
              <button
                onClick={handleLoadMore}
                disabled={isFetchingNextPage}
                className="flex items-center gap-1 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 disabled:opacity-50"
              >
                <ChevronDown className="h-4 w-4" />
                {isFetchingNextPage ? 'Loading...' : 'Load More'}
              </button>
            )}

            {visibleCount > 10 && (
              <button
                onClick={handleShowLess}
                className="flex items-center gap-1 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300"
              >
                <ChevronUp className="h-4 w-4" />
                Show Less
              </button>
            )}
          </div>

          {!hasNextPage && visibleCount >= allActivities.length && (
            <div className="py-4 text-center text-gray-500">
              All activities loaded ({allActivities.length} activities)
            </div>
          )}
        </>
      ) : (
        <div className="py-8 text-center text-gray-500">
          No activities found.
        </div>
      )}
    </div>
  );
}
