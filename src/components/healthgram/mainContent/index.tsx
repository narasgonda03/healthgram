'use client';
import { Smile, Paperclip } from 'lucide-react';
import { ActivityCard } from '../cards';
import { useState } from 'react';

export default function MainContentAndCards() {
  const [activeTab, setActiveTab] = useState<'ForYou' | 'Following'>('ForYou');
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
            <button
              onClick={() => setActiveTab('Following')}
              className={`pb-2 font-semibold ${
                activeTab === 'Following'
                  ? 'border-b-2 border-[#3E2ED1] text-gray-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Following
            </button>
          </div>
          <p className="-mb-4 font-semibold text-gray-700">Trending</p>
        </div>

        <div className="space-y-4 object-cover">
          <ActivityCard
            userName="Tushar Shendkar"
            userAvatar="/Assets/user.svg"
            time="Posted 7 hrs ago"
            activityMap={['/Assets/healthgram/firstimage.png']}
            message="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut 
          labore et dolore magna aliqua. "
            Likes={3}
            comment={{
              name: 'Ajay Supekar',
              avatar: '/Assets/user.svg',
              message: 'Great job!',
              timeAgo: '2 hrs ago',
            }}
          />

          <ActivityCard
            userName="Ramesh Pawar"
            userAvatar="/Assets/user.svg"
            time="Posted 2 hrs ago"
            activityMap={[
              '/Assets/healthgram/firstimage.png',
              '/Assets/healthgram/secondimage.png',
              '/Assets/healthgram/thirdimage.png',
            ]}
            message="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
"
            Likes={3}
            comment={{
              name: 'Meena Jain',
              avatar: '/Assets/user.svg',
              message: 'Impressive ride!',
              timeAgo: '1 hour ago',
            }}
          />
          <ActivityCard
            userName="Tushar Shendkar"
            userAvatar="/Assets/user.svg"
            time="Posted 7 hrs ago"
            activityMap={['/Assets/healthgram/firstimage.png']}
            message="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut 
          labore et dolore magna aliqua. "
            Likes={3}
            comment={{
              name: 'Ajay Supekar',
              avatar: '/Assets/user.svg',
              message: 'Great job!',
              timeAgo: '2 hrs ago',
            }}
          />
          <ActivityCard
            userName="Tushar Shendkar"
            userAvatar="/Assets/user.svg"
            time="Posted 7 hrs ago"
            activityMap={['/Assets/healthgram/firstimage.png']}
            message="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut 
          labore et dolore magna aliqua. "
            Likes={3}
            comment={{
              name: 'Ajay Supekar',
              avatar: '/Assets/user.svg',
              message: 'Great job!',
              timeAgo: '2 hrs ago',
            }}
          />
          <ActivityCard
            userName="Ramesh Pawar"
            userAvatar="/Assets/user.svg"
            time="Posted 2 hrs ago"
            activityMap={[
              '/Assets/healthgram/firstimage.png',
              '/Assets/healthgram/secondimage.png',
              '/Assets/healthgram/thirdimage.png',
            ]}
            message="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
"
            Likes={3}
            comment={{
              name: 'Meena Jain',
              avatar: '/Assets/user.svg',
              message: 'Impressive ride!',
              timeAgo: '1 hour ago',
            }}
          />
        </div>
      </div>
    </>
  );
}
