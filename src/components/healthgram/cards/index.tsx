'use client';
import { cn } from '@/lib/utils';
import {
  ThumbsUp,
  MessageSquare,
  Send,
  // Reply,
  Edit,
  Trash2,
} from 'lucide-react';
import { AutoScrollingimage } from '../AutoScrollingimage';
import { useActivityInteractions } from '@/hooks/activity/useActivityInteractions';
import {
  useComments,
  useAddComment,
  useUpdateComment,
} from '@/hooks/comments/useComments';
import Link from 'next/link';
import {
  useAddActivityLike,
  useDeleteActivityLike,
} from '@/hooks/activityLikes/useActivityLikes';
import { useMemo, useState } from 'react';
import { useUserProfile } from '@/hooks/profile/userProfile.action';
import { useDeleteComment } from '@/hooks/comments/useComments';
import { isActivityEditable } from '@/lib/utils/activityUtils';
import { useDeleteActivity } from '@/hooks/activity/useDeleteActivity';
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { gradientSchemes } from '@/lib/utils/gradientSchemes';

type ActivityProps = {
  userName: string;
  userId: number;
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
  isLike: boolean;
  steps: number;
  activityMap?: string[];
  comment: {
    name: string;
    avatar: string;
    message: string;
    timeAgo: string;
  };
  updatedAt?: string;
  isOwnActivity?: boolean;
  onActivityDeleted?: (activityId: number) => void;
};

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

export const ActivityCard = ({
  id,
  userId,
  userName,
  userAvatar,
  avgSpeed,
  title,
  distance,
  date,
  locality,
  state,
  time,
  steps,
  description,
  Likes,
  isLike,
  activityMap,
  updatedAt,
  isOwnActivity = false,
  onActivityDeleted,
}: ActivityProps) => {
  const activityId = `${id}`;
  const addLikeMutation = useAddActivityLike();
  const deleteLikeMutation = useDeleteActivityLike();
  const addCommentMutation = useAddComment();
  const updateCommentMutation = useUpdateComment();
  const deleteActivityMutation = useDeleteActivity();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editInput, setEditInput] = useState('');
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [isActivityMenuOpen, setIsActivityMenuOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  const {
    likes,
    liked,
    toggleLike,
    commentInput,
    setCommentInput,
    replyInput,
    setReplyInput,
    replyToId,
    setReplyToId,
    // likedComments,
    // toggleCommentLike,
    showComments,
    toggleCommentsVisibility,
  } = useActivityInteractions(
    activityId,
    Likes,
    isLike,
    addLikeMutation,
    deleteLikeMutation
  );

  const { profile } = useUserProfile();
  const { data: commentsData, refetch: refetchComments } = useComments({
    activityId: id,
  });
  const deleteCommentMutation = useDeleteComment();

  const getGradientForUser = (identifier: string | number): string => {
    // Simple hash function for consistent results
    const str = identifier.toString();
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % gradientSchemes.length;
    return gradientSchemes[index];
  };

  const gradientClass = useMemo(() => {
    return getGradientForUser(userId || userName);
  }, [userId, userName]);

  const getInitials = (name: string) => {
    const nameParts = name.split(' ');
    return nameParts
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleDeleteComment = async (commentId: number) => {
    try {
      await deleteCommentMutation.mutateAsync(commentId);
      refetchComments(); // refresh after delete
      setMenuOpenId(null); // Close menu after deletion
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  const handleEditComment = (commentId: number, currentText: string) => {
    setEditingCommentId(commentId);
    setEditInput(currentText);
    setMenuOpenId(null); // Close menu when starting to edit
  };

  const handleUpdateComment = async (commentId: number) => {
    if (editInput.trim() === '') return;

    setIsLoading(true);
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
      setIsLoading(false);
    }
  };

  const cancelEdit = () => {
    setEditingCommentId(null);
    setEditInput('');
  };

  const toggleMenu = (commentId: string) => {
    setMenuOpenId(menuOpenId === commentId ? null : commentId);
  };

  const activityComments =
    commentsData?.pages?.flatMap((page) => page.data) || [];
  const commentCount = commentsData?.pages?.[0]?.count || 0;

  // Sort comments by date (newest first)
  const sortedComments = [...activityComments].sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  // Get the latest comment (first in sorted array)
  const latestComment = sortedComments.length > 0 ? sortedComments[0] : null;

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

  // Check if activity can be edited (within 24 hours)
  const canEditActivity = useMemo(() => {
    if (!isOwnActivity || !updatedAt) {
      console.log(
        `Activity ${id}: Cannot edit - not own activity or no updatedAt`
      );
      return false;
    }

    const editable = isActivityEditable(updatedAt);
    console.log(`Activity ${id}: Editability result:`, editable);
    return editable;
  }, [isOwnActivity, updatedAt, id]);

  // Check if activity can be deleted (always true for own activities)
  const canDeleteActivity = useMemo(() => {
    return isOwnActivity;
  }, [isOwnActivity]);

  // Toggle activity menu
  const toggleActivityMenu = () => {
    setIsActivityMenuOpen(!isActivityMenuOpen);
  };

  // Handle edit activity
  const handleEditActivity = () => {
    setIsActivityMenuOpen(false);
    router.push(`/edit-post/${id}`);
    console.log('Edit activity:', id);
  };

  // Handle delete activity
  const handleDeleteActivity = async () => {
    if (
      !confirm(
        'Are you sure you want to delete this activity? This action cannot be undone.'
      )
    ) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteActivityMutation.mutateAsync(id);
      setIsActivityMenuOpen(false);

      // Call the callback if provided
      if (onActivityDeleted) {
        onActivityDeleted(id);
      }

      // Optional: Show success message
      console.log('Activity deleted successfully');
    } catch (error) {
      console.error('Error deleting activity:', error);
      alert('Failed to delete activity. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const data = profile.data;

  return (
    <div className="box-shadow mt-2 w-full space-y-4 rounded-xl bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Avatar className="h-[38px] w-[38px]">
            <AvatarImage
              src={!imgError && userAvatar ? userAvatar : undefined}
              alt={userName}
              onError={() => setImgError(true)}
              className={imgError || !userAvatar ? 'hidden' : ''}
            />
            <AvatarFallback
              className={`${gradientClass} relative overflow-hidden font-semibold text-white`}
            >
              {/* Subtle shine effect for dynamic look */}
              <div className="animate-shine absolute inset-0 translate-x-[-100%] -skew-x-12 transform bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              <span className="relative z-10 text-sm">
                {getInitials(userName) || 'U'}
              </span>
            </AvatarFallback>
          </Avatar>
          <div>
            <Link href={`/healthgram/profile/${userId}`}>
              <p className="cursor-pointer font-semibold hover:text-blue-500">
                {userName}
              </p>
            </Link>

            <p className="text-sm text-gray-500 md:space-x-6">
              {date && !isNaN(new Date(date).getTime()) && (
                <>
                  {new Date(date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}{' '}
                  {new Date(date).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}{' '}
                  •{' '}
                </>
              )}
              {locality}, {state}
            </p>
          </div>
        </div>

        {/* Three Dots Menu for Activity - Show for all own activities */}
        {(canEditActivity || canDeleteActivity) && (
          <div className="relative">
            <button
              onClick={toggleActivityMenu}
              className="rounded-full p-2 hover:bg-gray-100"
              disabled={isDeleting}
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>

            {isActivityMenuOpen && (
              <div className="absolute right-0 z-20 w-32 rounded-md border bg-white shadow-lg">
                {/* Show Edit option only for activities under 24 hours */}
                {canEditActivity && (
                  <button
                    onClick={handleEditActivity}
                    className="flex w-full items-center px-3 py-2 text-left text-sm text-gray-600 hover:bg-gray-100"
                    disabled={isDeleting}
                  >
                    <Edit className="mr-2 h-4 w-4" /> Edit
                  </button>
                )}

                {/* Show Delete option for all own activities */}
                {canDeleteActivity && (
                  <button
                    onClick={handleDeleteActivity}
                    disabled={isDeleting}
                    className="flex w-full items-center px-3 py-2 text-left text-sm text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    {isDeleting ? 'Deleting...' : 'Delete'}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mx-auto w-full max-w-4xl p-1">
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
          <p className="mb-1 text-justify text-[16px] text-gray-900">
            {description}
          </p>

          {/* Bottom Section */}
          <div className="flex flex-wrap items-start justify-between pb-3">
            {/* Left stats */}
            <div className="flex flex-wrap gap-1 md:space-x-6">
              <div>
                <p className="text-xs text-blue-700">Distance</p>
                <p className="text-wrap font-semibold text-blue-700">
                  {Math.round(distance)} Km
                </p>
              </div>
              <div className="border-l border-blue-700 pl-3">
                <p className="text-xs text-blue-700">Speed</p>
                <p className="text-wrap font-semibold text-blue-700">
                  {Math.round(avgSpeed)} km/h
                </p>
              </div>
              <div className="border-l border-blue-700 pl-3">
                <p className="text-xs text-blue-700">Time (min.)</p>
                <p className="text-wrap font-semibold text-blue-700">
                  {Math.round(time)} min
                </p>
              </div>
              <div className="border-l border-blue-700 pl-3">
                <p className="text-xs text-blue-700">Steps</p>
                <p className="text-wrap font-semibold text-blue-700">
                  {Math.round(steps)} steps
                </p>
              </div>
            </div>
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

      <div className="flex justify-around gap-16 text-sm text-gray-600">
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
          <div className="mt-2 flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage
                src={
                  data?.profileImageUrl && !imgError
                    ? data.profileImageUrl
                    : undefined
                }
                alt={userName}
                onError={() => setImgError(true)}
                className={imgError || !data?.profileImageUrl ? 'hidden' : ''}
              />
              <AvatarFallback
                className={`${gradientClass} relative overflow-hidden font-semibold text-white`}
              >
                <div className="animate-shine absolute inset-0 translate-x-[-100%] -skew-x-12 transform bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <span className="relative z-10 text-xs">
                  {data?.firstName && data?.lastName
                    ? getInitials(`${data.firstName} ${data.lastName}`)
                    : 'U'}
                </span>
              </AvatarFallback>
            </Avatar>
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
          latestComment && (
            <div className="mb-2 flex space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={
                    latestComment.friendImageLink && !imgError
                      ? latestComment.friendImageLink
                      : undefined
                  }
                  alt="latest-comment"
                  onError={() => setImgError(true)}
                  className={
                    imgError || !latestComment.friendImageLink ? 'hidden' : ''
                  }
                />
                <AvatarFallback
                  className={`${gradientClass} relative overflow-hidden font-semibold text-white`}
                >
                  <div className="animate-shine absolute inset-0 translate-x-[-100%] -skew-x-12 transform bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                  <span className="relative z-10 text-xs">
                    {latestComment.friendFirstName &&
                    latestComment.friendLastName
                      ? getInitials(
                          `${latestComment.friendFirstName} ${latestComment.friendLastName}`
                        )
                      : 'U'}
                  </span>
                </AvatarFallback>
              </Avatar>
              <div className="w-full">
                <div className="flex justify-between text-sm">
                  <p className="font-medium hover:text-blue-500">
                    {latestComment.friendFirstName}{' '}
                    {latestComment.friendLastName}
                  </p>
                  <span className="text-xs text-gray-500">
                    {formatDateTime(latestComment.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-gray-700">
                  {latestComment.description}
                </p>
              </div>
            </div>
          )
        ) : (
          <div className="max-h-60 space-y-4 overflow-y-auto pr-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300">
            {sortedComments.map((c: any) => (
              <div key={c.id} className="relative flex space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={
                      c.friendImageLink && !imgError
                        ? c.friendImageLink
                        : undefined
                    }
                    alt={c.friendFirstName}
                    onError={() => setImgError(true)}
                    className={imgError || !c.friendImageLink ? 'hidden' : ''}
                  />
                  <AvatarFallback
                    className={`${gradientClass} relative overflow-hidden font-semibold text-white`}
                  >
                    <div className="animate-shine absolute inset-0 translate-x-[-100%] -skew-x-12 transform bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                    <span className="relative z-10 text-xs">
                      {c.friendFirstName && c.friendLastName
                        ? getInitials(
                            `${c.friendFirstName} ${c.friendLastName}`
                          )
                        : 'U'}
                    </span>
                  </AvatarFallback>
                </Avatar>
                <div className="w-full">
                  <div className="flex items-center justify-between text-sm">
                    <p className="font-medium hover:text-blue-500">
                      {c.friendFirstName} {c.friendLastName}
                    </p>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-700">
                        {formatDateTime(c.createdAt)}
                      </span>

                      {/* Three dots menu only for comment owner */}
                      {data?.username ===
                        c.friendFirstName.toLowerCase() +
                          c.friendLastName.toLowerCase() ||
                      (data?.firstName === c.friendFirstName &&
                        data?.lastName === c.friendLastName) ? (
                        <div className="relative">
                          <button
                            onClick={() => toggleMenu(`menu-${c.id}`)}
                            className="p-1 text-gray-600 hover:text-gray-900"
                          >
                            ⋮
                          </button>

                          {/* Dropdown menu */}
                          {menuOpenId === `menu-${c.id}` && (
                            <div className="absolute right-0 z-10 w-28 rounded-md border bg-white shadow-md">
                              <button
                                onClick={() =>
                                  handleEditComment(c.id, c.description)
                                }
                                className="flex w-full items-center px-3 py-1 text-left text-sm text-gray-600 hover:bg-gray-100"
                              >
                                <Edit className="mr-1 h-3 w-3" /> Edit
                              </button>
                              <button
                                onClick={() => handleDeleteComment(c.id)}
                                className="flex w-full items-center px-3 py-1 text-left text-sm text-gray-600 hover:bg-gray-100"
                              >
                                <Trash2 className="mr-1 h-3 w-3" /> Delete
                              </button>
                            </div>
                          )}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {editingCommentId === c.id ? (
                    <div className="mt-2">
                      <input
                        type="text"
                        value={editInput}
                        onChange={(e) => setEditInput(e.target.value)}
                        className="w-full rounded-xl border p-2 text-sm"
                        disabled={isLoading}
                      />
                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() => handleUpdateComment(c.id)}
                          disabled={isLoading}
                          className="rounded-xl bg-[#3E2ED1] px-3 py-1 text-xs text-white disabled:opacity-50"
                        >
                          {isLoading ? 'Updating...' : 'Update'}
                        </button>
                        <button
                          onClick={cancelEdit}
                          disabled={isLoading}
                          className="rounded-xl bg-gray-300 px-3 py-1 text-xs text-gray-700 disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-700">{c.description}</p>
                  )}

                  <div className="flex w-0 items-center gap-4 p-2 text-xs text-gray-600">
                    {/* <button
                      onClick={() => toggleCommentLike(c.id)}
                      className={`flex items-center gap-1 hover:text-blue-600 ${
                        likedComments[c.id] ? 'text-blue-600' : ''
                      }`}
                    >
                      <ThumbsUp className="h-4 w-4" />
                      <span>Like</span>
                    </button> */}

                    {/* <button
                      onClick={() => setReplyToId(c.id)}
                      className="flex items-center gap-2 hover:text-blue-500"
                    >
                      <Reply className="h-4 w-4" />
                      <span>Reply</span>
                    </button> */}
                  </div>
                </div>
                {replyToId === c.id && (
                  <div className="mt-2 flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage
                        src={!imgError && userAvatar ? userAvatar : undefined}
                        alt="you"
                        onError={() => setImgError(true)}
                        className={imgError || !userAvatar ? 'hidden' : ''}
                      />
                      <AvatarFallback
                        className={`${gradientClass} relative overflow-hidden font-semibold text-white`}
                      >
                        <div className="animate-shine absolute inset-0 translate-x-[-100%] -skew-x-12 transform bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                        <span className="relative z-10 text-xs">
                          {getInitials(userName) || 'U'}
                        </span>
                      </AvatarFallback>
                    </Avatar>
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
                    <Avatar className="h-7 w-7">
                      <AvatarImage
                        src={!imgError && userAvatar ? userAvatar : undefined}
                        alt="reply"
                        onError={() => setImgError(true)}
                        className={imgError || !userAvatar ? 'hidden' : ''}
                      />
                      <AvatarFallback
                        className={`${gradientClass} relative overflow-hidden font-semibold text-white`}
                      >
                        <div className="animate-shine absolute inset-0 translate-x-[-100%] -skew-x-12 transform bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                        <span className="relative z-10 text-xs">
                          {getInitials(userName) || 'U'}
                        </span>
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex justify-between text-sm">
                        <p className="font-medium hover:text-blue-500">
                          {reply.friendFirstName} {reply.friendLastName}
                        </p>
                        <span className="ml-1 text-xs text-gray-500">
                          {formatDateTime(reply.createdAt)}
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
