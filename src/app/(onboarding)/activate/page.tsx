import Activate from '@/components/onboarding/activate';
import React, { Suspense } from 'react';

const ActivatePage: React.FC = () => {
  return (
    <Suspense>
      <Activate />
    </Suspense>
  );
};

export default ActivatePage;
