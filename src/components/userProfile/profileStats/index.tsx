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
    <div className="mt-3 w-full space-y-3">
      <h2 className="text-lg font-semibold">Side by Side Comparison</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full rounded-xl border-2 border-gray-300 bg-white text-sm shadow">
          <tbody>
            <tr className="bg-violet-100 font-bold">
              <td className="border px-2 py-2 text-xs sm:px-3 sm:py-3 sm:text-sm">
                Last 4 Weeks
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-3 sm:text-sm">
                Activities / Week
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-3 sm:text-sm">
                Avg Distance / Week
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-3 sm:text-sm">
                Avg Time / Week
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className="border px-2 py-2 text-xs sm:px-3 sm:py-2 sm:text-sm"></td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-2 sm:text-sm">
                {user.activitiesPerWeek}
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-2 sm:text-sm">
                {user.avgDistancePerWeek || user.avgDistancePerWeek}
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-2 sm:text-sm">
                {user.avgTimePerWeek}
              </td>
            </tr>
            <tr className="bg-violet-100 font-bold">
              <td className="border px-2 py-2 text-xs sm:px-3 sm:py-3 sm:text-sm">
                Year
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-3 sm:text-sm">
                Activities
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-3 sm:text-sm">
                Distance
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-3 sm:text-sm">
                Time
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className="border px-2 py-2 text-xs sm:px-3 sm:py-2 sm:text-sm"></td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-2 sm:text-sm">
                {user.yearActivities}
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-2 sm:text-sm">
                {user.yearDistance}
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-2 sm:text-sm">
                {user.yearTime}
              </td>
            </tr>
            <tr className="bg-violet-100 font-bold">
              <td className="border px-2 py-2 text-xs sm:px-3 sm:py-3 sm:text-sm">
                All-Time
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-3 sm:text-sm">
                Activities
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-3 sm:text-sm">
                Distance
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-3 sm:text-sm">
                Time
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className="border px-2 py-2 text-xs sm:px-3 sm:py-2 sm:text-sm"></td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-2 sm:text-sm">
                {user.allActivities}
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-2 sm:text-sm">
                {user.allDistance}
              </td>
              <td className="border px-2 py-2 text-center text-xs sm:px-3 sm:py-2 sm:text-sm">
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
