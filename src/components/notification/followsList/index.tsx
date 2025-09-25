'use client';
import React, { useState } from 'react';
import { useFollowing } from '@/hooks/likesComments/follower.action';
import FollowerCard from '../Cards/followerCard';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function FollowsList() {
  const { following } = useFollowing();
  const [visibleCount, setVisibleCount] = useState(10); // initial items

  if (following.isLoading) return <p>Loading following...</p>;
  if (following.error) return <p>Error loading following.</p>;

  const handleLoadMore = () => {
    if (visibleCount < following.data.length) {
      setVisibleCount((prev) => prev + 10);
    } else {
      following.fetchNextPage(); // fetch from API if already showing all loaded items
    }
  };

  const handleShowLess = () => {
    setVisibleCount((prev) => Math.max(10, prev - 10));
  };

  return (
    <div className="flex flex-col gap-2">
      <Skeleton className="h-[50px] w-[50px] rounded-full" />
      {following.data.length > 0 ? (
        following.data
          .slice(0, visibleCount)
          .map((follower: any) => (
            <FollowerCard
              key={follower.id}
              id={follower.friendId}
              firstName={follower.friendFirstName || 'Unknown'}
              lastName={follower.friendLastName || 'Unknown'}
              image={follower.friendImageLink || '/user.svg'}
              isFollowing={follower.isFollowing ?? true}
            />
          ))
      ) : (
        <p>No following found.</p>
      )}

      <Skeleton className="h-4 w-32" />
      {/* Controls */}
      <div className="flex justify-center gap-2 pt-4">
        {following.hasNextPage || visibleCount < following.data.length ? (
          <button
            onClick={handleLoadMore}
            disabled={following.isFetchingNextPage}
            className="flex items-center gap-1 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 disabled:opacity-50"
          >
            <ChevronDown className="h-4 w-4" />
            {following.isFetchingNextPage ? 'Loading...' : 'Load More'}
          </button>
        ) : null}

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
      <Skeleton className="h-8 w-20 rounded-3xl" />
    </div>
  );
}
{
  /* <div className="flex flex-col gap-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Skeleton className="h-[50px] w-[50px] rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
              <Skeleton className="h-8 w-20 rounded-3xl" />
            </div>
          ))}
        </div>
      )} */
}
