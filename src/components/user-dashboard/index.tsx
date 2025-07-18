import React from 'react';
import Image from 'next/image';

const UserProfileDashboard: React.FC = () => {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const rows = 4;
  const cols = 7;
  const totalCells = rows * cols;

  return (
    <div className="w-f mx-auto flex flex-col items-center justify-between p-6 md:flex-row">
      <div className="">
        <div className="relative h-32 w-32 overflow-hidden rounded-full">
          <Image src="/user.svg" alt="Profile" fill className="object-cover" />
        </div>
        <div className="py-8">
          <h2 className="text-2xl font-bold">Rupesh Arjun</h2>
          <div className="mt-1 flex items-center text-sm text-gray-600">
            <p className="text-gray-600">📍 Mumbai, MAHARASHTRA</p>
          </div>
          <div className="mt-3 flex items-center space-x-2">
            <button className="rounded border border-gray-300 px-4 py-1 text-sm hover:bg-gray-100">
              Following
            </button>
            <button className="rounded border border-gray-300 p-2 hover:bg-gray-100">
              <span className="px-2">⚙️</span>
            </button>
          </div>
          <p className="mt-3 text-sm text-gray-700">
            Mess with d best or die like a rest.
          </p>
        </div>
      </div>
      <div className="mt-4 grid items-center px-2 text-center sm:mt-0">
        <div className="px-9">
          <p className="text-sm text-gray-500">Last 4 Weeks</p>
          <p className="text-6xl font-bold">0</p>
          <p className="mt-1 text-sm text-gray-500">Total Activities</p>
        </div>
      </div>
      <div className="inline-block text-center">
        {/* Day labels */}
        <div className="mb-2 grid grid-cols-7 gap-2 text-sm font-semibold text-black">
          {days.map((day, i) => (
            <div key={i}>{day}</div>
          ))}
        </div>

        {/* Activity dots */}
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: totalCells }).map((_, i) => (
            <div
              key={i}
              className="mx-auto h-1.5 w-1.5 rounded-full bg-gray-300"
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserProfileDashboard;
