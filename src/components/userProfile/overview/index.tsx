'use client';

import { ActivityCard } from '@/components/healthgram/cards';

interface OverviewProps {
  user: any;
  activities: any[];
}

export default function Overview({ user, activities }: OverviewProps) {
  return (
    <div className="space-y-4 object-cover">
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
        ))
      ) : (
        <div>No activities found.</div>
      )}
    </div>
  );
}
