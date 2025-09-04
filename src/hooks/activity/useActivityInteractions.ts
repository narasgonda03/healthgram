import { ReactNode, useEffect, useState } from 'react';
import { UseMutationResult } from '@tanstack/react-query';

type CommentType = {
  createdAt: ReactNode;
  description: ReactNode;
  friendLastName: any;
  friendFirstName: any;
  friendImageLink: string | undefined;
  id: string;
  message: string;
  time: string;
  author: string;
  avatar: string;
  replies?: CommentType[];
  likes?: number;
};

export function useActivityInteractions(
  activityId: string,
  initialLikes: number,
  addLikeMutation: UseMutationResult<any, unknown, any, unknown>,
  deleteLikeMutation: UseMutationResult<any, unknown, string | number, unknown>
) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<CommentType[]>([]);
  const [showComments, setShowComments] = useState(false);

  const [commentInput, setCommentInput] = useState('');
  const [replyInput, setReplyInput] = useState('');
  const [replyToId, setReplyToId] = useState<string | null>(null);

  const [likedComments, setLikedComments] = useState<Record<string, boolean>>(
    {}
  );

  const currentUser = {
    name: 'You',
    avatar: '/Assets/user.svg',
  };

  const toggleCommentsVisibility = () => {
    setShowComments((prev) => !prev);
  };

  useEffect(() => {
    // Only load comments from localStorage, not likes
    const storedComments = JSON.parse(
      localStorage.getItem(`comments-${activityId}`) || '[]'
    );
    const storedLikedComments = JSON.parse(
      localStorage.getItem(`liked-comments-${activityId}`) || '{}'
    );

    setComments(storedComments);
    setLikedComments(storedLikedComments);
  }, [activityId]);

  const toggleLike = () => {
    if (liked) {
      deleteLikeMutation.mutate(activityId, {
        onSuccess: () => {
          setLikes((prev) => prev - 1);
          setLiked(false);
        },
        onError: (error) => {
          console.error('Error unliking activity:', error);
        },
      });
    } else {
      addLikeMutation.mutate(
        { activityId: parseInt(activityId) },
        {
          onSuccess: () => {
            setLikes((prev) => prev + 1);
            setLiked(true);
          },
          onError: (error) => {
            console.error('Error liking activity:', error);
          },
        }
      );
    }
  };

  const addComment = () => {
    if (commentInput.trim() === '') return;

    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newComment: CommentType = {
      id: crypto.randomUUID(),
      message: commentInput,
      time: formattedTime,
      author: currentUser.name,
      avatar: currentUser.avatar,
      replies: [],
      likes: 0,
      createdAt: undefined,
      description: undefined,
      friendLastName: undefined,
      friendFirstName: undefined,
      friendImageLink: undefined,
    };

    const newComments = [...comments, newComment];
    setComments(newComments);
    localStorage.setItem(`comments-${activityId}`, JSON.stringify(newComments));
    setCommentInput('');
  };

  const addReply = () => {
    if (!replyToId || replyInput.trim() === '') return;

    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newReply: CommentType = {
      id: crypto.randomUUID(),
      message: replyInput,
      time: formattedTime,
      author: currentUser.name,
      avatar: currentUser.avatar,
      createdAt: undefined,
      description: undefined,
      friendLastName: undefined,
      friendFirstName: undefined,
      friendImageLink: undefined,
    };

    const updatedComments = comments.map((comment) => {
      if (comment.id === replyToId) {
        return {
          ...comment,
          replies: [...(comment.replies || []), newReply],
        };
      }
      return comment;
    });

    setComments(updatedComments);
    localStorage.setItem(
      `comments-${activityId}`,
      JSON.stringify(updatedComments)
    );
    setReplyInput('');
    setReplyToId(null);
  };

  const toggleCommentLike = (commentId: string) => {
    const updatedLikes = {
      ...likedComments,
      [commentId]: !likedComments[commentId],
    };

    const updatedComments = comments.map((comment) => {
      if (comment.id === commentId) {
        const isLiked = likedComments[commentId] || false;
        return {
          ...comment,
          likes: (comment.likes || 0) + (isLiked ? -1 : 1),
        };
      }
      return comment;
    });

    setLikedComments(updatedLikes);
    setComments(updatedComments);
    localStorage.setItem(
      `liked-comments-${activityId}`,
      JSON.stringify(updatedLikes)
    );
    localStorage.setItem(
      `comments-${activityId}`,
      JSON.stringify(updatedComments)
    );
  };

  return {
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
    toggleCommentsVisibility,
    showComments,
  };
}
