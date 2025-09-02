'use client';
import { Smile, Paperclip } from 'lucide-react';
import { ActivityCard } from '../cards';
import { useState } from 'react';
import { useActivityFeed } from '@/hooks/activity/useActivityFeed';

export default function MainContentAndCards() {
  const [activeTab, setActiveTab] = useState<'ForYou' | 'Following'>('ForYou');
  const { data, isLoading, isError, error } = useActivityFeed();

  const activities = data?.data || [];

  if (error) console.error('Activity Feed Error:', error);

  return (
    <>
      <div className="flex h-full w-full flex-col gap-6">
        <div className="hidden rounded-xl bg-white p-4 shadow lg:block">
          <div className="relative">
            <textarea
              className="w-full resize-none rounded-xl border border-[#3E2ED1] p-4 pr-12 text-xl placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#3E2ED1]"
              placeholder="Enter details"
              rows={6}
            ></textarea>

            <div className="absolute bottom-2 right-3 mb-2 flex gap-3 text-[#9CA3AF]">
              <Smile className="h-5 w-5 cursor-pointer hover:text-[#3E2ED1]" />
              <Paperclip className="h-5 w-5 cursor-pointer hover:text-[#3E2ED1]" />
            </div>
          </div>

          <button className="mt-3.5 w-full rounded-2xl bg-[#3E2ED1] py-2 font-medium text-white">
            Add Post
          </button>
        </div>

        <div className="mt-6">
          <div className="flex gap-6 border-b pb-1">
            <button
              onClick={() => setActiveTab('ForYou')}
              className={`pb-2 font-semibold ${
                activeTab === 'ForYou'
                  ? 'border-b-2 border-[#3E2ED1] text-gray-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              For You
            </button>
            {/* <button
              onClick={() => setActiveTab('Following')}
              className={`pb-2 font-semibold ${
                activeTab === 'Following'
                  ? 'border-b-2 border-[#3E2ED1] text-gray-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Following
            </button> */}
          </div>
          {/* <p className="-mb-4 font-semibold text-gray-700">Trending</p> */}
          <div className="space-y-4 object-cover">
            {isLoading && <div>Loading...</div>}
            {isError && <div>Error loading activities.</div>}

            {activities.length > 0 ? (
              activities.map((activity: any) => (
                <ActivityCard
                  id={activity.id}
                  key={activity.id}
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
                  message={
                    activity.title +
                    (activity.description ? `: ${activity.description}` : '')
                  }
                  Likes={activity.likeCount}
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
      </div>
    </>
  );
}
