//components/StartupCard.tsx
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { 
  FaMapMarkerAlt, FaMoneyBillWave, FaUsers, FaRocket, 
  FaChartLine, FaTrophy, FaHeart, FaShare, FaHandshake,
  FaStar
} from 'react-icons/fa';

interface TeamMember {
  name: string;
  role: string;
  linkedin?: string;
}

interface StartupMetrics {
  growth: number;
  teamSize: number;
  mrr?: number;
  users?: number;
  revenue?: number;
}

interface Startup {
  _id: string;
  name: string;
  description: string;
  stage: "idea" | "prototype" | "launch" | "scale";
  industry: string[];
  funding: number;
  team: TeamMember[];
  metrics: StartupMetrics;
  investors: string[];
  accelerators: string[];
  status: "active" | "fundraising" | "acquired" | "closed";
  logo?: string;
  website?: string;
  founded: string;
  location: string;
  rating: number;
  traction: string[];
  fundingRound: string;
  matchingInvestors: string[];
  views: number;
  likes: number;
  shares: number;

}

interface StartupCardProps {
  startup: Startup;
  onClick?: (id: string) => void;
}

const StartupCard: React.FC<StartupCardProps> = ({ startup, onClick }) => {
  const stageIcons = {
    idea: <FaRocket className="text-yellow-400" />,
    prototype: <FaRocket className="text-blue-400" />,
    launch: <FaChartLine className="text-green-400" />,
    scale: <FaTrophy className="text-purple-400" />
  };

  const statusColors = {
    active: "bg-green-500/20 text-green-400",
    fundraising: "bg-blue-500/20 text-blue-400",
    acquired: "bg-purple-500/20 text-purple-400",
    closed: "bg-red-500/20 text-red-400"
  };

  const handleClick = () => {
    if (onClick) {
      onClick(startup._id);
    }
  };

  return (
    <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10}>
      <motion.div
        className="relative bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/50 hover:border-fuchsia-500/50 shadow-xl hover:shadow-fuchsia-500/20 transition-all duration-500 cursor-pointer"
        whileHover={{ scale: 1.03, rotateX: 2, rotateY: 2 }}
        onClick={handleClick}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/10 to-cyan-500/10 opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
        
        <div className="relative flex justify-between items-start mb-4">
          <div className="flex items-center">
            {startup.logo ? (
              <img 
                src={startup.logo} 
                alt={startup.name} 
                className="w-12 h-12 rounded-xl mr-3 object-cover"
              />
            ) : (
              <div className="w-12 h-12 bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold mr-3">
                {startup.name.charAt(0)}
              </div>
            )}
            <div>
              <h3 className="text-xl font-bold text-white">{startup.name}</h3>
              <div className="flex items-center text-sm text-gray-400">
                <FaMapMarkerAlt className="mr-1" />
                {startup.location}
                <span className="mx-2">•</span>
                {stageIcons[startup.stage]}
                <span className="ml-1 capitalize">{startup.stage}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[startup.status]} mb-2`}>
              {startup.status === 'fundraising' ? 'Ищет инвестиции' : startup.status}
            </span>
            <div className="flex items-center bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full text-xs">
              <FaStar className="mr-1" />
              {startup.rating.toFixed(1)}
            </div>
          </div>
        </div>

        <p className="text-gray-300 mb-4 line-clamp-2">{startup.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="text-sm text-gray-300">
            <FaMoneyBillWave className="inline mr-1" />
            ${(startup.funding / 1000).toFixed(0)}K • {startup.fundingRound}
          </div>
          <div className="text-sm text-gray-300">
            <FaUsers className="inline mr-1" />
            {startup.metrics.teamSize} team
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {startup.industry.slice(0, 3).map((industry, index) => (
            <span key={index} className="px-2 py-1 bg-fuchsia-500/20 text-fuchsia-400 rounded-full text-xs">
              {industry}
            </span>
          ))}
          {startup.industry.length > 3 && (
            <span className="px-2 py-1 bg-gray-700/50 text-gray-400 rounded-full text-xs">
              +{startup.industry.length - 3}
            </span>
          )}
        </div>

        <div className="flex justify-between items-center">
          <button 
            className="px-4 py-2 bg-gray-800/50 border border-gray-700/50 text-gray-300 rounded-full text-sm hover:bg-gray-700/50 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              handleClick();
            }}
          >
            Подробнее
          </button>
          <div className="flex space-x-2">
            <button 
              className="p-2 text-gray-400 hover:text-fuchsia-400 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <FaHeart />
            </button>
            <button 
              className="p-2 text-gray-400 hover:text-cyan-400 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <FaShare />
            </button>
            <button 
              className="p-2 text-gray-400 hover:text-green-400 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <FaHandshake />
            </button>
          </div>
        </div>
      </motion.div>
    </Tilt>
  );
};

export default StartupCard;