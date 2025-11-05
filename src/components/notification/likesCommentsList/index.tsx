'use client';

import React, { useState } from 'react';
import { useLikesComments } from '@/hooks/likesComments/likesComments.action';
import { useActivityLikes } from '@/hooks/activityLikes/useActivityLikes';
import LikesCommentsCard from '../Cards/likesCommentsCard';
import { Skeleton } from '@/components/ui/skeleton';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function LikesCommentsList() {
  const { likesComments } = useLikesComments();
  const { activityLikes } = useActivityLikes();
  const [visibleCount, setVisibleCount] = useState(10);

  // Combine both data sources
  const notifications = [
    ...(activityLikes.data || []).map((like: any, index: number) => ({
      id: `like-${like.id || index}`,
      firstName: like.friendFirstName || 'Unknown',
      lastName: like.friendLastName || 'Unknown',
      message: 'liked your post',
      image: like.friendImageLink || '/user.svg',
      postImage: like.activityImageLink || '/Default_pfp.svg',
      time: '1w',
    })),
    ...(likesComments.data || []).map((comment: any, index: number) => ({
      id: `comment-${comment.commentId || index}`,
      firstName: comment.friendFirstName || 'Unknown',
      lastName: comment.friendLastName || 'Unknown',
      message: comment.description || 'commented on your post',
      image: comment.friendImageLink || '/user.svg',
      postImage: comment.activityImageLink || '/Default_pfp.svg',
      time: '1w',
    })),
  ];

  const handleLoadMore = () => {
    if (visibleCount < notifications.length) {
      setVisibleCount((prev) => prev + 10);
    } else {
      // Fetch next pages when local list is fully shown
      if (likesComments.hasNextPage) likesComments.fetchNextPage();
      if (activityLikes.hasNextPage) activityLikes.fetchNextPage();
    }
  };

  const handleShowLess = () => {
    setVisibleCount((prev) => Math.max(10, prev - 10));
  };

  // Loading skeletons
  if (likesComments.isLoading || activityLikes.isLoading) {
    return (
      <div className="flex flex-col gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Skeleton className="h-[50px] w-[50px] rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
            <Skeleton className="h-8 w-20 rounded-3xl" />
          </div>
        ))}
      </div>
    );
  }

  // Error state
  if (likesComments.error || activityLikes.error) {
    return (
      <p className="text-center text-gray-500">Error loading notifications.</p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {notifications.length > 0 ? (
        notifications
          .slice(0, visibleCount)
          .map((item) => (
            <LikesCommentsCard
              key={item.id}
              firstName={item.firstName}
              lastName={item.lastName}
              image={item.image}
              message={item.message}
              time={item.time}
              postImage={item.postImage}
            />
          ))
      ) : (
        <p className="text-center text-gray-500">No notifications found.</p>
      )}

      {/* Pagination Controls */}
      <div className="flex justify-center gap-2 pt-4">
        {(likesComments.hasNextPage ||
          activityLikes.hasNextPage ||
          visibleCount < notifications.length) && (
          <button
            onClick={handleLoadMore}
            disabled={
              likesComments.isFetchingNextPage ||
              activityLikes.isFetchingNextPage
            }
            className="flex items-center gap-1 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 disabled:opacity-50"
          >
            <ChevronDown className="h-4 w-4" />
            {likesComments.isFetchingNextPage ||
            activityLikes.isFetchingNextPage
              ? 'Loading...'
              : 'Load More'}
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
