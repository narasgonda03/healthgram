'use client';
import { ThumbsUp, MessageSquare, Repeat, Send } from 'lucide-react';
import { AutoScrollingimage } from '../AutoScrollingimage';
type ActivityProps = {
  userName: string;
  userAvatar: string;
  time: string;
  message: string;
  Likes: number;
  activityMap?: string[];
  comment: {
    name: string;
    avatar: string;
    message: string;
    timeAgo: string;
  };
};
export const ActivityCard = ({
  userName,
  userAvatar,
  time,
  message,
  Likes,

  activityMap,
  comment,
}: ActivityProps) => {
  return (
    <div className="w-full mt-2 space-y-4 rounded-xl bg-violet-100 p-4 shadow-md">
      <div className="flex items-center space-x-3">
        <img
          src={userAvatar}
          alt={userName}
          className="h-[38px] w-[38px] rounded-full"
        />
        <div>
          <p className="font-semibold hover:text-blue-500">{userName}</p>
          <p className="text-sm text-gray-500">{time}</p>
        </div>
      </div>

      {activityMap && activityMap.length > 0 && (
        <AutoScrollingimage images={activityMap} />
      )}

      <p className="text-base text-gray-900">
        <span className="font-semibold hover:text-blue-500 mr-2">
          {userName}
        </span>
        {message}
      </p>

      <div className="text-sm text-gray-700 flex justify-between items-center">
        <p>{Likes} Likes · 1 comment</p>
      </div>
      <div className="flex justify-around text-sm text-gray-600 ">
        <div className="flex items-center gap-2 hover:text-black cursor-pointer p-2 rounded-md hover:bg-gray-100 transition">
          <ThumbsUp className="h-5 w-5" />
          <span>Like</span>
        </div>
        <div className="flex items-center gap-2 hover:text-black cursor-pointer p-2 rounded-md hover:bg-gray-100 transition">
          <MessageSquare className="h-5 w-5" />
          <span>Comment</span>
        </div>
        <div className="flex items-center gap-2 hover:text-black cursor-pointer p-2 rounded-md hover:bg-gray-100 transition">
          <Repeat className="h-5 w-5" />
          <span>Repost</span>
        </div>
        <div className="flex items-center gap-2 hover:text-black cursor-pointer p-2 rounded-md hover:bg-gray-100 transition">
          <Send className="h-5 w-5" />
          <span>Send</span>
        </div>
      </div>

      <div className="border-t ">
        <div className="flex space-x-3 ">
          <img
            src={comment.avatar}
            alt={comment.name}
            className="h-8 w-8 rounded-full"
          />
          <div>
            <p className="font-medium hover:text-blue-500">{comment.name}</p>
            <p className="text-sm text-gray-700">{comment.message}</p>
            <p className="mt-1 text-xs text-gray-400">{comment.timeAgo}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
