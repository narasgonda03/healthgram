'use client';

import {
  useAddFollower,
  useDeleteFollower,
} from '@/hooks/likesComments/follower.action';
import { useState, useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type Props = {
  id: number;
  firstName: string;
  lastName: string;
  image?: string | null;
  isFollowing: boolean;
};

// Expanded color palette with beautiful gradients
const gradientSchemes = [
  'bg-gradient-to-br from-purple-500 to-pink-500',
  'bg-gradient-to-br from-blue-500 to-teal-400',
  'bg-gradient-to-br from-orange-400 to-red-500',
  'bg-gradient-to-br from-green-400 to-cyan-500',
  'bg-gradient-to-br from-indigo-500 to-purple-600',
  'bg-gradient-to-br from-rose-400 to-orange-300',
  'bg-gradient-to-br from-sky-400 to-blue-600',
  'bg-gradient-to-br from-emerald-400 to-cyan-400',
];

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

  // stable gradient from id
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
    <div className="flex items-center justify-between rounded-lg bg-white p-3 shadow">
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          {/* Always keep both Image and Fallback mounted */}
          <AvatarImage
            src={!imgError && image ? image : undefined}
            alt={fullName}
            onError={() => setImgError(true)}
            className={imgError || !image ? 'hidden' : ''}
          />
          <AvatarFallback
            className={`${gradientClass} relative overflow-hidden font-bold text-white`}
          >
            {/* Shine effect */}
            <div className="animate-shine absolute inset-0 translate-x-[-100%] -skew-x-12 transform bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <span className="relative z-10 drop-shadow-sm">
              {initials || 'U'}
            </span>
          </AvatarFallback>
        </Avatar>

        <div className="text-sm">
          <p className="font-semibold">{fullName || 'User'}</p>
        </div>
      </div>

      <button
        onClick={handleFollowToggle}
        className={`rounded-full px-4 py-1 text-sm text-white ${
          following ? 'bg-blue-700' : 'bg-[#4d4ee2]'
        }`}
      >
        {following ? 'Unfollow' : 'Follow'}
      </button>
    </div>
  );
}
