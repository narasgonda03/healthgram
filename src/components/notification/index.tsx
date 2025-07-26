'use client';

import ProfileCard from './Cards';
import TabsSection from './tabsSection';

export default function NotificationPage() {
  return (
    <div className="flex min-h-screen flex-col gap-8 bg-[#f6f7fb] p-6 md:flex-row">
      <ProfileCard />
      <TabsSection />
    </div>
  );
}
