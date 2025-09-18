'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { useActivityDetails } from '@/hooks/activity/useActivityDetails';
import { useComments } from '@/hooks/comments/useComments';
import { useState } from 'react';
import { useActivityLikesById } from '@/hooks/activityLikes/useActivityLikes';

export default function ActivityCardDetail() {
  const params = useParams();
  const searchParams = useSearchParams();

  // Extract ID safely
  let activityDetailId: string | undefined;
  if (params?.activityDetailId) {
    activityDetailId = Array.isArray(params.activityDetailId)
      ? params.activityDetailId[0]
      : params.activityDetailId;
  }

  // Read from query params
  const userName = searchParams.get('userName') || 'Unknown User';

  const {
    data: activityData,
    isLoading,
    error,
  } = useActivityDetails(activityDetailId);
  const { data: commentsData } = useComments({
    activityId: parseInt(activityDetailId || '0'),
  });

  // Custom query for activity likes using the specific endpoint
  const { data: likesData } = useActivityLikesById(activityDetailId || '');

  const [showComments, setShowComments] = useState(false);
  const [showLikes, setShowLikes] = useState(false);

  const parseApiDate = (dateString: string): Date => {
    const [datePart, timePart] = dateString.split(' ');
    const [day, month, year] = datePart.split('-').map(Number);
    const [hours, minutes] = timePart.split(':').map(Number);
    return new Date(Date.UTC(year, month - 1, day, hours, minutes));
  };

  const formatDateTime = (dateString: string): string => {
    try {
      const date = parseApiDate(dateString);
      return date.toLocaleString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
    } catch (error) {
      console.error('Error formatting date:', error);
      return dateString;
    }
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {String(error)}</div>;
  if (!activityData?.data) return <div>No data found</div>;

  const {
    title,
    description,
    date,
    startTime,
    endTime,
    distance,
    durationInMinutes,
    avgSpeed,
    caloriesBurned,
    visibilityType,
    steps,
    state,
    locality,
    country,
    imageLink,
    activityCategory,
  } = activityData.data;

  const comments = commentsData?.data || [];
  const likes = likesData?.data || [];

  return (
    <div className="w-full max-w-4xl rounded-lg border bg-white p-2 shadow-sm md:p-4">
      {/* Header */}
      <div className="flex items-start">
        <img
          src={
            imageLink ||
            'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg'
          }
          onError={(e) =>
            (e.currentTarget.src =
              'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg')
          }
          alt={title}
          width={80}
          height={80}
          className="h-20 w-20 rounded-full object-cover"
        />

        <div className="ml-6 flex flex-1 flex-col">
          <div className="flex items-center justify-between">
            <p className="text-base font-semibold">{userName}</p>
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 shadow-sm">
              {visibilityType.charAt(0).toUpperCase() + visibilityType.slice(1)}
            </span>
          </div>

          <p className="mt-1 text-xs text-gray-600">
            {startTime} - {endTime} on {date} · {locality}, {state}, {country}
          </p>

          <h2 className="mt-1 text-lg font-semibold">
            {activityCategory?.title} – {title}
          </h2>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col items-center md:items-start">
        <p className="mt-3 text-lg font-medium">{description}</p>
      </div>

      {/* Stats */}
      <div className="mt-4 flex flex-col gap-6 md:flex-row">
        <div className="grid flex-1 grid-cols-2 gap-4 text-center sm:grid-cols-3 md:text-left">
          <div>
            <p className="text-sm text-gray-500">Distance</p>
            <p className="text-xl font-semibold">
              {distance.toFixed(2)} <span className="text-sm">km</span>
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Duration</p>
            <p className="text-xl font-semibold">{durationInMinutes} min</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Steps</p>
            <p className="text-xl font-semibold">{Math.round(steps)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Avg Speed</p>
            <p className="text-xl font-semibold">
              {avgSpeed} <span className="text-sm">km/h</span>
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Calories Burned</p>
            <p className="text-xl font-semibold">
              {Math.round(caloriesBurned)} <span className="text-sm">cal</span>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t pt-3 text-sm text-gray-600">
        <a href="#" className="text-blue-600 hover:underline">
          Healthgram App
        </a>
        <div className="flex items-center gap-6">
          {/* Likes button */}
          <button
            className={`relative flex items-center gap-1 hover:text-blue-500 ${
              showLikes ? 'text-blue-500' : ''
            }`}
            onClick={() => {
              setShowLikes(!showLikes);
              if (!showLikes && showComments) setShowComments(false);
            }}
          >
            <span className="text-xl">👍</span>
            <span className="text-sm">{likes.length}</span>
            {showLikes && (
              <span className="absolute -bottom-1 left-1/2 h-0.5 w-10 -translate-x-1/2 rounded-full bg-blue-500"></span>
            )}
          </button>

          {/* Comments button */}
          <button
            className={`relative flex items-center gap-1 hover:text-blue-500 ${
              showComments ? 'text-blue-500' : ''
            }`}
            onClick={() => {
              setShowComments(!showComments);
              if (!showComments && showLikes) setShowLikes(false);
            }}
          >
            <span className="text-xl">💬</span>
            <span className="text-sm">{comments.length}</span>
            {showComments && (
              <span className="absolute -bottom-1 left-1/2 h-0.5 w-10 -translate-x-1/2 rounded-full bg-blue-500"></span>
            )}
          </button>
        </div>
      </div>

      {/* Likes Section */}
      {showLikes && (
        <div className="mt-4 border-t pt-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold">Likes ({likes.length})</h3>
          </div>
          <div className="space-y-3">
            {likes.length > 0 ? (
              likes.map((like: any) => (
                <div key={like.id} className="flex items-center space-x-3">
                  <img
                    src={
                      like.friendImageLink ||
                      'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg'
                    }
                    onError={(e) =>
                      (e.currentTarget.src =
                        'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg')
                    }
                    alt={`${like.friendFirstName} ${like.friendLastName}`}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium">
                      {like.friendFirstName} {like.friendLastName}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-4 text-center text-gray-500">No likes yet</p>
            )}
          </div>
        </div>
      )}

      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 border-t pt-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold">Comments ({comments.length})</h3>
          </div>
          <div className="space-y-4">
            {comments.length > 0 ? (
              comments.map((comment: any) => (
                <div key={comment.id} className="flex space-x-3">
                  <img
                    src={
                      comment.friendImageLink ||
                      'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg'
                    }
                    onError={(e) =>
                      (e.currentTarget.src =
                        'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg')
                    }
                    alt={`${comment.friendFirstName} ${comment.friendLastName}`}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="font-medium">
                        {comment.friendFirstName} {comment.friendLastName}
                      </p>
                      <span className="text-xs text-gray-500">
                        {formatDateTime(comment.createdAt)}
                      </span>
                    </div>
                    <p className="mt-1 text-gray-700">{comment.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-4 text-center text-gray-500">No comments yet</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
