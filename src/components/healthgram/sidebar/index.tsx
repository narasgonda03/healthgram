'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const Sidebar = () => {
  const [currentDay, setCurrentDay] = useState<number>(0);

  useEffect(() => {
    const day = new Date().getDay();
    setCurrentDay(day);
  }, []);

  const getMappedDayIndex = (day: number) => {
    return day === 0 ? 6 : day - 1;
  };

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <aside className="flex h-full w-80 flex-col gap-6 border-r bg-white px-4 py-6">
      <div className="relative flex flex-col items-center">
        <div className="absolute left-1/2 top-0 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-3/4 items-center justify-center rounded-full text-xl font-bold text-white">
          <Image
            src="/Assets/user.svg"
            alt="User Profile"
            width={80}
            height={80}
            className="object-cover"
          />
        </div>

        <h2 className="mt-6 p-4 text-center font-semibold hover:text-blue-600">
          Tushar Shendkar
        </h2>
        <div className="mt-2 flex justify-center gap-4 text-sm text-gray-500">
          <div className="text-center">
            <p className="text-xm">Following</p>
            <p className="font-medium hover:text-blue-600">2</p>
          </div>
          <div className="text-center">
            <p className="text-xm ml-6">Followers</p>
            <p className="font-medium hover:text-blue-600">0</p>
          </div>
          <div className="text-center">
            <p className="text-xm ml-6">Activities</p>
            <p className="font-medium hover:text-blue-600">0</p>
          </div>
        </div>
      </div>

      <button className="text-sm text-orange-600 underline">
        Add an Activity
      </button>

      <div className="grid grid-cols-4 justify-center gap-2">
        <Image
          src="/Assets/healthgram/iconfirst.png"
          alt="calendar"
          width={60}
          height={60}
        />
        <Image
          src="/Assets/healthgram/imagesecond.png"
          alt="phone"
          width={60}
          height={60}
        />
        <Image
          src="/Assets/healthgram/imagethird.png"
          alt="cycle"
          width={60}
          height={60}
        />
        <Image
          src="/Assets/healthgram/imagefour.png"
          alt="menu"
          width={60}
          height={60}
        />
      </div>

      <div className="text-sm">
        <h3 className="mb-2 flex items-center gap-1 text-xs font-bold text-gray-700">
          <span className="text-orange-600">▶</span> GOALS
        </h3>
        <p className="rounded border p-2 text-xs text-gray-500">
          Subscribe to stay motivated with custom progress, segment and power
          goals. <span className="text-orange-600">Upgrade</span>
        </p>

        <div className="mt-4 flex flex-col items-center justify-center">
          <p className="mb-1 text-xs font-bold text-gray-600">THIS WEEK</p>
          <p className="font-semibold">0 / 0 m</p>

          <div className="mt-8 flex gap-3">
            {days.map((day, index) => (
              <div key={index} className="flex flex-col items-center">
                <span className="text-black-900 text-xl">{day}</span>
                {index === getMappedDayIndex(currentDay) && (
                  <span className="mt-1 h-0 w-0 border-x-8 border-b-8 border-x-transparent border-b-orange-500" />
                )}
              </div>
            ))}
          </div>

          <p className="mt-2 text-xs text-gray-400">--:--</p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center">
          <p className="mb-1 text-xs font-bold text-gray-600">THIS YEAR</p>
          <p className="font-semibold">0 / 0 m</p>
          <p className="text-xs text-gray-400">--:--</p>
        </div>
      </div>

      <button className="mt-auto text-sm text-gray-600 underline">
        Manage Your Goals
      </button>
    </aside>
  );
};

export default Sidebar;
