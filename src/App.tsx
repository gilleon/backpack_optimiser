import React from 'react';
import { Header } from './components/Header';
import { TripForm } from './components/TripForm';
import { SummaryStats } from './components/SummaryStats';
import { PackingListDisplay } from './components/PackingListDisplay';
import { usePackingList } from './hooks/usePackingList';
import { calculateTotalWeight, calculateOwnedWeight } from './utils/packingUtils';

function App() {
  const { packingList, loading, owned, generatePackingList, toggleOwned } = usePackingList();
  
  const totalWeight = calculateTotalWeight(packingList);
  const ownedWeight = calculateOwnedWeight(packingList, owned);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <TripForm onSubmit={generatePackingList} loading={loading} />
            
            {packingList && !packingList.error && (
              <SummaryStats totalWeight={totalWeight} ownedWeight={ownedWeight} />
            )}
          </div>

          <div className="space-y-6">
            <PackingListDisplay
              packingList={packingList}
              owned={owned}
              onToggleOwned={toggleOwned}
              totalWeight={totalWeight}
              ownedWeight={ownedWeight}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
