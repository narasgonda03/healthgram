// src/app/map/page.tsx
'use client';

import LiveLocationMap from '@/components/map/LiveLocationMap';

export default function MapPage() {
  return (
    <div className="h-screen w-full">
      <LiveLocationMap />
    </div>
  );
}
