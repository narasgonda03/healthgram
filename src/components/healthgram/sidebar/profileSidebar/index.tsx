import React from 'react';
import { User } from 'lucide-react';

const ProfileSidebar: React.FC = () => {
  return (
    <aside className="w-full max-w-[300px] rounded-lg bg-indigo-900 p-6 text-white shadow-lg">
      <div className="z-20 mb-6 flex items-center space-x-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
          <User className="text-gray-600" size={28} />
        </div>
        <h2 className="text-lg font-semibold">RUPESH ARJUN</h2>
      </div>
      <nav className="flex flex-col space-y-4 text-sm">
        <a
          href="/create-post"
          className="border-b border-white/30 pb-2 transition hover:text-gray-300"
        >
          Create Post
        </a>
        <a
          href="#"
          className="border-b border-white/30 pb-2 transition hover:text-gray-300"
        >
          Services
        </a>
        <a
          href="/notification"
          className="border-b border-white/30 pb-2 transition hover:text-gray-300"
        >
          Notifications
        </a>
        <a href="" className="pb-2 transition hover:text-gray-300">
          Log in/Sign in
        </a>
      </nav>
    </aside>
  );
};

export default ProfileSidebar;
