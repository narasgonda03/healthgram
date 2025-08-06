'use client';

import { useState } from 'react';
// import FollowsList from '../followsList';
import LikesCommentsList from '../likesCommentsList';

export default function TabsSection() {
  const [activeTab, setActiveTab] = useState<'Follows' | 'Likes/Comments'>(
    'Follows'
  );

  return (
    <div className="md:w-2/9 w-full">
      <h2 className="block text-center text-lg font-semibold md:hidden">
        Notification
      </h2>

      <div className="mb-4 flex border-b border-gray-300">
        {['Follows', 'Likes/Comments'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as 'Follows' | 'Likes/Comments')}
            className={`px-4 py-2 font-medium ${
              activeTab === tab
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* {activeTab === 'Follows' && <FollowsList />} */}
      {activeTab === 'Likes/Comments' && (
        <div>
          <LikesCommentsList />
        </div>
      )}
    </div>
  );
}
