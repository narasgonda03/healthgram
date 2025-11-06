'use client';
import {
  useAddFollower,
  useDeleteFollower,
} from '@/hooks/likesComments/follower.action';
import { useState } from 'react';
import { UserAvatar } from '@/components/ui/UserAvatar';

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

  return (
    <div className="flex items-center justify-between rounded-lg bg-white p-3 shadow">
      <div className="flex items-center gap-3">
        <UserAvatar
          id={id}
          firstName={firstName}
          lastName={lastName}
          image={image}
          size="h-10 w-10"
          textSize="text-sm"
        />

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
