'use client';

import { useParams } from 'next/navigation';
import { useActivityDetails } from '@/hooks/activity/useActivityDetails';

export default function ActivityCard() {
  const params = useParams();

  // Extract param safely
  let activityDetailId: string | undefined;
  if (params?.activityDetailId) {
    activityDetailId = Array.isArray(params.activityDetailId)
      ? params.activityDetailId[0]
      : params.activityDetailId;
  }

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
    <div className="mx-auto w-full max-w-4xl rounded-lg border bg-white p-4 shadow-sm md:p-6">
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
          width={120}
          height={120}
          className="rounded-full object-cover"
        />
        <div className="ml-6 mt-4 flex flex-col">
          <p className="text-xs text-gray-600">
            {startTime} - {endTime} on {date} · {locality}, {state}, {country}
          </p>
          <h2 className="text-lg font-semibold">
            {activityCategory?.title} – {title}
          </h2>
        </div>
      </div>

      <div className="flex flex-col items-center md:items-start">
        <p className="mt-3 text-lg font-medium">{description}</p>
      </div>
      <div className="mt-4 flex flex-col gap-6 md:flex-row">
        {/* Right Section */}
        <div className="grid flex-1 grid-cols-2 gap-4 text-center sm:grid-cols-3 md:text-left">
          <div>
            <p className="text-xl font-semibold">
              {Math.round(distance)}{' '}
              <span className="text-sm font-normal">km</span>
            </p>
            <p className="text-sm text-gray-500">Distance</p>
          </div>
          <div>
            <p className="text-xl font-semibold">{durationInMinutes} min</p>
            <p className="text-sm text-gray-500">Duration</p>
          </div>
          <div>
            <p className="text-xl font-semibold">{Math.round(steps)}</p>
            <p className="text-sm text-gray-500">Steps</p>
          </div>
          <div>
            <p className="text-xl font-semibold">
              {avgSpeed} <span className="text-sm font-normal">km/h</span>
            </p>
            <p className="text-sm text-gray-500">Avg Speed</p>
          </div>
          <div>
            <p className="text-xl font-semibold">
              {Math.round(caloriesBurned)}{' '}
              <span className="text-sm font-normal">cal</span>
            </p>
            <p className="text-sm text-gray-500">Calories Burned</p>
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
