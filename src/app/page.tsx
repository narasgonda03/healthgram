'use client';
import dynamic from 'next/dynamic';

import HealthGramHomePage from '@/components/healthgram';
import React from 'react';

const LiveLocationMap = dynamic(() => import('../components/LiveLocationMap'), {
  ssr: false,
});

export default function Home() {
  return (
    <div>
      <HealthGramHomePage />
      <LiveLocationMap />
      {/* <Map /> */}
    </div>
  );
}
