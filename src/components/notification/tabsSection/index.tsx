'use client';

import { useState } from 'react';
import FollowsList from '../followsList';
import LikesCommentsList from '../likesCommentsList';

export default function TabsSection() {
  const [activeTab, setActiveTab] = useState<'Follows' | 'Likes/Comments'>(
    'Follows'
  );

  return (
    <div className="w-full md:w-2/9">
      <h2 className="block md:hidden text-center text-lg font-semibold">
        Notification
      </h2>

      <div className="flex border-b border-gray-300 mb-4">
        {['Follows', 'Likes/Comments'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as 'Follows' | 'Likes/Comments')}
            className={`py-2 px-4 font-medium ${
              activeTab === tab
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Follows' && <FollowsList />}
      {activeTab === 'Likes/Comments' && (
        <div>
          <LikesCommentsList />
        </div>
      )}
    </div>
  );
}
