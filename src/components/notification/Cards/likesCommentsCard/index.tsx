'use client';

import Image from 'next/image';
import { useState, useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { gradientSchemes } from '@/lib/utils/gradientSchemes';

type Props = {
  firstName: string;
  lastName: string;
  image?: string | null;
  message: string;
  time: string;
  postImage?: string;
  id?: number; // optional to vary gradient based on user id
};

export default function LikesCommentsCard({
  firstName,
  lastName,
  image,
  message,
  time,
  postImage,
  id = 0,
}: Props) {
  const fullName = `${firstName} ${lastName}`.trim();
  const initials =
    `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase() || 'U';
  const [imgError, setImgError] = useState(false);

  // Generate gradient based on id (to make each user have a unique tone)
  const gradientClass = useMemo(
    () => gradientSchemes[id % gradientSchemes.length],
    [id]
  );

  return (
    <div className="flex items-center justify-between rounded-lg bg-white p-3 shadow transition hover:shadow-md">
      <div className="flex items-center gap-3">
        {/* Profile Image or Fallback */}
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
            {/* Shine animation overlay */}
            <div className="animate-shine absolute inset-0 translate-x-[-100%] -skew-x-12 transform bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            <span className="relative z-10 text-sm">{initials}</span>
          </AvatarFallback>
        </Avatar>

        {/* Message Section */}
        <div className="text-sm">
          <p className="font-semibold text-gray-800">
            {fullName || 'Unknown'}{' '}
            <span className="font-medium text-gray-700">{message}</span>{' '}
            <span className="text-xs text-gray-500">{time}</span>
          </p>
        </div>
      </div>

      {/* Post Thumbnail (if available) */}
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
