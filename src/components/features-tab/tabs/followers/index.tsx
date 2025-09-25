'use client';

import React, { useState } from 'react';
import { useUserFollowers } from '@/hooks/likesComments/follower.action';
import FollowerCard from '@/components/notification/Cards/followerCard';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FollowersList() {
  const {
    followers: {
      data,
      fetchNextPage,
      hasNextPage,
      isFetchingNextPage,
      isLoading,
      error,
    },
  } = useUserFollowers();

  const [visibleCount, setVisibleCount] = useState(10);

  if (isLoading) {
    return <p className="py-4 text-center">Loading followers...</p>;
  }

  if (error) {
    return (
      <p className="py-4 text-center text-red-500">Failed to load followers.</p>
    );
  }

  const handleLoadMore = () => {
    if (visibleCount < data.length) {
      setVisibleCount((prev) => prev + 10);
    } else {
      fetchNextPage();
    }
  };

  const handleShowLess = () => {
    setVisibleCount((prev) => Math.max(10, prev - 10));
  };

  return (
    <div className="space-y-3">
      {data.length === 0 ? (
        <p className="py-4 text-center text-gray-500">No followers yet.</p>
      ) : (
        data
          .slice(0, visibleCount)
          .map((follower) => (
            <FollowerCard
              key={follower.id}
              id={follower.friendId}
              firstName={follower.friendFirstName}
              lastName={follower.friendLastName}
              image={follower.friendImageLink || '/user.svg'}
              isFollowing={true}
            />
          ))
      )}

      <div className="flex justify-center gap-2 pt-4">
        {(hasNextPage || visibleCount < data.length) && (
          <button
            onClick={handleLoadMore}
            disabled={isFetchingNextPage}
            className="flex items-center gap-1 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 disabled:opacity-50"
          >
            <ChevronDown className="h-4 w-4" />
            {isFetchingNextPage ? 'Loading...' : 'Load More'}
          </button>
        )}

        {visibleCount > 10 && (
          <button
            onClick={handleShowLess}
            className="flex items-center gap-1 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300"
          >
            <ChevronUp className="h-4 w-4" />
            Show Less
          </button>
        )}
      </div>
    </div>
  );
}
