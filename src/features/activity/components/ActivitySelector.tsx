'use client';
import { useState } from 'react';
import ActivityTracker from './ActivityTracker';

export default function ActivitySelector() {
  const [activityType, setActivityType] = useState<string | null>(null);

  // Step 1 → Menu screen
  if (!activityType) {
    return (
      <div className="text-center">
        <h1 className="mb-8 text-3xl font-bold">Select Activity</h1>

        <div className="flex justify-center gap-6">
          <button
            onClick={() => setActivityType('Running')}
            className="rounded-lg bg-indigo-600 px-8 py-4 font-bold text-white"
          >
            🏃 Running
          </button>

          <button
            onClick={() => setActivityType('Cycling')}
            className="rounded-lg bg-green-600 px-8 py-4 font-bold text-white"
          >
            🚴 Cycling
          </button>

          <button
            onClick={() => setActivityType('Walking')}
            className="rounded-lg bg-orange-500 px-8 py-4 font-bold text-white"
          >
            🚶 Walking
          </button>
        </div>
      </div>
    );
  }

  // Step 2 → Selected activity tracker
  return <ActivityTracker type={activityType} />;
}
