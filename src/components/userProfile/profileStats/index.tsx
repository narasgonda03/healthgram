'use client';
import React from 'react';

// import { Bike, Waves, Activity } from 'lucide-react';

// import { useMyStats } from '@/hooks/profile/useMyStats';
interface ProfileStatsProps {
  user: any;
}

const ProfileStats = ({ user }: ProfileStatsProps) => {
  if (!user) return null;

  return (
    <div className="mt-3 max-w-md gap-3 space-y-3">
      <h2 className="mb-2 text-lg">Side by Side Comparison</h2>

      <div className="flex items-center justify-center">
        <table className="rounded-xl border-2 border-gray-300 bg-white text-base shadow">
          <tbody>
            <tr className="bg-violet-100 text-xl font-bold">
              <td className="border px-1 py-3 text-sm">Last 4 Weeks</td>
              <td className="border px-1 py-3 text-center text-sm">
                Activities / Week
              </td>
              <td className="border px-1 py-3 text-center text-sm">
                Avg Distance / Week
              </td>
              <td className="border px-1 py-3 text-center text-sm">
                Avg Time / Week
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className="border px-1 py-2 text-sm"></td>
              <td className="border px-1 py-2 text-center text-sm">
                {user.activitiesPerWeek}
              </td>
              <td className="border px-1 py-2 text-center text-sm">
                {user.avgDistancePerWeek || user.avgDistancePerWeek}
              </td>
              <td className="border px-1 py-2 text-center text-sm">
                {user.avgTimePerWeek}
              </td>
            </tr>
            <tr className="bg-violet-100 text-xl font-bold">
              <td className="border px-1 py-3 text-sm">Year</td>
              <td className="border px-1 py-3 text-center text-sm">
                Activities
              </td>
              <td className="border px-1 py-3 text-center text-sm">Distance</td>
              <td className="border px-1 py-3 text-center text-sm">Time</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="border px-1 py-2 text-sm"></td>
              <td className="border px-1 py-2 text-center text-sm">
                {user.yearActivities}
              </td>
              <td className="border px-1 py-2 text-center text-sm">
                {user.yearDistance}
              </td>
              <td className="border px-1 py-2 text-center text-sm">
                {user.yearTime}
              </td>
            </tr>
            <tr className="bg-violet-100 text-xl font-bold">
              <td className="border px-1 py-3 text-sm">All-Time</td>
              <td className="border px-1 py-3 text-center text-sm">
                Activities
              </td>
              <td className="border px-1 py-3 text-center text-sm">Distance</td>
              <td className="border px-1 py-3 text-center text-sm">Time</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="border px-1 py-2 text-sm"></td>
              <td className="border px-1 py-2 text-center text-sm">
                {user.allActivities}
              </td>
              <td className="border px-1 py-2 text-center text-sm">
                {user.allDistance}
              </td>
              <td className="border px-1 py-2 text-center text-sm">
                {user.allTime}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProfileStats;
