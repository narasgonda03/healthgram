'use client';

import React, { useState } from 'react';
import { Input } from '../../ui/input';
import { useUserRecommendations } from '@/hooks/userRecommendation/userRecommendation.action';
import { useAddFollower } from '@/hooks/likesComments/follower.action';
import { UserRecommendation } from '@/lib/services/userRecommendation.service';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { gradientSchemes } from '@/lib/utils/gradientSchemes';

export default function SuggestionsList() {
  const [search, setSearch] = useState<string>('');
  const { recommendations } = useUserRecommendations({ page: 1 });
  const { mutate: followUser } = useAddFollower();

  if (recommendations.isLoading) {
    return (
      <div className="box-shadow mt-6 rounded-xl bg-white p-4">
        <h3 className="mb-4 text-lg font-semibold text-black">Quick Search</h3>
        <Skeleton className="mb-4 h-10 w-full rounded-3xl" />

        <h3 className="mb-2 text-lg font-semibold text-black">Suggestions</h3>
        <div className="space-y-4">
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
    <div className="box-shadow mt-6 rounded-xl bg-white p-4">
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
          filteredUsers.map((user, index) => {
            const fullName = `${user.firstName} ${user.lastName}`.trim();
            const initials =
              `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase();
            const gradientClass =
              gradientSchemes[index % gradientSchemes.length];

            return (
              <div
                key={user.userId}
                className="mb-[10px] flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Avatar className="h-[50px] w-[50px]">
                    <AvatarImage
                      src={user.profileImageLink || undefined}
                      alt={fullName}
                      onError={(e) => (e.currentTarget.style.display = 'none')}
                    />
                    <AvatarFallback
                      className={`${gradientClass} relative overflow-hidden font-semibold text-white`}
                    >
                      <div className="animate-shine absolute inset-0 translate-x-[-100%] -skew-x-12 transform bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                      <span className="relative z-10 text-base">
                        {initials || 'U'}
                      </span>
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <Link href={`/healthgram/profile/${user.userId}`}>
                      <p className="text-[14.9px] font-medium leading-[100%] tracking-normal text-gray-800">
                        {fullName}
                      </p>
                    </Link>
                    <p className="text-xs text-gray-500">
                      {user.mutualFriendsCount} mutual friends
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => followUser({ friendId: user.userId })}
                  className="text-xm rounded-3xl bg-[#3E2ED1] px-8 py-1 text-white transition hover:bg-[#2d1fb4]"
                >
                  Follow
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
