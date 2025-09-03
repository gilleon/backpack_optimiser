import { getCategoryIcon, getCategoryColor } from '../utils/iconUtils';

interface PackingListItemProps {
  item: {
    item: string;
    weight: number;
    category: string;
  };
  isOwned: boolean;
  onToggleOwned: (item: string) => void;
}

export const PackingListItem = ({ 
  item, 
  isOwned, 
  onToggleOwned 
}: PackingListItemProps) => {
  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-lg hover:shadow-sm transition-shadow">
      <div className="flex items-center flex-1">
        <input
          type="checkbox"
          checked={isOwned}
          onChange={() => onToggleOwned(item.item)}
          className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <div className="flex-1">
          <span
            className={`block ${
              isOwned ? "line-through text-gray-400" : "text-gray-900"
            }`}
          >
            {item.item}
          </span>
          <span
            className={`inline-flex items-center mt-1 px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(
              item.category
            )}`}
          >
            {getCategoryIcon(item.category)}
            <span className="ml-1">{item.category}</span>
          </span>
        </div>
      </div>
      <span className="text-sm font-medium text-gray-600 ml-2">
        {item.weight}kg
      </span>
    </div>
  );
};