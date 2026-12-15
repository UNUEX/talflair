//components/SkeletonCard.tsx
"use client";

import React from 'react';

const SkeletonCard: React.FC = () => (
  <div className="bg-gray-900/30 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/50 animate-pulse">
    <div className="flex justify-between items-start mb-4">
      <div className="flex items-center">
        <div className="w-12 h-12 bg-gray-800/50 rounded-xl mr-3"></div>
        <div>
          <div className="h-6 bg-gray-800/50 rounded w-32 mb-2"></div>
          <div className="h-4 bg-gray-800/50 rounded w-24"></div>
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-6 bg-gray-800/50 rounded w-16"></div>
        <div className="h-4 bg-gray-800/50 rounded w-12"></div>
      </div>
    </div>

    <div className="space-y-3 mb-4">
      <div className="h-4 bg-gray-800/50 rounded"></div>
      <div className="h-4 bg-gray-800/50 rounded w-5/6"></div>
    </div>

    <div className="flex justify-between mb-4">
      <div className="h-4 bg-gray-800/50 rounded w-16"></div>
      <div className="h-4 bg-gray-800/50 rounded w-12"></div>
    </div>

    <div className="flex flex-wrap gap-2 mb-6">
      <div className="h-6 bg-gray-800/50 rounded w-12"></div>
      <div className="h-6 bg-gray-800/50 rounded w-16"></div>
      <div className="h-6 bg-gray-800/50 rounded w-14"></div>
    </div>

    <div className="flex justify-between items-center">
      <div className="h-8 bg-gray-800/50 rounded w-20"></div>
      <div className="flex space-x-2">
        <div className="h-8 w-8 bg-gray-800/50 rounded-full"></div>
        <div className="h-8 w-8 bg-gray-800/50 rounded-full"></div>
        <div className="h-8 w-8 bg-gray-800/50 rounded-full"></div>
      </div>
    </div>
  </div>
);

export default SkeletonCard;