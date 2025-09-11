'use client';

import dynamic from 'next/dynamic';

// Load Map dynamically to prevent SSR issues
const Map = dynamic(() => import('@/components/map/LiveLocationMap'), {
  ssr: false,
});

export default function Home() {
  return (
    <div className="p-4">
      <h1 className="mb-4 text-xl font-bold">My Map</h1>
      <Map />
    </div>
  );
}
