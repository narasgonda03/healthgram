'use client';
import { cn } from '@/lib/utils';
import { ThumbsUp, MessageSquare, Send, Reply } from 'lucide-react';
import { AutoScrollingimage } from '../AutoScrollingimage';
import { useActivityInteractions } from '@/hooks/activity/useActivityInteractions';
import { useComments, useAddComment } from '@/hooks/comments/useComments';
import Link from 'next/link';
import {
  useAddActivityLike,
  useDeleteActivityLike,
} from '@/hooks/activityLikes/useActivityLikes';
import { useState } from 'react';

type ActivityProps = {
  userName: string;
  userAvatar: string;
  id: number;
  title: string;
  date: number;
  locality: string;
  distanceInMetres: number;
  state: string;
  description: string;
  time: number;
  distance: number;
  caloriesBurned: number;
  avgSpeed: number;
  Likes: number;
  steps: number;
  activityMap?: string[];
  comment: {
    name: string;
    avatar: string;
    message: string;
    timeAgo: string;
  };
};

export const ActivityCard = ({
  id,
  userName,
  userAvatar,
  distanceInMetres,
  avgSpeed,
  title,
  distance,
  date,
  locality,
  state,
  time,
  steps,
  caloriesBurned,
  description,
  Likes,
  activityMap,
}: ActivityProps) => {
  const activityId = `${id}`;
  const addLikeMutation = useAddActivityLike();
  const deleteLikeMutation = useDeleteActivityLike();
  const addCommentMutation = useAddComment();
  const [isLoading, setIsLoading] = useState(false);

  const {
    likes,
    liked,
    toggleLike,
    // comments,
    commentInput,
    setCommentInput,
    replyInput,
    setReplyInput,
    replyToId,
    setReplyToId,
    likedComments,
    toggleCommentLike,
    showComments,
    toggleCommentsVisibility,
  } = useActivityInteractions(
    activityId,
    Likes,
    addLikeMutation,
    deleteLikeMutation
  );

  const { data: commentsData, refetch: refetchComments } = useComments({
    activityId: id,
  });

  const activityComments = commentsData?.data || [];
  const commentCount = commentsData?.count || 0;

  // Share activity function
  const shareActivity = async () => {
    const activityUrl = `${window.location.origin}/healthgram/${id}`;
    const shareText = `Check out ${userName}'s activity: ${title}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: `${userName}'s Activity`,
          text: shareText,
          url: activityUrl,
        });
      } else {
        await navigator.clipboard.writeText(`${shareText} ${activityUrl}`);
        alert('Link copied to clipboard!');
      }
    } catch (error: any) {
      console.error('Error sharing:', error);
      if (error.toString().includes('AbortError')) {
        return;
      }
      await navigator.clipboard.writeText(`${shareText} ${activityUrl}`);
      alert('Link copied to clipboard!');
    }
  };

  const addComment = async () => {
    if (commentInput.trim() === '') return;

    setIsLoading(true);
    try {
      await addCommentMutation.mutateAsync({
        activityId: id,
        description: commentInput,
      });
      setCommentInput('');
      refetchComments();
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addReply = async () => {
    if (!replyToId || replyInput.trim() === '') return;

    setIsLoading(true);
    try {
      await addCommentMutation.mutateAsync({
        activityId: id,
        description: replyInput,
        parentId: replyToId,
      });
      setReplyInput('');
      setReplyToId(null);
      refetchComments();
    } catch (error) {
      console.error('Error adding reply:', error);
    } finally {
      setIsLoading(false);
    }
  };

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

          <p className="text-sm text-gray-500">
            {new Date(date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}{' '}
            at {locality}, {state}
          </p>
        </div>
      </div>
      <div className="mx-auto w-full max-w-4xl p-4">
        <Link
          href={{
            pathname: `/healthgram/${id}`,
            query: {
              userName: `${userName}`,
            },
          }}
        >
          <h1 className="mb-1 text-xl font-bold hover:text-blue-500">
            {title}
          </h1>
          <p className="mb-4 text-base text-gray-900">
            {/* <span className="mr-2 font-semibold hover:text-blue-500">
          {userName}
        </span> */}
            {description}
          </p>
          {/* Bottom Section */}
          <div className="flex items-start justify-between border-b pb-3">
            {/* Left stats */}
            <div className="flex space-x-8">
              <div>
                <p className="text-xs text-blue-700">Distance</p>
                <p className="text-lg font-semibold text-blue-700">
                  {Math.round(distance)}
                </p>
              </div>
              <div className="border-l border-blue-700 pl-4">
                <p className="text-xs text-blue-700">Speed</p>
                <p className="text-lg font-semibold text-blue-700">
                  {Math.round(avgSpeed)}
                </p>
              </div>
              <div className="border-l border-blue-700 pl-4">
                <p className="text-xs text-blue-700">Time(min.)</p>
                <p className="text-lg font-semibold text-blue-700">
                  {Math.round(time)}
                </p>
              </div>
              <div className="border-l border-blue-700 pl-4">
                <p className="text-xs text-blue-700">Steps</p>
                <p className="text-lg font-semibold text-blue-700">
                  {Math.round(steps)}
                </p>
              </div>
            </div>

            {/* Achievements
          <div className="flex flex-col items-end">
          <p className="text-sm text-gray-500">Achievements</p>
          <div className="flex items-center space-x-2">
          <Trophy size={20} className="text-gray-700" />
          <span className="text-lg font-semibold">5</span>
          </div>
          </div> */}
          </div>
          <div className="mt-2 space-y-1 text-sm">
            <p>
              <span className="text-xs">Calories Burned :</span>{' '}
              <span className="text-gray-800">
                {' '}
                {Math.round(caloriesBurned)}
              </span>
            </p>
            <p>
              <span className="text-xs">Distance InMetres :</span>{' '}
              <span className="text-gray-800">{distanceInMetres}</span>
            </p>
          </div>
        </Link>
      </div>
      {activityMap && activityMap.length > 0 && (
        <AutoScrollingimage images={activityMap} />
      )}

      {/* <p className="text-base text-gray-900">
        <span className="mr-2 font-semibold hover:text-blue-500">
          {userName}
        </span>
        {message}
      </p> */}

      <div className="flex justify-around gap-6 text-sm text-gray-600">
        <div
          className={cn(
            'flex cursor-pointer items-center gap-2 rounded-md p-2 transition',
            liked && 'text-blue-600'
          )}
          onClick={toggleLike}
        >
          <ThumbsUp className="h-6 w-6 hover:h-7 hover:w-7 hover:transition-transform" />
          <p className="items-center text-xl">{likes}</p>
        </div>

        <div
          className="flex cursor-pointer items-center gap-2 rounded-md p-2 transition"
          onClick={toggleCommentsVisibility}
        >
          <MessageSquare className="h-6 w-6 hover:h-7 hover:w-7 hover:transition-transform" />
          <p className="items-center text-xl">{commentCount}</p>
        </div>

        <div
          className="flex cursor-pointer items-center gap-2 rounded-md p-2 transition"
          onClick={shareActivity}
        >
          <Send className="h-6 w-6 hover:h-7 hover:w-7 hover:transition-transform" />
        </div>
      </div>

      {showComments && (
        <>
          {activityComments.length > 0 && (
            <div className="text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <img
                  src={
                    activityComments[activityComments.length - 1]
                      .friendImageLink
                  }
                  alt={`${activityComments[activityComments.length - 1].friendFirstName} ${activityComments[activityComments.length - 1].friendLastName}`}
                  className="h-[28px] w-[28px] rounded-full"
                />
                <div>
                  <strong>
                    {
                      activityComments[activityComments.length - 1]
                        .friendFirstName
                    }{' '}
                    {
                      activityComments[activityComments.length - 1]
                        .friendLastName
                    }
                  </strong>
                  <p>
                    {activityComments[activityComments.length - 1].description}
                  </p>
                  <span className="text-xs text-gray-500">
                    {activityComments[activityComments.length - 1].createdAt}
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
              disabled={isLoading}
            />
            <button
              onClick={addComment}
              disabled={isLoading}
              className="text-xm rounded-3xl bg-[#3E2ED1] px-4 py-1 text-white disabled:opacity-50"
            >
              {isLoading ? 'Posting...' : 'Post'}
            </button>
          </div>
        </>
      )}

      <div className="border-t pt-2">
        {!showComments ? (
          activityComments.length > 0 && (
            <div className="mb-2 flex space-x-3">
              <img
                src={
                  activityComments[activityComments.length - 1].friendImageLink
                }
                alt="latest-comment"
                className="h-8 w-8 rounded-full"
              />
              <div className="w-full">
                <div className="flex justify-between text-sm">
                  <p className="font-medium hover:text-blue-500">
                    {
                      activityComments[activityComments.length - 1]
                        .friendFirstName
                    }{' '}
                    {
                      activityComments[activityComments.length - 1]
                        .friendLastName
                    }
                  </p>
                  <span className="text-xs text-gray-500">
                    {activityComments[activityComments.length - 1].createdAt}
                  </span>
                </div>
                <p className="text-sm text-gray-700">
                  {activityComments[activityComments.length - 1].description}
                </p>
              </div>
            </div>
          )
        ) : (
          <div className="max-h-60 space-y-4 overflow-y-auto pr-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300">
            {activityComments.map((c: any) => (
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
                      disabled={isLoading}
                    />
                    <button
                      onClick={addReply}
                      disabled={isLoading}
                      className="rounded-xl bg-[#3E2ED1] px-4 py-1 text-xs text-white disabled:opacity-50"
                    >
                      {isLoading ? 'Replying...' : 'Reply'}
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
