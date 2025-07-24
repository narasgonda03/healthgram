import { useState } from 'react';
import Top10s from './Top10s';
import KOMsCRs from './KOMsCRs';

const tab = ['KOMs / CRs', 'Top 10s'];

export default function Koms_Crs_top10() {
  const [activeTab, setActiveTab] = useState('KOMs / CRs');

  return (
    <>
      <div className="flex gap-6">
        {tab.map((current) => (
          <button
            key={current}
            onClick={() => setActiveTab(current)}
            className={`border-b-2 py-2 text-xl font-medium transition-colors ${
              activeTab === current
                ? 'border-blue-500 text-black'
                : 'border-transparent text-gray-600 hover:text-black'
            }`}
          >
            {current}
          </button>
        ))}
      </div>
      <div className="mt-4 p-4">
        {activeTab === 'KOMs / CRs' && <KOMsCRs />}
        {activeTab === 'Top 10s' && <Top10s />}
      </div>
    </>
  );
}
