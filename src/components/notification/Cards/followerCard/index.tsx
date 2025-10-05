'use client';
import {
  useAddFollower,
  useDeleteFollower,
} from '@/hooks/likesComments/follower.action';
import { useState, useMemo } from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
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
  const [following, setFollowing] = useState(isFollowing);

  const { mutate: addFollower } = useAddFollower();
  const { mutate: deleteFollower } = useDeleteFollower();

  const handleFollowToggle = () => {
    if (following) {
      deleteFollower(id, {
        onSuccess: () => setFollowing(false),
      });
    } else {
      addFollower(
        { friendId: id },
        {
          onSuccess: () => setFollowing(true),
        }
      );
    }
  };

  const initials =
    `${firstName?.[0] ?? ''}${lastName?.[0] ?? ''}`.toUpperCase();
  const gradient = useMemo(() => {
    const index =
      ((firstName?.charCodeAt(0) ?? 0) + (lastName?.charCodeAt(0) ?? 0)) %
      gradientSchemes.length;
    return gradientSchemes[index];
  }, [firstName, lastName]);

  return (
    <div className="flex items-center justify-between rounded-lg bg-white p-3 shadow">
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          {image ? (
            <AvatarImage
              src={image}
              alt={fullName || 'User'}
              onError={(e) => (e.currentTarget.style.display = 'none')}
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
