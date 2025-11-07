'use client';

import Image from 'next/image';
import { UserAvatar } from '@/components/ui/UserAvatar';

type Props = {
  id: number;
  firstName: string;
  lastName: string;
  image?: string | null;
  message: string;
  time: string;
  postImage?: string;
};

export default function LikesCommentsCard({
  id,
  firstName,
  lastName,
  image,
  message,
  time,
  postImage,
}: Props) {
  const fullName = `${firstName} ${lastName}`.trim();

  return (
    <div className="flex items-center justify-between rounded-lg bg-white p-3 shadow">
      <div className="flex items-center gap-3">
        <UserAvatar
          id={id}
          firstName={firstName}
          lastName={lastName}
          image={image}
          size="h-10 w-10"
          textSize="flex items-center justify-center text-sm font-semibold text-white"
        />

        <div className="text-sm">
          <p className="font-semibold">
            {fullName || 'Unknown'}{' '}
            <span className="font-medium text-gray-800">{message}</span>{' '}
            <span className="font-medium text-gray-500">{time}</span>
          </p>
        </div>
      </div>

      {postImage && !postImage.includes('Default_pfp.svg') && (
        <div className="h-10 w-10 overflow-hidden rounded-md">
          <Image
            src={postImage}
            alt="Post"
            width={40}
            height={40}
            onError={(e) =>
              (e.currentTarget.src =
                'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg')
            }
            className="h-full w-full rounded-md object-cover"
          />
        </div>
      )}
    </div>
  );
}
