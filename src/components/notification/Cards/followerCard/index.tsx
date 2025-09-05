import {
  useAddFollower,
  useDeleteFollower,
} from '@/hooks/likesComments/follower.action';
import Image from 'next/image';
import { useState } from 'react';

type Props = {
  id: number;
  firstName: string;
  lastName: string;
  image: string;
  createdAt: string;
  isFollowing: boolean;
};

export default function FollowerCard({
  id,
  firstName,
  lastName,
  image,
  createdAt,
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
        <Image
          src={image}
          alt={fullName}
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
        <div className="text-sm">
          <p className="font-semibold">
            {fullName || 'User'}{' '}
            <span className="font-medium text-gray-800">
              started following you.{' '}
            </span>
            <span className="font-medium text-gray-500">{createdAt}</span>
          </p>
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
