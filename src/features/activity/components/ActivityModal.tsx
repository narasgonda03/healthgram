'use client';
import React from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  distance?: number;
  time?: number;
}

export default function ActivityModal({
  isOpen,
  onClose,
  distance,
  time,
}: Props) {
  if (!isOpen) return null;

  const mins = Math.floor((time || 0) / 60);
  const secs = (time || 0) % 60;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 p-6 backdrop-blur-sm">
      <div className="w-full max-w-[340px] rounded-3xl bg-white p-8 text-center shadow-2xl">
        <h2 className="mb-4 text-3xl font-bold">Activity Completed 🎉</h2>

        <div className="space-y-3 text-lg text-gray-600">
          <p>
            Distance:{' '}
            <span className="font-bold text-black">
              {distance?.toFixed(2)} km
            </span>
          </p>
          <p>
            Time:{' '}
            <span className="font-bold text-black">
              {mins}:{secs.toString().padStart(2, '0')}
            </span>
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-8 w-full rounded-2xl bg-indigo-600 py-4 text-xl font-bold text-white active:scale-95"
        >
          Close
        </button>
      </div>
    </div>
  );
}
