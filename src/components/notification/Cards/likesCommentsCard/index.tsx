'use client';

import Image from 'next/image';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { gradientSchemes } from '@/lib/utils/gradientSchemes';
import { useMemo } from 'react';

type Props = {
  firstName: string;
  lastName: string;
  image?: string | null;
  message: string;
  time: string;
  postImage?: string;
};

export default function LikesCommentsCard({
  firstName,
  lastName,
  image,
  message,
  time,
  postImage,
}: Props) {
  const fullName = `${firstName} ${lastName}`.trim();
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
