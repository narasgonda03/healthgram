'use client';

import Link from 'next/link';

export default function Profile() {
  return (
    <div className="rounded-xl bg-violet-100 p-4 text-center shadow">
      <Link href="/user-dashboard">
        <div className="mb-4 flex justify-center">
          <img
            src="/Assets/user.svg"
            alt="userProfile"
            className="w-30 h-24 rounded-full"
          />
        </div>
        <h2 className="text-lg font-semibold">User name</h2>
        <p className="text-gray-500">Profession</p>
      </Link>
      <div className="my-4 flex justify-around text-sm">
        <div>
          <p className="font-bold">40</p>
          <p>Posts</p>
        </div>
        <div>
          <p className="font-bold">120</p>
          <p>Following</p>
        </div>
        <div>
          <p className="font-bold">2.9K</p>
          <p>Followers</p>
        </div>
      </div>

      <Link href="/edit-profile">
        <button className="mb-3 w-full rounded-2xl bg-[#3E2ED1] py-2 text-white">
          Edit Profile
        </button>
      </Link>
      <button className="w-full rounded-2xl border border-[#3E2ED1] py-2 text-[#3E2ED1]">
        Share Profile
      </button>
    </div>
  );
}
