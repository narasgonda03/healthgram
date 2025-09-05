'use client';

import { useLikesComments } from '@/hooks/likesComments/likesComments.action';
import { useActivityLikes } from '@/hooks/activityLikes/useActivityLikes';
import LikesCommentsCard from '../Cards/likesCommentsCard';

export default function LikesCommentsList() {
  const { likesComments } = useLikesComments();
  const { data: likesData } = useActivityLikes();

  const notifications = [
    ...(likesData?.data || []).map((like: any) => ({
      id: `like-${like.id}`,
      firstName: like.friendFirstName || 'Unknown',
      lastName: like.friendLastName || 'Unknown',
      message: 'liked your post',
      image: like.friendImageLink || '/user.svg',
      postImage: like.activityImageLink || '/Default_pfp.svg',
      time: '1w',
    })),

    ...(likesComments.data?.data || []).map((comment: any) => ({
      id: `comment-${comment.commentId}`,
      firstName: comment.friendFirstName || 'Unknown',
      lastName: comment.friendLastName || 'Unknown',
      message: comment.description,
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
        <p>No likes or comments found.</p>
      )}
    </div>
  );
}
