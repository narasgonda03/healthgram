'use client';
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { useUserRecommendations } from '@/hooks/userRecommendation/userRecommendation.action';
import { useUserSearch } from '@/hooks/userRecommendation/userSearch.action';
import { useAddFollower } from '@/hooks/likesComments/follower.action';
import { UserRecommendation } from '@/lib/services/userRecommendation.service';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { gradientSchemes } from '@/lib/utils/gradientSchemes';

export default function SuggestionsList() {
  const [search, setSearch] = useState<string>('');
  const { recommendations } = useUserRecommendations({ page: 1 });
  const { mutate: followUser } = useAddFollower();

  const { searchResults } = useUserSearch(search, { page: 1 });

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
                <Skeleton className="h-12 w-12 rounded-full" />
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

  const recommendationMap = new Map(
    (recommendations.data?.data ?? []).map((u) => [
      u.userId,
      u.mutualFriendsCount,
    ])
  );
  const users: UserRecommendation[] =
    search.trim().length > 0
      ? (searchResults.data?.data?.map((user: any) => {
          const fromRecommendations = recommendationMap.get(user.userId);
          const mutualCount =
            user.mutualFriends !== undefined
              ? user.mutualFriends
              : fromRecommendations !== undefined
                ? fromRecommendations
                : 0;

          return {
            ...user,
            mutualFriendsCount: mutualCount,
          };
        }) ?? [])
      : (recommendations.data?.data?.map((user: any) => ({
          ...user,
          mutualFriendsCount: user.mutualFriendsCount ?? 0,
        })) ?? []);

  const getGradient = (firstName: string, lastName: string) => {
    const index =
      ((firstName?.charCodeAt(0) ?? 0) + (lastName?.charCodeAt(0) ?? 0)) %
      gradientSchemes.length;
    return gradientSchemes[index];
  };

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
        {users.length === 0 ? (
          <p className="text-center text-sm text-gray-500">No users found</p>
        ) : (
          users.map((user) => {
            const initials =
              `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase();
            const gradient = getGradient(user.firstName, user.lastName);

            return (
              <div
                key={user.userId}
                className="mb-[10px] flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Avatar className="h-12 w-12">
                    {user.profileImageLink ? (
                      <AvatarImage
                        src={user.profileImageLink}
                        alt={`${user.firstName} ${user.lastName}`}
                        onError={(e) =>
                          (e.currentTarget.style.display = 'none')
                        }
                      />
                    ) : null}
                    <AvatarFallback
                      className={cn(
                        'flex items-center justify-center text-sm font-semibold text-white',
                        gradient
                      )}
                    >
                      {initials || 'U'}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <Link href={`/healthgram/profile/${user.userId}`}>
                      <p className="text-[14.9px] font-medium leading-[100%] tracking-normal text-gray-800">
                        {user.firstName} {user.lastName}
                      </p>
                    </Link>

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
            );
          })
        )}
      </div>
    </div>
  );
}
