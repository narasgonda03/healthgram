import React from 'react';
// import Sidebar from './sidebar';
import Link from 'next/link';
import User from './user';
import { env } from '@/lib/config/env';

const Navbar: React.FC = () => {
  const homeUrl = env.NEXT_PUBLIC_MAIN_APP_URL;
  const healthEventsUrl = `${homeUrl}/health-events`;

  return (
    <div className="sticky left-0 top-0 z-50 mb-5 flex w-screen items-center justify-center bg-white desktop:shadow-shadow">
      <div className="flex w-full max-w-[1440px] items-center gap-7 bg-primary-600 px-4 py-4 desktop:justify-between desktop:bg-white desktop:py-2">
        <div className="flex items-center justify-center desktop:hidden">
          {/* <Sidebar /> */}
        </div>
        <Link href={homeUrl}>
          <img
            src="/Assets/logoHorizontal.svg"
            className="h-[38px] desktop:hidden"
            alt="HFP"
          />
          <img
            src="/Assets/logoDesktop.svg"
            className="hidden w-[98px] desktop:block"
            alt="HFP"
          />
        </Link>
        <div className="hidden items-center gap-24 text-desktop-heading-1 text-primary-600 desktop:flex">
          <Link href={homeUrl}>Home</Link>
          {/* <Link href={'/service-coming-soon'}>Healthgram</Link> */}
          <Link href={healthEventsUrl}>Health Events</Link>
          <Link href={homeUrl}>HealthGram</Link>
        </div>
        <div className="hidden desktop:block">
          <User />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
