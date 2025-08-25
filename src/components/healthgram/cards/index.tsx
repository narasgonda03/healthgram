'use client';
import { cn } from '@/lib/utils';
import { ThumbsUp, MessageSquare, Repeat, Send, Reply } from 'lucide-react';
import { AutoScrollingimage } from '../AutoScrollingimage';
import { useActivityInteractions } from '@/hooks/activity/useActivityInteractions';
import { useComments } from '@/hooks/comments/useComments';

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

  const { data: comment } = useComments();
  console.log('Comments:', comment);
  return (
    <div className="mt-2 w-full space-y-4 rounded-xl bg-violet-100 p-4 shadow-md">
      <div className="flex items-center space-x-3">
        <img
          src={
            userAvatar ||
            'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg'
          }
          onError={(e) =>
            (e.currentTarget.src =
              'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg')
          }
          alt={userName}
          className="h-[38px] w-[38px] rounded-full bg-cover"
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
        <span className="mr-2 font-semibold hover:text-blue-500">
          {userName}
        </span>
        {message}
      </p>

      <div className="flex justify-around gap-6 text-sm text-gray-600">
        <div
          className={cn(
            'flex cursor-pointer items-center gap-2 rounded-md p-2 transition hover:bg-gray-100',
            liked && 'text-blue-600'
          )}
          onClick={toggleLike}
        >
          <ThumbsUp className="h-7 w-7" />
          <p className="items-center text-xl">{likes}</p>
        </div>

        <div
          className="flex cursor-pointer items-center gap-2 rounded-md p-2 transition hover:bg-gray-100"
          onClick={toggleCommentsVisibility}
        >
          <MessageSquare className="h-7 w-7" />
          <p className="items-center text-xl">{comments.length}</p>
        </div>

        <div className="flex items-center gap-2 rounded-md p-2 transition hover:bg-gray-100">
          <Repeat className="h-7 w-7" />
        </div>

        <div className="flex items-center gap-2 rounded-md p-2 transition hover:bg-gray-100">
          <Send className="h-7 w-7" />
        </div>
      </div>

      {showComments && (
        <>
          {comments.length > 0 && (
            <div className="text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <img
                  src={comments[comments.length - 1].friendImageLink}
                  alt={`${comments[comments.length - 1].friendFirstName} ${comments[comments.length - 1].friendLastName}`}
                  className="h-[28px] w-[28px] rounded-full"
                />
                <div>
                  <strong>
                    {comments[comments.length - 1].friendFirstName}{' '}
                    {comments[comments.length - 1].friendLastName}
                  </strong>
                  <p>{comments[comments.length - 1].description}</p>
                  <span className="text-xs text-gray-500">
                    {comments[comments.length - 1].createdAt}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-2 flex items-center gap-2">
            <img
              src={userAvatar}
              alt={userName}
              className="h-[34px] w-[34px] rounded-full"
            />
            <input
              type="text"
              className="w-full rounded-2xl border border-gray-300 p-2 text-sm"
              placeholder="Write a comment..."
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
            />
            <button
              onClick={addComment}
              className="text-xm rounded-3xl bg-[#3E2ED1] px-4 py-1 text-white"
            >
              Post
            </button>
          </div>
        </>
      )}

      <div className="border-t pt-2">
        {!showComments ? (
          comment &&
          comment.length > 0 && (
            <div className="mb-2 flex space-x-3">
              <img
                src={comment[comment.length - 1].friendImageLink}
                alt="latest-comment"
                className="h-8 w-8 rounded-full"
              />
              <div className="w-full">
                <div className="flex justify-between text-sm">
                  <p className="font-medium hover:text-blue-500">
                    {comment[comment.length - 1].friendFirstName}{' '}
                    {comment[comment.length - 1].friendLastName}
                  </p>
                  <span className="text-xs text-gray-500">
                    {comment[comment.length - 1].createdAt}
                  </span>
                </div>
                <p className="text-sm text-gray-700">
                  {comment[comment.length - 1].description}
                </p>
              </div>
            </div>
          )
        ) : (
          <div className="max-h-60 space-y-4 overflow-y-auto pr-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300">
            {comment?.map((c: any) => (
              <div key={c.id} className="flex space-x-3">
                <img
                  src={c.friendImageLink}
                  alt={c.friendFirstName}
                  className="h-8 w-8 rounded-full"
                />
                <div className="w-full">
                  <div className="flex items-center justify-between text-sm">
                    <p className="font-medium hover:text-blue-500">
                      {c.friendFirstName} {c.friendLastName}
                    </p>
                    <span className="text-xs text-gray-700">{c.createdAt}</span>
                  </div>
                  <p className="text-sm text-gray-700">{c.description}</p>

                  <div className="flex w-0 items-center gap-4 p-2 text-xs text-gray-600">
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
                      className="flex items-center gap-2 hover:text-blue-500"
                    >
                      <Reply className="h-4 w-4" />
                      <span>Reply</span>
                    </button>
                  </div>
                </div>
                {replyToId === c.id && (
                  <div className="mt-2 flex items-center gap-2">
                    <img
                      src={userAvatar}
                      alt="you"
                      className="h-6 w-6 rounded-full"
                    />
                    <input
                      type="text"
                      value={replyInput}
                      onChange={(e) => setReplyInput(e.target.value)}
                      className="w-full rounded-xl border p-1 px-3 text-sm"
                      placeholder="Write a reply..."
                    />
                    <button
                      onClick={addReply}
                      className="rounded-xl bg-[#3E2ED1] px-4 py-1 text-xs text-white"
                    >
                      Reply
                    </button>
                  </div>
                )}
                {c.replies?.map((reply: any) => (
                  <div key={reply.id} className="ml-6 mt-2 flex space-x-2">
                    <img
                      src={userAvatar}
                      alt="reply"
                      className="h-7 w-7 rounded-full"
                    />
                    <div>
                      <div className="flex justify-between text-sm">
                        <p className="font-medium hover:text-blue-500">
                          {reply.friendFirstName} {reply.friendLastName}
                        </p>
                        <span className="ml-1 text-xs text-gray-500">
                          {reply.createdAt}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">
                        {reply.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
