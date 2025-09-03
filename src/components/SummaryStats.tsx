import React from 'react';
import { FaWeight, FaCheckCircle } from 'react-icons/fa';
import { MdAssessment } from 'react-icons/md';

interface SummaryStatsProps {
  totalWeight: number;
  ownedWeight: number;
}

const Icon = ({ component, ...props }: { component: any; [key: string]: any }) => 
  React.createElement(component, props);

export const SummaryStats = ({ totalWeight, ownedWeight }: SummaryStatsProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-4">
        <Icon component={MdAssessment} className="text-lg mr-2 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Summary</h3>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <Icon component={FaWeight} className="w-6 h-6 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-blue-600">
            {totalWeight.toFixed(1)}kg
          </div>
          <div className="text-sm text-gray-600">Total Weight</div>
        </div>
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <Icon component={FaCheckCircle} className="w-6 h-6 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-green-600">
            {ownedWeight.toFixed(1)}kg
          </div>
          <div className="text-sm text-gray-600">Already Own</div>
        </div>
      </div>
    </div>
  );
};