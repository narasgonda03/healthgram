'use client';

import Header from '../healthgram/header';
import Profile from '../healthgram/profile';
// import ProfileCard from './Cards';
import TabsSection from './tabsSection';

export default function NotificationPage() {
  return (
    <div className="w-full lg:sticky">
      <Header />
      <div className="flex min-h-screen flex-col gap-8 p-6 md:flex-row">
        <div className="hidden h-[407px] w-full rounded-lg opacity-100 lg:sticky lg:top-24 lg:block lg:w-[422px]">
          <Profile />
        </div>
        <TabsSection />
      </div>
    </div>
  );
}
