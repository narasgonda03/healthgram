'use client';
import { useState } from 'react';
import { Menu, HeartPulse, X, Map } from 'lucide-react';
import ProfileSidebar from '../sidebar/profileSidebar';
import Link from 'next/link';

const Header: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <header className="relative flex w-full items-center justify-between bg-white px-6 py-3 shadow-md">
      <button
        className="rounded-full bg-indigo-900 p-3 text-white shadow-md transition hover:bg-indigo-800"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <Link href="/healthgram">
        <div className="flex items-center space-x-2">
          <HeartPulse className="text-red-500" size={22} />
          <span className="text-sm font-medium text-gray-800">Healthgram</span>
        </div>
      </Link>
      <Link href="/map">
        <button className="rounded-full bg-indigo-900 p-3 text-white shadow-md transition hover:bg-indigo-800">
          <Map size={20} />
        </button>
      </Link>
      {isSidebarOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[280px]">
          <ProfileSidebar />
        </div>
      )}
    </header>
  );
};

export default Header;
