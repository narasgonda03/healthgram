import { ThumbsUp, MessageSquare } from 'lucide-react';

type ActivityProps = {
  userName: string;
  userAvatar: string;
  time: string;
  calories: number;
  avgHR: number;
  kudos: number;
  image?: string;
  title: string;
  activityMap?: string;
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
  calories,
  avgHR,
  kudos,
  image,
  title,
  activityMap,
  comment,
}: ActivityProps) => {
  return (
    <div className="mx-auto mt-4 w-full max-w-xl space-y-4 rounded-xl bg-white p-6 shadow-md">
      <div className="flex items-center space-x-3">
        <img
          src={userAvatar}
          alt={userName}
          className="h-14 w-14 rounded-full"
        />
        <div>
          <p className="font-semibold hover:text-blue-500">{userName}</p>
          <p className="text-sm text-gray-500">{time}</p>
        </div>
      </div>

      {image && (
        <div className="flex items-center gap-2">
          <img src={image} alt="activity" className="h-16 w-16 object-cover" />
          <p className="text-xl font-semibold hover:text-blue-500">{title}</p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4 text-center text-sm">
        <div>
          <p className="font-medium">Time</p>
          <p className="text-gray-700">1h 0m</p>
        </div>
        <div>
          <p className="font-medium">Cal</p>
          <p className="text-gray-700">{calories} Cal</p>
        </div>
        <div>
          <p className="font-medium">Avg HR</p>
          <p className="text-gray-700">{avgHR} bpm</p>
        </div>
      </div>

      {activityMap && (
        <img
          src={activityMap}
          alt="Activity Map"
          className="max-h-[300px] w-full rounded-lg border object-cover"
        />
      )}

      <div className="text-sl flex items-center justify-between text-black">
        <p>{kudos} kudos · 1 comment</p>
        <div className="flex space-x-2">
          <ThumbsUp className="h-6 w-6" />
          <MessageSquare className="h-6 w-6" />
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="flex space-x-3">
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
