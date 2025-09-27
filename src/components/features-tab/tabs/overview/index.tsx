'use client';

import { ActivityCard } from '@/components/healthgram/cards';
import { useActivities } from '@/hooks/activity/activity.action';
import { useUserProfile } from '@/hooks/profile/userProfile.action';

export default function Overview() {
  const { data, isLoading, isError, error } = useActivities();
  const { profile } = useUserProfile();
  const activities = data?.data || [];

  if (error) console.error('Activity Feed Error:', error);
  const user = profile.data;

  return (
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
            userName={`${user.firstName} ${user.lastName}`}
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
            isOwnActivity={true}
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
  );
}
