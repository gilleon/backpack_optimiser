import { useState } from 'react';

interface PackingListItem {
  item: string;
  weight: number;
  category: string;
}

interface PackingListResponse {
  essential?: PackingListItem[];
  optional?: PackingListItem[];
  luxury?: PackingListItem[];
  error?: string;
}

export const usePackingList = () => {
  const [packingList, setPackingList] = useState<PackingListResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [owned, setOwned] = useState<{ [key: string]: boolean }>({});

  const generatePackingList = async (
    tripType: string,
    climate: string,
    weightLimit: number,
    destination: string
  ) => {
    setLoading(true);
    setPackingList(null);
    setOwned({});

    try {
      const res = await fetch("http://localhost:4000/api/packing-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tripType, climate, weightLimit, destination }),
      });
      const data = await res.json();
      setPackingList(data);
    } catch (err) {
      setPackingList({ error: "Failed to fetch packing list." });
    }
    setLoading(false);
  };

  const toggleOwned = (item: string) => {
    setOwned((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  return {
    packingList,
    loading,
    owned,
    generatePackingList,
    toggleOwned,
  };
};