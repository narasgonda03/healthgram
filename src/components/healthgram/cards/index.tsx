'use client';
import { ThumbsUp, MessageSquare, Repeat, Send, Reply } from 'lucide-react';
import { AutoScrollingimage } from '../AutoScrollingimage';
import { useActivityInteractions } from '@/hooks/useActivityInteractions';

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
}: ActivityProps) => {
  const activityId = `${userName}-${time}`;
  const {
    likes,
    liked,
    toggleLike,
    comments,
    commentInput,
    setCommentInput,
    addComment,
    replyInput,
    setReplyInput,
    replyToId,
    setReplyToId,
    addReply,
    likedComments,
    toggleCommentLike,
    showComments,
    toggleCommentsVisibility,
  } = useActivityInteractions(activityId, Likes);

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

      <div className="flex justify-around text-sm gap-6 text-gray-600">
        <div
          className={`flex items-center gap-2 cursor-pointer p-2 rounded-md hover:bg-gray-100 transition ${
            liked ? 'text-blue-600' : ''
          }`}
          onClick={toggleLike}
        >
          <ThumbsUp className="h-7 w-7" />
          <p className="text-xl items-center">{likes}</p>
        </div>

        <div
          className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-100 transition cursor-pointer"
          onClick={toggleCommentsVisibility}
        >
          <MessageSquare className="h-7 w-7" />
          <p className="text-xl items-center">{comments.length}</p>
        </div>

        <div className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-100 transition">
          <Repeat className="h-7 w-7" />
        </div>

        <div className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-100 transition">
          <Send className="h-7 w-7" />
        </div>
      </div>

      {showComments && (
        <>
          {comments.length > 0 && (
            <div className="text-sm text-gray-700">
              <strong>{comments[comments.length - 1].author}:</strong>{' '}
              {comments[comments.length - 1].message}
            </div>
          )}

          <div className="flex gap-2 items-center mt-2">
            <img
              src={userAvatar}
              alt={userName}
              className="h-[34px] w-[34px] rounded-full"
            />
            <input
              type="text"
              className="w-full p-2 text-sm border border-gray-300 rounded-2xl"
              placeholder="Write a comment..."
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
            />
            <button
              onClick={addComment}
              className="bg-[#3E2ED1] text-white px-4 py-1 rounded-3xl text-xm"
            >
              Post
            </button>
          </div>
        </>
      )}

      <div className="border-t pt-2">
        {!showComments ? (
          comments.length > 0 && (
            <div className="flex space-x-3 mb-2">
              <img
                src={userAvatar}
                alt="latest-comment"
                className="h-8 w-8 rounded-full"
              />
              <div className="w-full">
                <div className="flex justify-between text-sm">
                  <p className="font-medium hover:text-blue-500">
                    {comments[comments.length - 1].author}
                  </p>
                  <span className="text-xs text-gray-500">
                    {comments[comments.length - 1].time}
                  </span>
                </div>
                <p className="text-sm text-gray-700">
                  {comments[comments.length - 1].message}
                </p>
              </div>
            </div>
          )
        ) : (
          <div className="max-h-60 overflow-y-auto pr-2 space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
            {comments.map((c, i) => (
              <div key={i} className="flex space-x-3">
                <img
                  src={userAvatar}
                  alt={c.author}
                  className="h-8 w-8 rounded-full"
                />
                <div className="w-full">
                  <div className="flex items-center justify-between text-sm">
                    <p className="font-medium hover:text-blue-500">
                      {c.author}
                    </p>
                    <span className="text-gray-700 text-xs">{c.time}</span>
                  </div>
                  <p className="text-sm text-gray-700">{c.message}</p>

                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-600">
                    <button
                      onClick={() => toggleCommentLike(c.id)}
                      className={`flex items-center gap-1 hover:text-blue-600 ${
                        likedComments[c.id] ? 'text-blue-600' : ''
                      }`}
                    >
                      <ThumbsUp className="h-4 w-4" />
                      <span>Like</span>
                    </button>

                    <button
                      onClick={() => setReplyToId(c.id)}
                      className="flex items-center gap-1 hover:text-blue-500"
                    >
                      <Reply className="h-4 w-4" />
                      <span>Reply</span>
                    </button>
                  </div>

                  {replyToId === c.id && (
                    <div className="mt-2 flex gap-2 items-center">
                      <img
                        src={userAvatar}
                        alt="you"
                        className="h-6 w-6 rounded-full"
                      />
                      <input
                        type="text"
                        value={replyInput}
                        onChange={(e) => setReplyInput(e.target.value)}
                        className="border p-1 px-3 rounded-xl text-sm w-full"
                        placeholder="Write a reply..."
                      />
                      <button
                        onClick={addReply}
                        className="text-white bg-[#3E2ED1] text-xs px-4 py-1 rounded-xl"
                      >
                        Reply
                      </button>
                    </div>
                  )}

                  {c.replies?.map((reply) => (
                    <div key={reply.id} className="flex mt-2 ml-6 space-x-2">
                      <img
                        src={userAvatar}
                        alt="reply"
                        className="h-7 w-7 rounded-full"
                      />
                      <div>
                        <div className="flex justify-between text-sm">
                          <p className="font-medium hover:text-blue-500">
                            {reply.author}
                          </p>
                          <span className="text-xs ml-1 text-gray-500">
                            {reply.time}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{reply.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
