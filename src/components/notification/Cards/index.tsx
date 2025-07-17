import Image from 'next/image';

export default function ProfileCard() {
  return (
    <div className="hidden md:block desktop:flex-col md:h-1/2 md:w-1/3 bg-[#4D4FB426] p-4 rounded shadow-md">
      <div className="flex text-ellipsis justify-between items-start">
        <h3 className="text-lg font-medium">Profile</h3>
        <div className="bg-white p-2 rounded-full shadow-sm">
          <Image
            src="/notifications.svg"
            alt=""
            width={20}
            height={20}
            className="text-[#6c63ff] w-5 h-5"
          />
        </div>
      </div>
      <div className="flex justify-center">
        <Image
          src="/user.svg"
          alt="Profile"
          width={100}
          height={100}
          className="rounded-full object-cover"
        />
      </div>
      <div className="text-center mt-4">
        <h2 className="text-lg font-semibold">User name</h2>
        <p className="text-sm text-gray-600">Profession</p>
      </div>
      <div className="flex justify-around mt-4 text-center">
        <div>
          <p className="font-bold">40</p>
          <p className="text-xs text-gray-800">Posts</p>
        </div>
        <div>
          <p className="font-bold">120</p>
          <p className="text-xs text-gray-800">Following</p>
        </div>
        <div>
          <p className="font-bold">2.9K</p>
          <p className="text-xs text-gray-800">Followers</p>
        </div>
      </div>
      <div className="flex flex-col gap-2 mt-6">
        <button className="bg-white rounded-full py-2 font-medium text-sm shadow">
          Edit Profile
        </button>
        <div className="flex gap-2">
          <button className="flex-1 bg-white rounded-full py-2 text-sm font-semibold">
            Post
          </button>
          <button className="flex-1 bg-[#b1b7e9] text-black rounded-full py-2 text-sm font-semibold">
            Shorts
          </button>
        </div>
      </div>
    </div>
  );
}
