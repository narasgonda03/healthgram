'use client';
import React, { useState } from 'react';
import { Input } from '../../ui/input';
import { useUserRecommendations } from '@/hooks/userRecommendation/userRecommendation.action';
import { useAddFollower } from '@/hooks/likesComments/follower.action';
import { UserRecommendation } from '@/lib/services/userRecommendation.service';

export default function SuggestionsList() {
  const [search, setSearch] = useState<string>('');

  const { recommendations } = useUserRecommendations({ page: 1 });
  const { mutate: followUser } = useAddFollower();

  if (recommendations.isLoading) {
    return (
      <div className="rounded-xl bg-violet-100 p-4 shadow">
        <p>Loading suggestions...</p>
      </div>
    );
  }

  if (recommendations.isError) {
    return (
      <div className="rounded-xl bg-violet-100 p-4 shadow">
        <p>Failed to load suggestions</p>
      </div>
    );
  }

  const users: UserRecommendation[] = recommendations.data?.data ?? [];

  const filteredUsers = users.filter((user) =>
    `${user.firstName} ${user.lastName}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="mt-6 rounded-xl bg-violet-100 p-4 shadow">
      <h3 className="mb-4 text-lg font-semibold text-black">Quick Search</h3>
      <Input
        className="text-xm mb-4 w-full rounded-3xl border p-2"
        type="text"
        placeholder="Type Here To Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <h3 className="mb-2 text-lg font-semibold text-black">Suggestions</h3>

      <div className="max-h-72 overflow-y-auto pr-2 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-400">
        {filteredUsers.length === 0 ? (
          <p className="text-center text-sm text-gray-500">No users found</p>
        ) : (
          filteredUsers.map((user) => (
            <div
              key={user.userId}
              className="mb-[10px] flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <img
                  src={
                    user.profileImageLink ||
                    'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg'
                  }
                  onError={(e) =>
                    (e.currentTarget.src =
                      'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg')
                  }
                  className="h-[50px] w-[50px] rounded-full object-cover"
                  alt={`${user.firstName} ${user.lastName}`}
                />
                <div>
                  <p className="text-[14.9px] font-medium leading-[100%] tracking-normal text-gray-800">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {user.mutualFriendsCount} mutual friends
                  </p>
                </div>
              </div>

              <button
                onClick={() => followUser({ friendId: user.userId })}
                className="text-xm rounded-3xl bg-[#3E2ED1] px-8 py-1 text-white"
              >
                Follow
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
