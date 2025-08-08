'use client';

import React from 'react';
import Image from 'next/image';

const UserProfileDashboard: React.FC = () => {
  // const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const icons = [
    { src: '/icons/run.png', alt: 'Run', dotColor: 'bg-green-100' },
    { src: '/Assets/imagefour.png', alt: 'Bike', dotColor: 'bg-purple-100' },
    { src: '/icons/swim.png', alt: 'Swim', dotColor: 'bg-sky-100' },
    { src: '/icons/other.png', alt: 'Other', dotColor: 'bg-gray-300' },
  ];

  return (
    <div className="w-f mx-auto flex flex-col items-center justify-between p-4 md:flex-row">
      <div className="">
        <div className="relative h-32 w-32 overflow-hidden rounded-full py-14">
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
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between px-28 py-20 md:flex-row">
        <div className="mb-6 py-8 text-center md:mb-0 md:text-left">
          <p className="text-sm font-medium text-black">Last 4 Weeks</p>
          <p className="text-7xl font-bold text-black">0</p>
          <p className="mt-1 text-sm text-gray-500">Total Activities</p>
        </div>
        <div className="mt-6 flex gap-6 py-8 md:mt-0">
          {icons.map((item, i) => (
            <div key={i} className="flex flex-col items-center space-y-1">
              <div className={`h-2 w-2 rounded-full ${item.dotColor}`} />
              <Image
                src={item.src}
                alt={item.alt}
                width={20}
                height={20}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserProfileDashboard;
