'use client';

import { useState, useCallback } from 'react';
import ActivityTracker from './ActivityTracker';
import ActivitySummaryScreen from './ActivitySummaryScreen';
import { Footprints, PersonStanding } from 'lucide-react';

export default function ActivitySelector() {
  const [activityType, setActivityType] = useState<string | null>(null);
  const [summaryData, setSummaryData] = useState<any>(null);

  const handleFinish = useCallback((data: any) => {
    console.log('Activity Finished:', data);
    setSummaryData(data);
  }, []);

  if (summaryData) {
    return (
      <ActivitySummaryScreen
        {...summaryData}
        onSave={async () => {
          await fetch('http://localhost:5000/activity', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(summaryData),
          });
          setSummaryData(null);
          setActivityType(null);
        }}
        onDiscard={() => {
          setSummaryData(null);
          setActivityType(null);
        }}
      />
    );
  }

  if (!activityType) {
    return (
      <div className="mx-auto min-h-[100dvh] w-full max-w-[430px] bg-white text-black">
        <div className="flex min-h-[100dvh] flex-col px-6 pb-10 pt-16">
          <h1 className="mb-3 text-5xl font-extrabold">Start Activity</h1>
          <p className="mb-16 text-lg text-gray-500">Choose your workout</p>

          <div className="space-y-8">
            {[
              { name: 'Running', icon: PersonStanding },
              { name: 'Walking', icon: Footprints },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => setActivityType(item.name)}
                className="flex w-full items-center gap-6 rounded-3xl bg-gray-100 p-7 active:scale-95"
              >
                <div className="rounded-2xl bg-indigo-600 p-5 text-white">
                  <item.icon size={34} />
                </div>

                <div className="text-left">
                  <h2 className="text-3xl font-bold">{item.name}</h2>
                  <p className="text-base text-gray-500">
                    Outdoor GPS tracking
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return <ActivityTracker type={activityType} onFinish={handleFinish} />;
}
