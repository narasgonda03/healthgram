'use client';

import {
  useAddFollower,
  useDeleteFollower,
} from '@/hooks/likesComments/follower.action';
import { useState, useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { gradientSchemes } from '@/lib/utils/gradientSchemes';

type Props = {
  id: number;
  firstName: string;
  lastName: string;
  image?: string | null;
  isFollowing: boolean;
};

export default function FollowerCard({
  id,
  firstName,
  lastName,
  image,
  isFollowing,
}: Props) {
  const fullName = `${firstName} ${lastName}`.trim();
  const initials =
    `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();

  const [following, setFollowing] = useState(isFollowing);
  const [imgError, setImgError] = useState(false);

  const { mutate: addFollower } = useAddFollower();
  const { mutate: deleteFollower } = useDeleteFollower();

  const gradientClass = useMemo(
    () => gradientSchemes[id % gradientSchemes.length],
    [id]
  );

  const handleFollowToggle = () => {
    if (following) {
      deleteFollower(id, { onSuccess: () => setFollowing(false) });
    } else {
      addFollower({ friendId: id }, { onSuccess: () => setFollowing(true) });
    }
  };

  return (
    <div className="flex items-center justify-between rounded-lg bg-white p-3 shadow transition hover:shadow-md">
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          <AvatarImage
            src={!imgError && image ? image : undefined}
            alt={fullName}
            onError={() => setImgError(true)}
            className={imgError || !image ? 'hidden' : ''}
          />
          <AvatarFallback
            className={`${gradientClass} relative overflow-hidden font-semibold text-white`}
          >
            {/* Subtle shine effect for dynamic look */}
            <div className="animate-shine absolute inset-0 translate-x-[-100%] -skew-x-12 transform bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            <span className="relative z-10 text-sm">{initials || 'U'}</span>
          </AvatarFallback>
        </Avatar>

        <div className="text-sm text-gray-800">
          <p className="font-semibold">{fullName || 'User'}</p>
        </div>
      </div>

      <button
        onClick={handleFollowToggle}
        className={`rounded-full px-4 py-1 text-sm font-medium text-white transition-colors ${
          following
            ? 'bg-blue-700 hover:bg-blue-800'
            : 'bg-blue-500 hover:bg-blue-600'
        }`}
      >
        {following ? 'Unfollow' : 'Follow'}
      </button>
    </div>
  );
}
