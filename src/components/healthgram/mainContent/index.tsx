'use client';

import { ActivityCard } from '../cards';

import { useActivityFeed } from '@/hooks/activity/useActivityFeed';

export default function MainContentAndCards() {
  const { data, isLoading, isError, error } = useActivityFeed();

  const activities = data?.data || [];

  if (error) console.error('Activity Feed Error:', error);

  return (
    <>
      <div className="mt-4 flex h-full w-full flex-col gap-6">
        {/* <p className="-mb-4 font-semibold text-gray-700">Trending</p> */}
        <div className="space-y-4 object-cover">
          {isLoading && <div>Loading...</div>}
          {isError && <div>Error loading activities.</div>}
          {activities.length > 0 ? (
            activities.map((activity: any) => (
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
                comment={{
                  name: activity.userFirstName,
                  avatar: activity.imageLink || '/Assets/user.svg',
                  message: activity.description || '',
                  timeAgo: '',
                }}
              />
            ))
          ) : (
            <div>No activities found.</div>
          )}
        </div>
      </div>
    </>
  );
}
