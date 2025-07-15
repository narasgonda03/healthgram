'use client';

import ProfileCard from './Cards';
import TabsSection from './tabsSection';

export default function NotificationPage() {
  return (
    <div className="min-h-screen bg-[#f6f7fb] flex flex-col md:flex-row gap-8 p-6">
      <ProfileCard />
      <TabsSection />
    </div>
  );
}
