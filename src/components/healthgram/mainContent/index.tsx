'use client';
import { Smile, Paperclip } from 'lucide-react';
import { ActivityCard } from '../cards';
import { useState } from 'react';

export default function MainContentAndCards() {
  const [activeTab, setActiveTab] = useState<'ForYou' | 'Following'>('ForYou');
  return (
    <>
      <div className="w-full h-full flex flex-col gap-6">
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="relative">
            <textarea
              className="w-full border border-[#3E2ED1] rounded-xl p-4 pr-12 text-xl resize-none focus:outline-none focus:ring-1 focus:ring-[#3E2ED1] placeholder:text-gray-400"
              placeholder="Enter details"
              rows={6}
            ></textarea>

            <div className="absolute bottom-2 right-3 flex gap-3 text-[#9CA3AF] mb-2">
              <Smile className="w-5 h-5 cursor-pointer hover:text-[#3E2ED1]" />
              <Paperclip className="w-5 h-5 cursor-pointer hover:text-[#3E2ED1]" />
            </div>
          </div>

          <button className="mt-3.5 bg-[#3E2ED1] text-white w-full py-2 rounded-2xl font-medium">
            Add Post
          </button>
        </div>

        <div className="mt-6">
          <div className="flex gap-6 border-b pb-1">
            <button
              onClick={() => setActiveTab('ForYou')}
              className={`pb-2 font-semibold ${
                activeTab === 'ForYou'
                  ? 'text-gray-700 border-b-2 border-[#3E2ED1]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              For You
            </button>
            <button
              onClick={() => setActiveTab('Following')}
              className={`pb-2 font-semibold ${
                activeTab === 'Following'
                  ? 'text-gray-700 border-b-2 border-[#3E2ED1]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Following
            </button>
          </div>
          <p className="font-semibold text-gray-700 -mb-4">Trending</p>
        </div>

        <div className=" space-y-4 object-cover ">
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
