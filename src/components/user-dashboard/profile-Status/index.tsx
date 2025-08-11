'use client';
import React from 'react';
import Image from 'next/image';
import { Bike, Waves, Activity } from 'lucide-react';
import { useState } from 'react';

const ProfileStats = () => {
  const [selected, setSelected] = useState('all');

  const icons = [
    { id: 'bike', icon: <Bike />, label: 'Cycling' },
    // { id: 'run', icon: <Run />, label: 'Running' },
    { id: 'swim', icon: <Waves />, label: 'Swimming' },
    { id: 'shoes', icon: <Activity />, label: 'Shoes' },
  ];

  return (
    <div className="mt-6 max-w-md gap-3 space-y-3 p-4 py-8 md:mt-0">
      <div>
        <h2 className="mb-2 text-lg font-semibold">Clubs</h2>
        <div className="flex space-x-8">
          <Image src="/club1.png" alt="Club 1" width={50} height={50} />
          <Image src="/club2.png" alt="Club 2" width={50} height={50} />
        </div>
      </div>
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
        <div className="mb-4 flex">
          {icons.map(({ id, icon }) => (
            <button
              key={id}
              onClick={() => setSelected(id)}
              className={`rounded border p-2 ${selected === id ? 'bg-black text-white' : 'border-gray-300 bg-white'}`}
            >
              {icon}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-6">
          <Image
            src="/user1.png"
            alt="User 1"
            width={40}
            height={40}
            className="rounded-full"
          />
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300 font-bold text-gray-600"></div>
        </div>
      </div>
      <div className="w-fit">
        <table className="w-full table-fixed border-t">
          <tbody>
            <tr className="bg-gray-100 font-semibold">
              <td className="border px-4 py-2">Last 4 Weeks</td>
              <td className="border px-4 py-2 text-center">0</td>
              <td className="border px-4 py-2 text-center">0</td>
            </tr>
            {[
              ['Activities / Week', '0', '0'],
              ['Avg Distance / Week', '0 km', '0 km'],
              ['Elev Gain / Week', '0 m', '0 m'],
              ['Avg Time / Week', '0h 0m', '0h 0m'],
            ].map(([label, u1, u2], idx) => (
              <tr key={idx}>
                <td className="border px-4 py-2">{label}</td>
                <td className="border px-4 py-2 text-center">{u1}</td>
                <td className="border px-4 py-2 text-center">{u2}</td>
              </tr>
            ))}
            <tr className="bg-gray-100 font-semibold">
              <td className="border px-4 py-2">Best Efforts</td>
              <td className="border px-4 py-2"></td>
              <td className="border px-4 py-2"></td>
            </tr>
            {[
              ['Longest Ride', '17.5 km', ''],
              ['Biggest Climb', '17 m', ''],
              ['Elevation Gain', '96 m', ''],
              ['5 mile', '25:29', ''],
              ['10K', '31:35', ''],
              ['10 mile', '53:18', ''],
            ].map(([label, u1, u2]) => (
              <tr key={label}>
                <td className="border px-4 py-2">{label}</td>
                <td className="border px-4 py-2 text-center text-blue-600">
                  {u1}
                </td>
                <td className="border px-4 py-2 text-center">{u2}</td>
              </tr>
            ))}
            <tr className="bg-gray-100 font-semibold">
              <td className="border px-4 py-2">2025</td>
              <td className="border px-4 py-2"></td>
              <td className="border px-4 py-2"></td>
            </tr>
            {[
              ['Activities', '0', '0'],
              ['Distance', '0 km', '0 km'],
              ['Elev Gain', '0 m', '0 m'],
              ['Time', '0h 0m', '0h 0m'],
            ].map(([label, u1, u2]) => (
              <tr key={label}>
                <td className="border px-4 py-2">{label}</td>
                <td className="border px-4 py-2 text-center">{u1}</td>
                <td className="border px-4 py-2 text-center">{u2}</td>
              </tr>
            ))}
            <tr className="bg-gray-100 font-semibold">
              <td className="border px-4 py-2">All-Time</td>
              <td className="border px-4 py-2"></td>
              <td className="border px-4 py-2"></td>
            </tr>
            {[
              ['Activities', '2', '0'],
              ['Distance', '33.6 km', '0 km'],
              ['Elev Gain', '174 m', '0 m'],
              ['Time', '1h 51m', '0h 0m'],
            ].map(([label, u1, u2]) => (
              <tr key={label}>
                <td className="border px-4 py-2">{label}</td>
                <td className="border px-4 py-2 text-center">{u1}</td>
                <td className="border px-4 py-2 text-center">{u2}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProfileStats;
