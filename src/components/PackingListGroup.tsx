import { PackingListItem } from './PackingListItem';
import { getGroupIcon, getGroupColor } from '../utils/iconUtils';

interface PackingListGroupProps {
  group: string;
  items: Array<{
    item: string;
    weight: number;
    category: string;
  }>;
  owned: { [key: string]: boolean };
  onToggleOwned: (item: string) => void;
}

export const PackingListGroup = ({
  group,
  items,
  owned,
  onToggleOwned,
}: PackingListGroupProps) => {
  if (!items?.length) return null;

  return (
    <div className={`border-2 rounded-lg p-4 mb-4 ${getGroupColor(group)}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center">
          {getGroupIcon(group)}
          <h3 className="font-semibold text-gray-900 capitalize ml-2">
            {group}
          </h3>
        </div>
        <span className="text-sm text-gray-500">
          {items.length} items
        </span>
      </div>

      <div className="space-y-2">
        {items.map((item, idx) => (
          <PackingListItem
            key={item.item + idx}
            item={item}
            isOwned={!!owned[item.item]}
            onToggleOwned={onToggleOwned}
          />
        ))}
      </div>
    </div>
  );
};