'use client';

import { useLikesComments } from '@/hooks/activity/likesComments.action';
import LikesCommentsCard from '../Cards/likesCommentsCard';

export default function LikesCommentsList() {
  const { likesComments } = useLikesComments();

  return (
    <div className="flex flex-col gap-2">
      {likesComments.data &&
      Array.isArray(likesComments.data) &&
      likesComments.data.length > 0 ? (
        likesComments.data.map((item: any) => (
          <LikesCommentsCard
            key={item.id}
            name={`${item.friendFirstName} ${item.friendLastName}`}
            image="/user.svg"
            message={item.description}
            time="1w"
            postImage="Default_pfp.svg"
          />
        ))
      ) : (
        <p>No likes or comments found.</p>
      )}
    </div>
  );
}
