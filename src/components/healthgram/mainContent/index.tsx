'use client';

import { ActivityCard } from '../cards';
import { useActivityFeed } from '@/hooks/activity/useActivityFeed';
import { Skeleton } from '@/components/ui/skeleton';
import { useUserProfile } from '@/hooks/profile/userProfile.action';
import { useRef, useEffect } from 'react';

export default function MainContentAndCards() {
  const {
    activityFeed,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useActivityFeed();

  const { profile } = useUserProfile();
  const currentUser = profile.data;

  const loaderRef = useRef<HTMLDivElement | null>(null);

  // Infinite scroll using IntersectionObserver
  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNextPage();
        }
      },
      {
        root: null,
        rootMargin: '200px', // start loading next page earlier
        threshold: 0,
      }
    );

    const loader = loaderRef.current;
    if (loader) observer.observe(loader);

    return () => {
      if (loader) observer.unobserve(loader);
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (error) console.error('Activity Feed Error:', error);

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="space-y-3 rounded-xl border bg-white p-4 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex flex-col">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>

            <Skeleton className="h-40 w-full rounded-lg" />

            <div className="flex justify-between gap-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-16" />
            </div>

            <div className="flex justify-start gap-4">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-12" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Error state
  if (isError) return <div>Error loading activities.</div>;

  return (
    <div className="mt-4 flex h-full w-full flex-col gap-6">
      <div className="space-y-4 object-cover">
        {activityFeed.length > 0 ? (
          activityFeed.map((activity: any) => {
            const isOwnActivity =
              currentUser && activity.userId === currentUser.id;

            return (
              <ActivityCard
                key={activity.id}
                id={activity.id}
                userId={activity.userId}
                time={activity.durationInMinutes}
                title={activity.title}
                avgSpeed={activity.avgSpeed}
                distanceInMetres={activity.distanceInMetres}
                userName={`${activity.userFirstName} ${activity.userLastName}`}
                steps={activity.steps}
                locality={activity.locality}
                state={activity.state}
                createdAt={activity.createdAt}
                date={activity.date}
                caloriesBurned={activity.caloriesBurned}
                distance={activity.distance}
                userAvatar={activity.imageLink || '/Assets/user.svg'}
                activityMap={activity.imageLink ? [activity.imageLink] : []}
                description={activity.description}
                Likes={activity.likeCount}
                isLike={activity.isLike}
                updatedAt={activity.updatedAt}
                isOwnActivity={isOwnActivity}
                comment={{
                  name: activity.userFirstName,
                  avatar: activity.imageLink || '/Assets/user.svg',
                  message: activity.description || '',
                  timeAgo: '',
                }}
              />
            );
          })
        ) : (
          <div>No activities found.</div>
        )}

        {/* Loader skeleton at the bottom */}
        {isFetchingNextPage && (
          <div className="space-y-3 rounded-xl border bg-white p-4 shadow-sm">
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-40 w-full rounded-lg" />
          </div>
        )}

        {/* Invisible div to trigger next page load */}
        <div ref={loaderRef} className="h-1" />
      </div>
    </div>
  );
}
