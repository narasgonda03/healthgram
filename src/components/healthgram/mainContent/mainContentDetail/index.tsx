'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { useActivityDetails } from '@/hooks/activity/useActivityDetails';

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

  const { data, isLoading, error } = useActivityDetails(activityDetailId);
  console.log('👉 Activity Details:', data);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {String(error)}</div>;
  if (!data?.data) return <div>No data found</div>;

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
    likeCount,
    commentCount,
    imageLink,
    activityCategory,
  } = data.data;

  return (
    <div className="w-full max-w-4xl rounded-lg border bg-white p-4 shadow-sm md:p-6">
      {/* Header */}
      <div className="relative flex items-start">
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
          width={120}
          height={120}
          className="rounded-full object-cover"
        />

        <div className="ml-6 mt-4 flex flex-col">
          <p className="font-semibold">{userName}</p>
          <p className="text-xs text-gray-600">
            {startTime} - {endTime} on {date} · {locality}, {state}, {country}
          </p>
          <h2 className="text-lg font-semibold">
            {activityCategory?.title} – {title}
          </h2>
        </div>

        {/* Visibility Badge */}
        <span className="absolute right-0 top-0 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 shadow-sm">
          {visibilityType.charAt(0).toUpperCase() + visibilityType.slice(1)}
        </span>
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
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 hover:text-orange-500">
            👍 <span>{likeCount}</span>
          </button>
          <button className="flex items-center gap-1 hover:text-blue-500">
            💬 <span>{commentCount}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
