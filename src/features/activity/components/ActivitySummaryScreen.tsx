'use client';

import LiveLocationMap from '@/components/map/LiveLocationMap';

interface Props {
  steps: number;
  calories: number;
  distance: number;
  time: number;
  path: { lat: number; lng: number }[];
  currentPosition: { lat: number; lng: number } | null;
  onSave: () => void;
  onDiscard: () => void;
}

export default function ActivitySummaryScreen({
  steps,
  calories,
  distance,
  time,
  path,
  currentPosition,
  onSave,
  onDiscard,
}: Props) {
  const minutes = Math.floor(time / 60);

  return (
    <div className="flex min-h-screen flex-col bg-white px-5 text-black">
      <div className="pb-4 pt-6 text-center">
        <p className="text-gray-400">Activity Completed</p>
        <h1 className="text-[52px] font-extrabold">{distance.toFixed(2)} km</h1>
      </div>

      <LiveLocationMap currentPosition={currentPosition} path={path} />

      <div className="my-6 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-2xl bg-gray-100 p-4">
          <p className="text-sm text-gray-500">Time</p>
          <p className="text-xl font-bold">{minutes} min</p>
        </div>
        <div className="rounded-2xl bg-gray-100 p-4">
          <p className="text-sm text-gray-500">Steps</p>
          <p className="text-xl font-bold">{steps}</p>
        </div>
        <div className="rounded-2xl bg-gray-100 p-4">
          <p className="text-sm text-gray-500">Calories</p>
          <p className="text-xl font-bold">{calories}</p>
        </div>
      </div>

      <button
        onClick={onSave}
        className="rounded-full bg-orange-500 py-4 text-lg font-semibold text-white"
      >
        Save & Post Activity
      </button>

      <button onClick={onDiscard} className="mt-4 text-gray-500 underline">
        Discard Activity
      </button>
    </div>
  );
}
