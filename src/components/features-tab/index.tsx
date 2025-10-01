'use client';
import Following from './tabs/following';
import Koms_Crs_top10 from './tabs/koms-crs-top10s';
import Overview from './tabs/overview';
import Postes from './tabs/postes';
import TrophyCase from './tabs/trophy-case';
import LocalLegends from './tabs/localLegends';
import Followers from './tabs/followers';

const FeaturesTab = [
  'Overview',
  'Following',
  'Followers',
  // 'Trophy case',
  // 'KOMs / CRs / Top 10s',
  // 'Local Legends',
  // 'Posts',
];

interface ProfileFeaturesTabProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  filteredActivities?: any[];
  selectedDate?: Date | null;
}

export default function ProfileFeaturesTab({
  activeTab,
  setActiveTab,
  filteredActivities = [],
  selectedDate = null,
}: ProfileFeaturesTabProps) {
  return (
    <>
      <div className="border-b">
        <div className="flex space-x-6">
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

      <div className="mt-4">
        {activeTab === 'Overview' && (
          <Overview
            filteredActivities={filteredActivities}
            selectedDate={selectedDate}
          />
        )}
        {activeTab === 'Trophy case' && <TrophyCase />}
        {activeTab === 'Following' && <Following />}
        {activeTab === 'Followers' && <Followers />}
        {activeTab === 'KOMs / CRs / Top 10s' && <Koms_Crs_top10 />}
        {activeTab === 'Local Legends' && <LocalLegends />}
        {activeTab === 'Posts' && <Postes />}
      </div>
    </>
  );
}
