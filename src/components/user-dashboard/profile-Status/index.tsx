'use client';
import React from 'react';

// import { Bike, Waves, Activity } from 'lucide-react';

import { useMyStats } from '@/hooks/profile/useMyStats';

const ProfileStats = () => {
  // const [selected, setSelected] = useState('all');
  const { data, isLoading, error } = useMyStats();

  const stats = data?.data;
  if (error) {
    console.error('Profile Stats API error:', error);
  }
  // const icons = [
  //   // { id: 'bike', icon: <Bike />, label: 'Cycling' },
  //   // // { id: 'run', icon: <Run />, label: 'Running' },
  //   // { id: 'swim', icon: <Waves />, label: 'Swimming' },
  //   // { id: 'shoes', icon: <Activity />, label: 'Shoes' },
  // ];

  return (
    <div className="mt-6 max-w-md gap-3 space-y-3 p-4 py-8 md:mt-0">
      {/* <div>
        <h2 className="mb-2 text-lg font-semibold">Clubs</h2>
        <div className="flex space-x-8">
          <Image src="/club1.png" alt="Club 1" width={50} height={50} />
          <Image src="/club2.png" alt="Club 2" width={50} height={50} />
        </div>
      </div> */}
      <hr className="m-px" />
      <div>
        <h2 className="mb-2 text-lg font-semibold">Social Stats</h2>
        <div className="flex space-x-8">
          <div>
            <p className="text-sm text-gray-600">Following</p>
            <p className="text-lg font-semibold text-blue-600">17</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Followers</p>
            <p className="text-lg font-semibold text-blue-600">24</p>
          </div>
        </div>
      </div>
      <hr className="m-px" />
      <h2 className="mb-2 text-lg font-semibold">Side by Side Comparison</h2>
      <div className="flex items-center justify-between border-b py-3">
        {/* <div className="mb-4 flex">
          {icons.map(({ id, icon }) => (
            <button
              key={id}
              onClick={() => setSelected(id)}
              className={`rounded border p-2 ${selected === id ? 'bg-black text-white' : 'border-gray-300 bg-white'}`}
            >
              {icon}
            </button>
          ))}
        </div> */}
        <div className="flex items-center gap-6">
          {/* <Image src="/user1.png" alt="User 1" width={40} height={40} /> */}
          <div className="w-fit">
            {isLoading && <div>Loading stats...</div>}
            {error && <div className="text-red-500">Failed to load stats.</div>}
            {!isLoading && !error && stats && (
              <div className="flex items-center justify-center">
                <table className="rounded-xl border-2 border-gray-300 bg-white text-base shadow">
                  <tbody>
                    <tr className="bg-violet-100 text-xl font-bold">
                      <td className="border px-1 py-2 text-sm">Last 4 Weeks</td>
                      <td className="border px-1 py-2 text-center text-sm">
                        Activities / Week
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        Avg Distance / Week
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        Avg Time / Week
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border px-1 py-2 text-sm"></td>
                      <td className="border px-1 py-2 text-center text-sm">
                        {stats.last4Weeks.activitiesPerWeek}
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        {stats.last4Weeks.avgDistancePerWeek}
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        {stats.last4Weeks.avgTimePerWeek}
                      </td>
                    </tr>
                    <tr className="bg-violet-100 text-xl font-bold">
                      <td className="border px-1 py-2 text-sm">Year</td>
                      <td className="border px-1 py-2 text-center text-sm">
                        Activities
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        Distance
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        Time
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border px-1 py-2 text-sm"></td>
                      <td className="border px-1 py-2 text-center text-sm">
                        {stats.year.activities}
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        {stats.year.distance}
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        {stats.year.time}
                      </td>
                    </tr>
                    <tr className="bg-violet-100 text-xl font-bold">
                      <td className="border px-1 py-2 text-sm">All-Time</td>
                      <td className="border px-1 py-2 text-center text-sm">
                        Activities
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        Distance
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        Time
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border px-1 py-2 text-sm"></td>
                      <td className="border px-1 py-2 text-center text-sm">
                        {stats.allTime.activities}
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        {stats.allTime.distance}
                      </td>
                      <td className="border px-1 py-2 text-center text-sm">
                        {stats.allTime.time}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
            {!isLoading && !error && !stats && (
              <div>
                <div className="text-yellow-600">No stats data found.</div>
                <pre className="mt-2 bg-gray-100 p-2 text-xs text-gray-500">
                  {JSON.stringify(data, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileStats;
