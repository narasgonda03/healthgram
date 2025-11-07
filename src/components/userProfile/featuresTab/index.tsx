'use client';
import { useState } from 'react';
// import Koms_Crs_top10 from './tabs/koms-crs-top10s';
import Overview from '../overview';
// import Postes from './tabs/postes';
// import TrophyCase from './tabs/trophy-case';
// import LocalLegends from './tabs/localLegends';
import { UseInfiniteQueryResult } from '@tanstack/react-query';

const FeaturesTab = [
  'Overview',
  //   'Following',
  // 'Trophy case',
  // 'KOMs / CRs / Top 10s',
  // 'Local Legends',
  // 'Posts',
];

interface ProfileFeaturesTabProps {
  user: any;
  activitiesQuery: UseInfiniteQueryResult<any, Error>;
  filteredActivities: any[];
  selectedDate: Date | null;
}

export default function ProfileFeaturesTab({
  user,
  activitiesQuery,
  filteredActivities,
  selectedDate,
}: ProfileFeaturesTabProps) {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <>
      <div className="overflow-x-auto border-b">
        <div className="flex min-w-max space-x-4 sm:space-x-6">
          {FeaturesTab.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap border-b-2 py-2 text-lg font-medium transition-colors sm:text-xl ${
                activeTab === tab
                  ? 'border-blue-500 text-black'
                  : 'border-transparent text-gray-600 hover:text-black'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4">
        {activeTab === 'Overview' && (
          <Overview
            user={user}
            activitiesQuery={activitiesQuery}
            filteredActivities={filteredActivities}
            selectedDate={selectedDate}
          />
        )}
        {/* {activeTab === 'Trophy case' && <TrophyCase user={user} />} */}
        {/* {activeTab === 'Following' && <Following user={user} />} */}
        {/* {activeTab === 'KOMs / CRs / Top 10s' && <Koms_Crs_top10 user={user} />}
        {activeTab === 'Local Legends' && <LocalLegends user={user} />}
        {activeTab === 'Posts' && <Postes user={user} />} */}
      </div>
    </>
  );
}
