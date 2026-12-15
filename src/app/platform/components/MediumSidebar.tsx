// platform/components/MediumSidebar.tsx
import React from "react";
import { FiShoppingBag, FiPlus } from "react-icons/fi";

interface MediumSidebarProps {
  rightCollapsed: boolean;
  leftCollapsed: boolean;
}

const MediumSidebar: React.FC<MediumSidebarProps> = ({ rightCollapsed, leftCollapsed }) => {
  const stories = [
    { id: 1, name: "Wade Black", image: "/img/contact.png" },
    { id: 2, name: "Anna Smith", image: "/img/user.jpg" },
    { id: 3, name: "John Doe", image: "/img/robert.jpg" },
  ];

  const marketplaceItems = [
    { id: 1, label: "Most Recent" },
    { id: 2, label: "Marketplace" },
    { id: 3, label: "Groups" },
    { id: 4, label: "Watch" },
    { id: 5, label: "See More" },
  ];

  // Определяем позицию в зависимости от состояния обоих сайдбаров
  const getPositionClasses = () => {
    // Позиция справа в зависимости от правого сайдбара
    const rightPosition = rightCollapsed ? 'right-16' : 'right-80';
    
    // Отступ слева в зависимости от левого сайдбара
    const leftMargin = leftCollapsed ? 'ml-20' : 'ml-64';
    
    return `${rightPosition} ${leftMargin}`;
  };

  return (
    <aside 
      className={`hidden xl:flex flex-col fixed top-16 h-[calc(100vh-4rem)] w-64 bg-transparent z-20 transition-all duration-300 ${getPositionClasses()}`}
    >
      {/* Stories Section */}
      <div className="mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4">
          <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">Stories</h3>
          
          <div className="flex space-x-4 overflow-x-auto pb-2">
            {/* Add Your Story */}
            <div className="flex flex-col items-center space-y-2 cursor-pointer flex-shrink-0 hover:opacity-90 transition-opacity">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center bg-gray-100 dark:bg-gray-700">
                <FiPlus className="text-gray-400 dark:text-gray-500" size={22} />
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-400">Add Story</span>
            </div>
            
            {/* User Stories */}
            {stories.map((story) => (
              <div key={story.id} className="flex flex-col items-center space-y-2 cursor-pointer flex-shrink-0 group">
                <div className="w-16 h-16 rounded-full border-2 border-indigo-500 p-0.5 group-hover:border-indigo-600 transition-colors">
                  <img 
                    src={story.image} 
                    alt={story.name} 
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <span className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-[70px]">
                  {story.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marketplace Section */}
      <div className="flex-1 overflow-y-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4">
          <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">Marketplace</h3>
          <div className="space-y-2">
            {marketplaceItems.map((item) => (
              <div 
                key={item.id} 
                className="flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center mr-3 group-hover:bg-indigo-200 dark:group-hover:bg-indigo-800 transition-colors">
                  <FiShoppingBag className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <span className="text-gray-700 dark:text-gray-300 text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Optional: Quick Stats or Additional Widgets */}
        <div className="mt-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4">
          <h3 className="font-semibold text-lg mb-3 text-gray-900 dark:text-gray-100">Quick Stats</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Online Friends</span>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">12</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">New Posts</span>
              <span className="font-semibold text-green-600 dark:text-green-400">5</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Unread Messages</span>
              <span className="font-semibold text-red-600 dark:text-red-400">3</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default MediumSidebar;