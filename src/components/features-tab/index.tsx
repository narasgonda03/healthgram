'use client';
import { useState } from 'react';
import Following from './tabs/following';
import Koms_Crs_top10 from './tabs/koms-crs-top10s';
import Overview from './tabs/overview';
import Postes from './tabs/postes';
import TrophyCase from './tabs/trophy-case';
import LocalLegends from './tabs/localLegends';

const FeaturesTab = [
  'Overview',
  // 'Trophy case',
  'Following',
  // 'KOMs / CRs / Top 10s',
  // 'Local Legends',
  // 'Posts',
];

export default function ProfileFeaturesTab() {
  const [activeTab, setActiveTab] = useState('Overview');
  return (
    <>
      <div className="border-b">
        <div className="flex space-x-6 p-4">
          {FeaturesTab.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`border-b-2 py-2 text-xl font-medium transition-colors ${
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
      <div className="mt-4 p-4">
        {activeTab === 'Overview' && <Overview />}
        {activeTab === 'Trophy case' && <TrophyCase />}
        {activeTab === 'Following' && <Following />}
        {activeTab === 'KOMs / CRs / Top 10s' && <Koms_Crs_top10 />}
        {activeTab === 'Local Legends' && <LocalLegends />}
        {activeTab === 'Posts' && <Postes />}
      </div>
    </>
  );
}
