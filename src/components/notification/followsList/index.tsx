'use client';
import React from 'react';
import { useFollowers } from '@/hooks/likesComments/follower.action';
import FollowerCard from '../Cards/followerCard';

export default function FollowsList() {
  const { followers } = useFollowers();
  console.log(followers.data, 'data');
  //   if (isLoading) return <p>Loading followers...</p>;
  //   if (isError) return <p>Error loading followers.</p>;

  return (
    <div className="flex flex-col gap-2">
      {followers.data &&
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
        <p>No followers found.</p>
      )}
    </div>
  );
}
