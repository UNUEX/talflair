// platform/components/components/MarketplaceWidget.tsx
import React from "react";
import { FiShoppingBag } from "react-icons/fi";

const MarketplaceWidget: React.FC = () => {
  const marketplaceItems = [
    { id: 1, label: "Most Recent" },
    { id: 2, label: "Marketplace" },
    { id: 3, label: "Groups" },
    { id: 4, label: "Watch" },
    { id: 5, label: "See More" },
    { id: 6, label: "See More" },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4">
      <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">Marketplace</h3>
      <div className="space-y-2">
        {marketplaceItems.map((item) => (
          <div key={item.id} className="flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center mr-3">
              <FiShoppingBag className="text-indigo-600 dark:text-indigo-400" />
            </div>
            <span className="text-gray-700 dark:text-gray-300">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketplaceWidget;