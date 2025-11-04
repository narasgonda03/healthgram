'use client';

import { useLikesComments } from '@/hooks/likesComments/likesComments.action';
import { useActivityLikes } from '@/hooks/activityLikes/useActivityLikes';
import LikesCommentsCard from '../Cards/likesCommentsCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function LikesCommentsList() {
  const { likesComments } = useLikesComments();
  const { data: likesData } = useActivityLikes();

  const notifications = [
    ...(likesData?.data || []).map((like: any, index: number) => ({
      id: `like-${like.id || index}`,
      firstName: like.friendFirstName || 'Unknown',
      lastName: like.friendLastName || 'Unknown',
      message: 'liked your post',
      image: like.friendImageLink || '/user.svg',
      postImage: like.activityImageLink || '/Default_pfp.svg',
      time: '1w',
    })),

    ...(likesComments.data?.data || []).map((comment: any, index: number) => ({
      id: `comment-${comment.commentId || index}`,
      firstName: comment.friendFirstName || 'Unknown',
      lastName: comment.friendLastName || 'Unknown',
      message: comment.description || 'commented on your post',
      image: comment.friendImageLink || '/user.svg',
      postImage: comment.activityImageLink || '/Default_pfp.svg',
      time: '1w',
    })),
  ];

  return (
    <div className="flex flex-col gap-2">
      {notifications.length > 0 ? (
        notifications.map((item) => (
          <LikesCommentsCard
            key={item.id}
            firstName={item.firstName}
            lastName={item.lastName}
            image={item.image}
            message={item.message}
            time={item.time}
            postImage={item.postImage}
          />
        ))
      ) : (
        <div className="flex flex-col gap-3">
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
      )}
    </div>
  );
}
