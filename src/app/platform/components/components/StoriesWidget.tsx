// platform/components/components/StoriesWidget.tsx
import React from "react";
import { FiPlus } from "react-icons/fi";

const StoriesWidget: React.FC = () => {
  const stories = [
    { id: 1, name: "Wade Black", image: "/img/contact.png" },
    { id: 2, name: "Anna Smith", image: "/img/user.jpg" },
    { id: 3, name: "John Doe", image: "/img/robert.jpg" },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4">
      <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100">Stories</h3>
      
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {/* Add Your Story */}
        <div className="flex flex-col items-center space-y-2 cursor-pointer flex-shrink-0">
          <div className="w-20 h-20 rounded-full border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center bg-gray-100 dark:bg-gray-700">
            <FiPlus className="text-gray-400 dark:text-gray-500" size={28} />
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400">Add Your Story</span>
        </div>
        
        {/* User Stories */}
        {stories.map((story) => (
          <div key={story.id} className="flex flex-col items-center space-y-2 cursor-pointer flex-shrink-0">
            <div className="w-20 h-20 rounded-full border-2 border-indigo-500 p-0.5">
              <img 
                src={story.image} 
                alt={story.name} 
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">{story.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoriesWidget;