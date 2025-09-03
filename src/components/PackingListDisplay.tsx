import React from 'react';
import { FaHiking } from 'react-icons/fa';
import { MdError } from 'react-icons/md';
import { PackingListGroup } from './PackingListGroup';
import { Icon } from '../utils/iconUtils';

interface PackingListItem {
  item: string;
  weight: number;
  category: string;
}

interface PackingListData {
  essential?: PackingListItem[];
  optional?: PackingListItem[];
  luxury?: PackingListItem[];
}

interface PackingListResponse extends PackingListData {
  error?: string;
}

interface PackingListDisplayProps {
  packingList: PackingListResponse | null;
  owned: { [key: string]: boolean };
  onToggleOwned: (item: string) => void;
  totalWeight: number;
  ownedWeight: number;
}

export const PackingListDisplay: React.FC<PackingListDisplayProps> = ({
  packingList,
  owned,
  onToggleOwned,
  totalWeight,
  ownedWeight,
}) => {
  if (packingList?.error) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="text-center py-8">
          <Icon component={MdError} className="text-red-500 text-6xl mb-4 mx-auto" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Error</h3>
          <p className="text-red-600">{packingList.error}</p>
        </div>
      </div>
    );
  }

  if (!packingList) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="text-center py-12">
          <Icon component={FaHiking} className="text-gray-300 text-6xl mb-4 mx-auto" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Ready to Pack?
          </h3>
          <p className="text-gray-600">
            Fill out your trip details and get personalized recommendations!
          </p>
        </div>
      </div>
    );
  }

  const getGroupItems = (group: string): PackingListItem[] => {
    const groupKey = group as keyof PackingListData;
    return packingList[groupKey] || [];
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          Your Packing List
        </h2>
        <div className="text-sm text-gray-500">
          Need to pack:{" "}
          <span className="font-semibold">
            {(totalWeight - ownedWeight).toFixed(1)}kg
          </span>
        </div>
      </div>

      {["essential", "optional", "luxury"].map((group) => (
        <PackingListGroup
          key={group}
          group={group}
          items={getGroupItems(group)}
          owned={owned}
          onToggleOwned={onToggleOwned}
        />
      ))}
    </div>
  );
};