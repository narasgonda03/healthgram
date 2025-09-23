'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { useActivityDetails } from '@/hooks/activity/useActivityDetails';
import {
  useComments,
  useAddComment,
  useUpdateComment,
  useDeleteComment,
} from '@/hooks/comments/useComments';
import { useState } from 'react';
import { useActivityLikesById } from '@/hooks/activityLikes/useActivityLikes';
import {
  ThumbsUp,
  MessageSquare,
  Send,
  Edit,
  Trash2,
  MoreVertical,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { useUserProfile } from '@/hooks/profile/userProfile.action';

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
  const {
    data: commentsData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch: refetchComments,
  } = useComments({
    activityId: parseInt(activityDetailId || '0'),
  });
  const addCommentMutation = useAddComment();
  const updateCommentMutation = useUpdateComment();
  const deleteCommentMutation = useDeleteComment();

  // Custom query for activity likes using the specific endpoint
  const { data: likesData } = useActivityLikesById(activityDetailId || '');

  // Show comments by default
  const [showComments, setShowComments] = useState(true);
  const [showLikes, setShowLikes] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editInput, setEditInput] = useState('');
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [isCommentLoading, setIsCommentLoading] = useState(false);
  // State for pagination
  const [commentsToShow, setCommentsToShow] = useState(10);

  const { profile } = useUserProfile();
  const userProfile = profile?.data;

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

  // Share activity function
  const shareActivity = async () => {
    if (!activityDetailId) return;

    const activityUrl = `${window.location.origin}/healthgram/${activityDetailId}?userName=${encodeURIComponent(userName)}`;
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

      if (!error.toString().includes('AbortError')) {
        await navigator.clipboard.writeText(`${shareText} ${activityUrl}`);
        alert('Link copied to clipboard!');
      }
    }
  };

  // Add a new comment
  const addComment = async () => {
    if (commentInput.trim() === '' || !activityDetailId) return;

    setIsCommentLoading(true);
    try {
      await addCommentMutation.mutateAsync({
        activityId: parseInt(activityDetailId),
        description: commentInput,
      });
      setCommentInput('');
      refetchComments();
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setIsCommentLoading(false);
    }
  };

  // Handle deleting a comment
  const handleDeleteComment = async (commentId: number) => {
    try {
      await deleteCommentMutation.mutateAsync(commentId);
      refetchComments();
      setMenuOpenId(null); // Close menu after deletion
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  // Start editing a comment
  const handleEditComment = (commentId: number, currentText: string) => {
    setEditingCommentId(commentId);
    setEditInput(currentText);
    setMenuOpenId(null); // Close menu when starting to edit
  };

  // Update a comment
  const handleUpdateComment = async (commentId: number) => {
    if (editInput.trim() === '') return;

    setIsCommentLoading(true);
    try {
      await updateCommentMutation.mutateAsync({
        id: commentId,
        description: editInput,
      });
      setEditingCommentId(null);
      setEditInput('');
      refetchComments();
    } catch (error) {
      console.error('Error updating comment:', error);
    } finally {
      setIsCommentLoading(false);
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingCommentId(null);
    setEditInput('');
  };

  // Toggle menu for comment options
  const toggleMenu = (commentId: string) => {
    setMenuOpenId(menuOpenId === commentId ? null : commentId);
  };

  // Check if current user is the owner of a comment
  const isCommentOwner = (comment: any) => {
    if (!userProfile) return false;

    return (
      userProfile.username ===
        comment.friendFirstName?.toLowerCase() +
          comment.friendLastName?.toLowerCase() ||
      (userProfile.firstName === comment.friendFirstName &&
        userProfile.lastName === comment.friendLastName)
    );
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

  const likes = likesData?.data || [];
  const totalCommentCount = commentsData?.pages[0]?.count || 0;

  const allComments = commentsData?.pages.flatMap((page) => page.data) || [];

  // Update your displayed comments logic
  const displayedComments = allComments.slice(0, commentsToShow);
  const canShowLess = commentsToShow > 10;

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
            <ThumbsUp className="h-5 w-5" />
            <span className="text-sm">{likes.length}</span>
            {showLikes && (
              <span className="absolute -bottom-2 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-blue-500"></span>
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
            <MessageSquare className="h-5 w-5" />
            <span className="text-sm">{totalCommentCount}</span>
            {showComments && (
              <span className="absolute -bottom-2 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-blue-500"></span>
            )}
          </button>
          <button
            className="flex items-center gap-1 hover:text-blue-500"
            onClick={shareActivity}
          >
            {' '}
            <Send className="h-5 w-5" />{' '}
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
            <h3 className="font-semibold">Comments ({totalCommentCount})</h3>
          </div>

          {/* Add Comment Input */}
          <div className="mb-4 flex items-center gap-2">
            <img
              src={
                userProfile?.profileImageUrl ||
                'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg'
              }
              onError={(e) =>
                (e.currentTarget.src =
                  'https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg')
              }
              alt="Your profile"
              className="h-8 w-8 rounded-full"
            />
            <input
              type="text"
              className="flex-1 rounded-2xl border border-gray-300 p-2 text-sm"
              placeholder="Write a comment..."
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              disabled={isCommentLoading}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addComment();
              }}
            />
            <button
              onClick={addComment}
              disabled={isCommentLoading || commentInput.trim() === ''}
              className="rounded-3xl bg-[#3E2ED1] px-4 py-1 text-sm text-white disabled:opacity-50"
            >
              {isCommentLoading ? 'Posting...' : 'Post'}
            </button>
          </div>

          {/* Render Comments */}
          <div className="space-y-4">
            {displayedComments.length > 0 ? (
              displayedComments.map((comment: any) => (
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
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">
                          {comment.friendFirstName} {comment.friendLastName}
                        </p>

                        {/* Comment options menu for owner */}
                        {isCommentOwner(comment) && (
                          <div className="relative">
                            <button
                              onClick={() => toggleMenu(`menu-${comment.id}`)}
                              className="p-1 text-gray-500 hover:text-gray-700"
                            >
                              <MoreVertical className="h-4 w-4" />
                            </button>

                            {menuOpenId === `menu-${comment.id}` && (
                              <div className="absolute right-0 z-10 w-28 rounded-md border bg-white shadow-md">
                                <button
                                  onClick={() =>
                                    handleEditComment(
                                      comment.id,
                                      comment.description
                                    )
                                  }
                                  className="flex w-full items-center px-3 py-2 text-left text-sm text-gray-600 hover:bg-gray-100"
                                >
                                  <Edit className="mr-1 h-3 w-3" /> Edit
                                </button>
                                <button
                                  onClick={() =>
                                    handleDeleteComment(comment.id)
                                  }
                                  className="flex w-full items-center px-3 py-2 text-left text-sm text-red-600 hover:bg-gray-100"
                                >
                                  <Trash2 className="mr-1 h-3 w-3" /> Delete
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <span className="text-xs text-gray-500">
                        {formatDateTime(comment.createdAt)}
                      </span>
                    </div>

                    {editingCommentId === comment.id ? (
                      <div className="mt-2">
                        <input
                          type="text"
                          value={editInput}
                          onChange={(e) => setEditInput(e.target.value)}
                          className="w-full rounded-xl border p-2 text-sm"
                          disabled={isCommentLoading}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter')
                              handleUpdateComment(comment.id);
                            if (e.key === 'Escape') cancelEdit();
                          }}
                        />
                        <div className="mt-2 flex gap-2">
                          <button
                            onClick={() => handleUpdateComment(comment.id)}
                            disabled={isCommentLoading}
                            className="rounded-xl bg-[#3E2ED1] px-3 py-1 text-xs text-white disabled:opacity-50"
                          >
                            {isCommentLoading ? 'Updating...' : 'Update'}
                          </button>
                          <button
                            onClick={cancelEdit}
                            disabled={isCommentLoading}
                            className="rounded-xl bg-gray-300 px-3 py-1 text-xs text-gray-700 disabled:opacity-50"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="mt-1 text-gray-700">
                        {comment.description}
                      </p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="py-4 text-center text-gray-500">No comments yet</p>
            )}

            {/* Load More / Show Less */}
            {(hasNextPage ||
              commentsToShow < allComments.length ||
              canShowLess) && (
              <div className="flex justify-center gap-2 pt-4">
                {(hasNextPage || commentsToShow < allComments.length) && (
                  <button
                    onClick={() => {
                      const nextCount = commentsToShow + 10;
                      setCommentsToShow(nextCount);

                      if (
                        nextCount > allComments.length &&
                        hasNextPage &&
                        !isFetchingNextPage
                      ) {
                        fetchNextPage();
                      }
                    }}
                    disabled={isFetchingNextPage}
                    className="flex items-center gap-1 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 disabled:opacity-50"
                  >
                    <ChevronDown className="h-4 w-4" />
                    {isFetchingNextPage ? 'Loading...' : 'Load More'}
                  </button>
                )}

                {canShowLess && (
                  <button
                    onClick={() => setCommentsToShow(10)}
                    className="flex items-center gap-1 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300"
                  >
                    <ChevronUp className="h-4 w-4" />
                    Show Less
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
