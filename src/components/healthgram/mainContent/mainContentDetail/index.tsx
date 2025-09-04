'use client';
import { useParams } from 'next/navigation';
import { useActivityDetails } from '@/hooks/activity/useActivityDetails';

export default function ActivityCard() {
  const { activityDetailId } = useParams();
  const { data, isLoading, error } = useActivityDetails(
    typeof activityDetailId === 'string' || typeof activityDetailId === 'number'
      ? activityDetailId
      : ''
  );

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading activity details</div>;

  const activity = data?.data;
  console.log('Activity Details:', activity);
  // Render activity details here

  return (
    <div className="mx-auto w-full max-w-4xl rounded-lg border bg-white p-4 shadow-sm md:p-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold">Rupesh Arjun – Ride</h2>
          <p className="text-sm text-gray-600">
            6:09 AM on Thursday, October 17, 2024 · Thane, Maharashtra
          </p>
        </div>
        <div className="flex gap-2 text-gray-500">
          <button className="hover:text-blue-600">f</button>
          <button className="hover:text-blue-400">t</button>
          <button className="hover:text-gray-700">⤴</button>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-6 md:flex-row">
        <div className="flex flex-col items-center md:items-start">
          <img
            src="/Assets/user.svg"
            alt="User"
            width={80}
            height={80}
            className="rounded-full"
          />
          <p className="mt-3 text-lg font-medium">Morning Ride</p>
        </div>

        {/* Right Section */}
        <div className="grid flex-1 grid-cols-2 gap-4 text-center sm:grid-cols-3 md:text-left">
          <div>
            <p className="text-xl font-semibold">
              17.59 <span className="text-sm font-normal">km</span>
            </p>
            <p className="text-sm text-gray-500">Distance</p>
          </div>
          <div>
            <p className="text-xl font-semibold">58:22</p>
            <p className="text-sm text-gray-500">Moving Time</p>
          </div>
          <div>
            <p className="text-xl font-semibold">
              96 <span className="text-sm font-normal">m</span>
            </p>
            <p className="text-sm text-gray-500">Elevation</p>
          </div>
          <div>
            <p className="text-xl font-semibold">
              62 <span className="text-sm font-normal">w</span>
            </p>
            <p className="text-sm text-gray-500">Est. Avg Power</p>
          </div>
          <div>
            <p className="text-xl font-semibold">
              218 <span className="text-sm font-normal">kJ</span>
            </p>
            <p className="text-sm text-gray-500">Energy Output</p>
          </div>
          <div className="flex flex-col border-t pt-4 sm:col-span-3 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-8 text-center md:text-left">
              <div>
                <p className="text-lg font-medium">18.1 km/h</p>
                <p className="text-sm text-gray-500">Avg Speed</p>
              </div>
              <div>
                <p className="text-lg font-medium">34.5 km/h</p>
                <p className="text-sm text-gray-500">Max Speed</p>
              </div>
              <div>
                <p className="text-lg font-medium">58:22</p>
                <p className="text-sm text-gray-500">Elapsed Time</p>
              </div>
            </div>
            <button className="mt-3 text-sm text-blue-600 hover:underline md:mt-0">
              Show More
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t pt-3 text-sm text-gray-600">
        <a href="#" className="text-blue-600 hover:underline">
          Strava Android App
        </a>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 hover:text-orange-500">
            👍 <span>0</span>
          </button>
          <button className="flex items-center gap-1 hover:text-blue-500">
            💬 <span>0</span>
          </button>
        </div>
      </div>
    </div>
  );
}
