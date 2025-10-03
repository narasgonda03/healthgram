'use client';

import { ActivityCard } from '../cards';

import { useActivityFeed } from '@/hooks/activity/useActivityFeed';
import { Skeleton } from '@/components/ui/skeleton';
import { useUserProfile } from '@/hooks/profile/userProfile.action';
export default function MainContentAndCards() {
  const { data, isLoading, isError, error } = useActivityFeed();
  const { profile } = useUserProfile();
  const activities = data?.data || [];
  const currentUser = profile.data;

  if (error) console.error('Activity Feed Error:', error);

  return (
    <>
      <div className="mt-4 flex h-full w-full flex-col gap-6">
        {/* <p className="-mb-4 font-semibold text-gray-700">Trending</p> */}
        <div className="space-y-4 object-cover">
          {isLoading && (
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
          )}

          {isLoading && <div>Loading...</div>}
          {isError && <div>Error loading activities.</div>}
          {activities.length > 0 ? (
            activities.map((activity: any) => {
              const isOwnActivity =
                currentUser && activity.userId === currentUser.id;

              return (
                <ActivityCard
                  id={activity.id}
                  userId={activity.userId}
                  key={activity.id}
                  time={activity.durationInMinutes}
                  title={activity.title}
                  avgSpeed={activity.avgSpeed}
                  distanceInMetres={activity.distanceInMetres}
                  userName={`${activity.userFirstName} ${activity.userLastName}`}
                  steps={activity.steps}
                  locality={activity.locality}
                  state={activity.state}
                  date={activity.date}
                  caloriesBurned={activity.caloriesBurned}
                  distance={activity.distance}
                  userAvatar={activity.imageLink || '/Assets/user.svg'}
                  activityMap={activity.imageLink ? [activity.imageLink] : []}
                  description={activity.description}
                  Likes={activity.likeCount}
                  isLike={activity.isLike}
                  updatedAt={activity.updatedAt} // Pass updatedAt
                  createdAt={activity.createdAt}
                  isOwnActivity={isOwnActivity} // Determine if it's own activity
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
        </div>
      </div>
    </>
  );
}
