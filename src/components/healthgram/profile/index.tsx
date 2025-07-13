'use client';

export default function Profile() {
  return (
    <div className="bg-violet-100 rounded-xl p-4 shadow text-center">
      <div className="flex justify-center mb-4">
        <img
          src="/Assets/user.svg"
          alt="userProfile"
          className="h-24 w-30 rounded-full"
        />
      </div>
      <h2 className="text-lg font-semibold">User name</h2>
      <p className="text-gray-500">Profession</p>

      <div className="flex justify-around text-sm my-4">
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

      <button className="bg-[#3E2ED1] text-white w-full py-2 rounded-2xl mb-3">
        Edit Profile
      </button>
      <button className="border border-[#3E2ED1] text-[#3E2ED1] w-full py-2 rounded-2xl">
        Share Profile
      </button>
    </div>
  );
}
