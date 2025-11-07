'use client';

import { useAuth } from '@/hooks/auth/auth.action';
import Link from 'next/link';
import { useLogout } from '@/hooks/auth/logout.action';

const AccountTabs = () => {
  const { data: user } = useAuth().user;
  const { logout } = useLogout();

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <div className="grid grid-cols-4 gap-2">
        {user && user?.type === 'customer' && (
          <Link href="user-dashboard">
            <div className="box-shadow flex h-full flex-col items-center gap-1 rounded-md bg-white p-3 desktop:flex-row desktop:gap-2 desktop:p-4">
              <img
                src={'/Assets/user.png'}
                className="size-[49px] desktop:size-20"
                alt="Profile"
              />
              <p className="w-full break-words text-center text-title desktop:text-desktop-title">
                Profile
              </p>
            </div>
          </Link>
        )}
        {user?.type === 'customer' && (
          <Link href="edit-profile">
            <div className="box-shadow flex h-full flex-col items-center gap-1 rounded-md bg-white p-3 desktop:flex-row desktop:gap-2 desktop:p-4">
              <img
                src={'/Assets/editProfile.svg'}
                className="size-[49px] desktop:size-20"
                alt="Edit Profile"
              />
              <p className="w-full break-words text-center text-title desktop:text-desktop-title">
                Edit Profile
              </p>
            </div>
          </Link>
        )}
        {user?.type === 'customer' && (
          <Link href="notification">
            <div className="box-shadow flex h-full flex-col items-center gap-1 rounded-md bg-white p-3 desktop:flex-row desktop:gap-2 desktop:p-4">
              <img
                src={'/Assets/notification.png'}
                className="size-[49px] desktop:size-20"
                alt="notifications"
              />
              <p className="w-full break-words text-center text-title desktop:text-desktop-title">
                Notifications
              </p>
            </div>
          </Link>
        )}
        {/* Logout Button */}
        <div
          className="box-shadow flex h-full cursor-pointer flex-col items-center gap-1 rounded-md bg-white p-3 desktop:flex-row desktop:gap-2 desktop:p-4"
          onClick={handleLogout}
        >
          <img
            src="/Assets/logout.png"
            className="size-[49px] desktop:size-20"
            loading="lazy"
            alt={'Logout'}
          />
          <p className="w-full break-words text-center text-title desktop:text-desktop-title">
            Logout
          </p>
        </div>
      </div>
    </>
  );
};

export default AccountTabs;
