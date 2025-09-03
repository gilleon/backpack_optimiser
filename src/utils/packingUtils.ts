interface PackingListItem {
  item: string;
  weight: number;
  category: string;
}

interface PackingListResponse {
  essential?: PackingListItem[];
  optional?: PackingListItem[];
  luxury?: PackingListItem[];
}

export const calculateTotalWeight = (packingList: PackingListResponse | null): number => {
  if (!packingList) return 0;
  
  let total = 0;
  ["essential", "optional", "luxury"].forEach(group => {
    if (packingList[group as keyof PackingListResponse]) {
      total += packingList[group as keyof PackingListResponse]!.reduce(
        (sum: number, item: PackingListItem) => sum + item.weight, 
        0
      );
    }
  });
  return total;
};

export const calculateOwnedWeight = (
  packingList: PackingListResponse | null, 
  owned: { [key: string]: boolean }
): number => {
  if (!packingList) return 0;
  
  let total = 0;
  ["essential", "optional", "luxury"].forEach(group => {
    if (packingList[group as keyof PackingListResponse]) {
      total += packingList[group as keyof PackingListResponse]!
        .filter((item: PackingListItem) => owned[item.item])
        .reduce((sum: number, item: PackingListItem) => sum + item.weight, 0);
    }
  });
  return total;
};

export const getItemCount = (packingList: PackingListResponse | null, group: string): number => {
  return packingList?.[group as keyof PackingListResponse]?.length || 0;
};