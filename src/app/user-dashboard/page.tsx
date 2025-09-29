'use client';
import { Suspense } from 'react';
import UserProfileDashboard from '@/components/user-dashboard';

export default function UserDashboardPage() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        {' '}
        <UserProfileDashboard />
      </Suspense>
    </div>
  );
}
