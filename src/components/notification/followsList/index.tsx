'use client';
import React from 'react';
import { useFollowers } from '@/hooks/likesComments/follower.action';
import FollowerCard from '../Cards/followerCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function FollowsList() {
  const { followers } = useFollowers();
  console.log(followers.data, 'data');

  return (
    <div className="flex flex-col gap-2">
      {followers?.data &&
      Array.isArray(followers.data.data) &&
      followers.data.data.length > 0 ? (
        followers.data.data.map((follower: any) => (
          <FollowerCard
            key={follower.id}
            id={follower.friendId}
            firstName={follower.friendFirstName || 'Unknown'}
            lastName={follower.friendLastName || 'Unknown'}
            image="/user.svg"
            createdAt={follower.createdAt}
            isFollowing={follower.isFollowing ?? true}
          />
        ))
      ) : (
        <div className="flex flex-col gap-3">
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
      )}
    </div>
  );
}
