//app/business
"use client";
import React, { useState, Suspense, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from "framer-motion";
import { Disclosure } from "@headlessui/react";
import { Tooltip } from "react-tooltip";
import Tilt from "react-parallax-tilt";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  LineElement,
  PointElement,
  ArcElement,
  Title, 
  Tooltip as ChartTooltip,
  Legend
} from "chart.js";
import { 
  FaSearch, FaLightbulb, FaRocket, FaChartLine, FaFileAlt, FaBook, 
  FaUniversity, FaUserTie, FaCalculator, FaExternalLinkAlt, 
  FaChevronDown, FaUsers, FaGlobe, FaStar, FaMoneyBillWave, FaCalendarAlt,
  FaFilter, FaPlay, FaHeart, FaShare, FaComment, FaAward,
  FaMapMarkerAlt, FaIndustry, FaSeedling, FaMobileAlt, FaShieldAlt,
  FaRegCompass, FaNetworkWired, FaCog, FaUserFriends, FaNewspaper,
  FaTrophy, FaFire, FaBullseye, FaVideo, FaMicrophone, FaChartBar,
  FaGraduationCap, FaHandshake, FaCalendar, FaComments, FaUserPlus,
  FaCheckCircle, FaClock, FaRegCalendarCheck, FaChartPie, FaRss, FaRobot,FaEye,FaDownload,
  FaRegBell,
  FaPlus
} from "react-icons/fa";
import AIAssistant from "@/components/ai-assistant";
import Sidebar from "@/components/sidebar";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, ChartTooltip, Legend);

// Extended TypeScript Interfaces
interface Startup {
  id: string;
  name: string;
  description: string;
  stage: "idea" | "prototype" | "launch" | "scale";
  industry: string[];
  funding: number;
  team: TeamMember[];
  pitchVideo?: string;
  metrics: StartupMetrics;
  investors: string[];
  accelerators: string[];
  status: "active" | "fundraising" | "acquired" | "closed";
  logo?: string;
  website?: string;
  founded: string;
  location: string;
  rating: number;
  reviews: Review[];
  traction: string[];
  fundingRound: string;
  matchingInvestors: string[];
}

interface TeamMember {
  name: string;
  role: string;
  linkedin?: string;
}

interface StartupMetrics {
  mrr?: number;
  users?: number;
  growth: number;
  teamSize: number;
  revenue?: number;
  cac?: number;
  ltv?: number;
}

interface Investor {
  id: string;
  name: string;
  type: "vc" | "angel" | "corporate" | "crowdfunding";
  focus: string[];
  stages: string[];
  avgInvestment: number;
  portfolio: string[];
  location: string;
  website: string;
  rating: number;
  description: string;
  totalInvestments: number;
  recentDeals: Deal[];
  minCheck: number;
  maxCheck: number;
  contactEmail: string;
  reviewCount: number;
}

interface Deal {
  startup: string;
  amount: number;
  date: string;
  round: string;
}

interface AcceleratorProgram {
  id: string;
  name: string;
  organization: string;
  description: string;
  deadline: string;
  duration: string;
  funding: string;
  equity: string;
  benefits: string[];
  focus: string[];
  website: string;
  rating: number;
  reviews: Review[];
  region: string;
  logo?: string;
  applicationLink: string;
  nextCohort: string;
  alumni: string[];
  acceptanceRate: string;
}

interface Review {
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  readTime: number;
  image?: string;
  type: "article" | "interview" | "case-study" | "research" | "guide" | "infographic";
  featured: boolean;
  views: number;
  likes: number;
}

interface CommunityMember {
  id: string;
  name: string;
  role: string;
  expertise: string[];
  startups: string[];
  location: string;
  avatar?: string;
  linkedin?: string;
  rating: number;
  reviewCount: number;
  availableFor: string[];
  skills: string[];
}

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  type: "online" | "offline";
  location?: string;
  link?: string;
  organizer: string;
  category: string;
  attendees: number;
  maxAttendees: number;
}

interface Tool {
  id: string;
  title: string;
  icon: JSX.Element;
  description: string;
  category: string;
  premium: boolean;
  link: string;
}

// Reusable Button Component
const Button = ({ 
  children, 
  variant = "primary", 
  size = "md",
  ...props 
}: { 
  children: React.ReactNode; 
  variant?: "primary" | "secondary"; 
  size?: "sm" | "md" | "lg";
  [key: string]: any;
}) => {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <button
      className={`relative rounded-full font-semibold overflow-hidden group transition-all duration-300 ${
        variant === "primary" 
          ? "bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white" 
          : "border-2 border-fuchsia-500 text-fuchsia-500 bg-transparent"
      } ${sizeClasses[size]}`}
      {...props}
    >
      <span className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
      <span className="relative z-10 flex items-center justify-center">{children}</span>
    </button>
  );
};

// Skeleton Loader Component
const SkeletonCard = () => (
  <div className="bg-gray-900/10 rounded-2xl p-6 animate-pulse">
    <div className="h-6 bg-gray-800/20 rounded w-1/3 mb-3"></div>
    <div className="h-4 bg-gray-800/20 rounded mb-2"></div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-800/20 rounded"></div>
      <div className="h-4 bg-gray-800/20 rounded"></div>
      <div className="h-4 bg-gray-800/20 rounded"></div>
    </div>
  </div>
);

// Startup Card Component
const StartupCard = ({ startup, onClick }: { startup: Startup; onClick?: (id: string) => void }) => 
  {
  const stageIcons = {
    idea: <FaLightbulb className="text-yellow-400" />,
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

    const handleCardClick = () => {
    if (onClick) {
      onClick(startup.id);
    }
  };
   const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Останавливаем всплытие
    if (onClick) {
      onClick(startup.id);
    }
  };

return (
    <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10}>
      <motion.div
        className="relative bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/50 hover:border-fuchsia-500/50 shadow-xl hover:shadow-fuchsia-500/20 transition-all duration-500 cursor-pointer"
        whileHover={{ scale: 1.03, rotateX: 2, rotateY: 2 }}
        onClick={handleCardClick} // Добавляем клик на всю карточку
      >
        <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/10 to-cyan-500/10 opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
        
        <div className="relative flex justify-between items-start mb-4">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold mr-3">
              {startup.name.charAt(0)}
            </div>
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
              {startup.status}
            </span>
            <div className="flex items-center bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full text-xs">
              <FaStar className="mr-1" />
              {startup.rating}
            </div>
          </div>
        </div>

        <p className="text-gray-300 mb-4">{startup.description}</p>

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
          {startup.industry.slice(0, 3).map((industry) => (
            <span key={industry} className="px-2 py-1 bg-fuchsia-500/20 text-fuchsia-400 rounded-full text-xs">
              {industry}
            </span>
          ))}
          {startup.industry.length > 3 && (
            <span className="px-2 py-1 bg-gray-700/50 text-gray-400 rounded-full text-xs">
              +{startup.industry.length - 3}
            </span>
          )}
        </div>

        {startup.pitchVideo && (
          <div className="mb-4">
            <button className="flex items-center text-cyan-400 text-sm">
              <FaVideo className="mr-2" />
              Смотреть питч
            </button>
          </div>
        )}

        <div className="flex justify-between items-center">
          <Button 
            variant="secondary" 
            size="sm"
            onClick={handleButtonClick} // Используем новую функцию
          >
            Подробнее
          </Button>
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

// Investor Card Component
const InvestorCard = ({ investor }: { investor: Investor }) => {
  const typeIcons = {
    vc: <FaMoneyBillWave className="text-green-400" />,
    angel: <FaUserTie className="text-blue-400" />,
    corporate: <FaUniversity className="text-purple-400" />,
    crowdfunding: <FaUsers className="text-orange-400" />
  };

  return (
    <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10}>
      <motion.div
        className="relative bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/50 shadow-xl hover:shadow-cyan-500/20 transition-all duration-500"
        whileHover={{ scale: 1.03 }}
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center">
            <div className="text-2xl mr-3">
              {typeIcons[investor.type]}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{investor.name}</h3>
              <p className="text-sm text-gray-400">{investor.location}</p>
            </div>
          </div>
          <div className="flex items-center bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full">
            <FaStar className="mr-1" />
            {investor.rating} ({investor.reviewCount})
          </div>
        </div>

        <p className="text-gray-300 mb-4">{investor.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-400">Чек</p>
            <p className="text-white font-semibold">${(investor.minCheck / 1000).toFixed(0)}K-${(investor.maxCheck / 1000).toFixed(0)}K</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Сделок</p>
            <p className="text-white font-semibold">{investor.totalInvestments}</p>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-400 mb-2">Фокус:</p>
          <div className="flex flex-wrap gap-1">
            {investor.focus.slice(0, 3).map((focus) => (
              <span key={focus} className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs">
                {focus}
              </span>
            ))}
          </div>
        </div>

        <div className="flex space-x-3">
          <Button variant="secondary" className="flex-1">
            Отправить запрос
          </Button>
          <Button variant="primary">
            <FaExternalLinkAlt />
          </Button>
        </div>
      </motion.div>
    </Tilt>
  );
};

// Accelerator Card Component
const AcceleratorCard = ({ accelerator }: { accelerator: AcceleratorProgram }) => {
  const isDeadlineSoon = () => {
    // Simple check for deadline urgency
    return accelerator.deadline.includes("скоро") || accelerator.deadline.includes("через");
  };

  return (
    <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10}>
      <motion.div
        className="relative bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/50 hover:border-green-500/50 shadow-xl hover:shadow-green-500/20 transition-all duration-500"
        whileHover={{ scale: 1.03 }}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-white">{accelerator.name}</h3>
            <p className="text-sm text-gray-400">{accelerator.organization} • {accelerator.region}</p>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center bg-green-500/20 text-green-400 px-3 py-1 rounded-full mb-2">
              <FaStar className="mr-1" />
              {accelerator.rating}
            </div>
            {isDeadlineSoon() && (
              <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded-full text-xs">
                Скоро дедлайн
              </span>
            )}
          </div>
        </div>

        <p className="text-gray-300 mb-4">{accelerator.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-400">Финансирование</p>
            <p className="text-white font-semibold">{accelerator.funding}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Дедлайн</p>
            <p className="text-white font-semibold">{accelerator.deadline}</p>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-400 mb-2">Направления:</p>
          <div className="flex flex-wrap gap-1">
            {accelerator.focus.slice(0, 3).map((focus) => (
              <span key={focus} className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">
                {focus}
              </span>
            ))}
          </div>
        </div>

        <div className="flex space-x-3">
          <Button variant="primary" className="flex-1">
            Подать заявку
          </Button>
          <Button variant="secondary">
            <FaExternalLinkAlt />
          </Button>
        </div>
      </motion.div>
    </Tilt>
  );
};

// Article Card Component
const ArticleCard = ({ article }: { article: Article }) => {
  const typeIcons = {
    article: <FaNewspaper className="text-blue-400" />,
    interview: <FaMicrophone className="text-purple-400" />,
    "case-study": <FaChartBar className="text-green-400" />,
    research: <FaSearch className="text-orange-400" />,
    guide: <FaBook className="text-cyan-400" />,
    infographic: <FaChartPie className="text-pink-400" />
  };

  return (
    <motion.div
      className="relative bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/50 hover:border-fuchsia-500/50 shadow-xl hover:shadow-fuchsia-500/20 transition-all duration-500"
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center">
          <span className="text-lg mr-2">{typeIcons[article.type]}</span>
          <span className="px-3 py-1 bg-fuchsia-500/20 text-fuchsia-400 rounded-full text-sm">
            {article.category}
          </span>
        </div>
        <span className="text-sm text-gray-400">{article.readTime} мин</span>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-3">{article.title}</h3>
      <p className="text-gray-300 mb-4">{article.excerpt}</p>
      
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-full mr-2"></div>
          <span className="text-sm text-gray-400">{article.author}</span>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center text-sm text-gray-400">
            <FaEye className="mr-1" />
            {article.views}
          </div>
          <div className="flex items-center text-sm text-gray-400">
            <FaHeart className="mr-1" />
            {article.likes}
          </div>
          <button className="p-2 text-gray-400 hover:text-cyan-400 transition-colors">
            <FaShare />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Community Member Card
const CommunityMemberCard = ({ member }: { member: CommunityMember }) => {
  return (
    <motion.div
      className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 text-center border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300"
      whileHover={{ scale: 1.05 }}
    >
      <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-full mx-auto mb-4"></div>
      <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
      <p className="text-gray-400 text-sm mb-3">{member.role}</p>
      <div className="flex justify-center items-center mb-4">
        <div className="flex items-center bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full text-xs">
          <FaStar className="mr-1" />
          {member.rating} ({member.reviewCount})
        </div>
      </div>
      <div className="flex justify-center space-x-2 mb-4">
        {member.expertise.slice(0, 2).map((skill) => (
          <span key={skill} className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs">
            {skill}
          </span>
        ))}
      </div>
      <div className="flex justify-center space-x-2">
        <Button variant="secondary" size="sm">
          Написать
        </Button>
        <Button variant="primary" size="sm">
          <FaUserPlus />
        </Button>
      </div>
    </motion.div>
  );
};

// Event Card Component
const EventCard = ({ event }: { event: Event }) => {
  const eventDate = new Date(event.date);
  const isUpcoming = eventDate > new Date();

  return (
    <motion.div
      className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/50 hover:border-fuchsia-500/50 transition-all duration-300"
      whileHover={{ scale: 1.03 }}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-white mb-1">{event.title}</h3>
          <p className="text-sm text-gray-400">{event.organizer}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs ${isUpcoming ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
          {isUpcoming ? 'Предстоящее' : 'Прошедшее'}
        </span>
      </div>
      
      <p className="text-gray-300 text-sm mb-4">{event.description}</p>
      
      <div className="flex justify-between items-center text-sm text-gray-400 mb-4">
        <div className="flex items-center">
          <FaCalendar className="mr-2" />
          {eventDate.toLocaleDateString('ru-RU')}
        </div>
        <div className="flex items-center">
          <FaUsers className="mr-2" />
          {event.attendees}/{event.maxAttendees}
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <span className="px-2 py-1 bg-fuchsia-500/20 text-fuchsia-400 rounded-full text-xs">
          {event.category}
        </span>
        <Button variant="secondary" size="sm">
          {isUpcoming ? 'Зарегистрироваться' : 'Смотреть запись'}
        </Button>
      </div>
    </motion.div>
  );
};

// Tool Card Component
const ToolCard = ({ tool }: { tool: Tool }) => {
  return (
    <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10}>
      <motion.div
        className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/50 hover:border-fuchsia-500/50 shadow-xl hover:shadow-fuchsia-500/20 transition-all duration-500"
        whileHover={{ scale: 1.05 }}
      >
        <div className="flex justify-between items-start mb-4">
          <div className="text-3xl text-fuchsia-400">{tool.icon}</div>
          {tool.premium && (
            <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs">
              Premium
            </span>
          )}
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{tool.title}</h3>
        <p className="text-gray-300 mb-4">{tool.description}</p>
        <Button variant={tool.premium ? "primary" : "secondary"}>
          {tool.premium ? "Премиум доступ" : "Использовать"}
        </Button>
      </motion.div>
    </Tilt>
  );
};

// Filter Component
const FilterSection = ({ title, children }: { title: string; children: React.ReactNode }) => {
  return (
    <Disclosure>
      {({ open }) => (
        <div className="border-b border-gray-700/50 last:border-b-0">
          <Disclosure.Button className="flex justify-between w-full py-4 text-left text-sm font-medium text-white focus:outline-none focus-visible:ring focus-visible:ring-fuchsia-500 focus-visible:ring-opacity-75">
            <span>{title}</span>
            <FaChevronDown 
              className={`${open ? 'transform rotate-180' : ''} w-5 h-5 text-fuchsia-400 transition-transform`} 
            />
          </Disclosure.Button>
          <Disclosure.Panel className="pb-4 text-sm text-gray-300">
            {children}
          </Disclosure.Panel>
        </div>
      )}
    </Disclosure>
  );
};
// Main Platform Component
export default function InnovateGlobalHub() {
  const [activeTab, setActiveTab] = useState("home");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [selectedStage, setSelectedStage] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const router = useRouter();
  const [startups, setStartups] = useState<Startup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  fetchStartups();
}, []);

const fetchStartups = async () => {
  try {
    setLoading(true);
    const response = await fetch('http://localhost:5000/api/startups?limit=6');
    
    if (!response.ok) {
      throw new Error('Failed to fetch startups');
    }
    
    const data = await response.json();
    
    if (data.startups && data.startups.length > 0) {
      // Преобразуем данные из API в формат интерфейса Startup
      const formattedStartups: Startup[] = data.startups.map((startup: any) => ({
        id: startup._id,
        name: startup.name,
        description: startup.description,
        stage: startup.stage as "idea" | "prototype" | "launch" | "scale",
        industry: startup.industry || [],
        funding: startup.funding || 0,
        team: startup.team || [],
        metrics: startup.metrics || { growth: 0, teamSize: 1 },
        investors: startup.investors || [],
        accelerators: startup.accelerators || [],
        status: startup.status as "active" | "fundraising" | "acquired" | "closed",
        website: startup.website,
        founded: startup.founded,
        location: startup.location,
        rating: startup.rating || 0,
        reviews: [], // API не возвращает reviews, можно оставить пустым
        traction: startup.traction || [],
        fundingRound: startup.fundingRound || 'Pre-Seed',
        matchingInvestors: startup.matchingInvestors || [],
        // Добавляем недостающие поля из API
        pitchVideo: startup.pitchVideo,
        logo: startup.logo,
        views: startup.views || 0,
        likes: startup.likes || 0,
        shares: startup.shares || 0
      }));
      
      setStartups(formattedStartups);
    } else {
      // Если API вернул пустой массив, используем демо-данные
      setStartups(getDemoStartups());
    }
  } catch (error) {
    console.error('Error fetching startups:', error);
    // При ошибке используем демо-данные
    setStartups(getDemoStartups());
  } finally {
    setLoading(false);
  }
};

  // Sample Data - In real app, this would come from API
  const getDemoStartups = (): Startup[] => {
    return [
      {
        id: "1",
        name: "NeuroTech AI",
        description: "ИИ-платформа для анализа медицинских изображений с точностью 98%",
        stage: "scale",
        industry: ["HealthTech", "AI", "Medical"],
        funding: 2500000,
        team: [
          { name: "Алексей Петров", role: "CEO" },
          { name: "Мария Иванова", role: "CTO" }
        ],
        metrics: { growth: 45, teamSize: 15, revenue: 500000, cac: 150, ltv: 1200 },
        investors: ["YC", "Sequoia"],
        accelerators: ["Y Combinator"],
        status: "fundraising",
        founded: "2022",
        location: "Силиконовая Долина",
        rating: 4.8,
        reviews: [],
        traction: ["100+ клиников", "Ежемесячный рост 25%"],
        fundingRound: "Series A",
        matchingInvestors: ["Sequoia Capital", "Andreessen Horowitz"]
      },
      {
        id: "2",
        name: "EcoCharge",
        description: "Умные зарядные станции для электромобилей с AI-оптимизацией",
        stage: "launch",
        industry: ["CleanTech", "Mobility", "Energy"],
        funding: 800000,
        team: [
          { name: "Дмитрий Смирнов", role: "Founder" }
        ],
        metrics: { growth: 120, teamSize: 8 },
        investors: ["Techstars", "Local VC"],
        accelerators: ["Techstars"],
        status: "active",
        founded: "2023",
        location: "Берлин",
        rating: 4.5,
        reviews: [],
        traction: ["50 установок", "Партнерство с Tesla"],
        fundingRound: "Seed",
        matchingInvestors: ["Climate Tech VC", "Energy Impact Partners"]
      },
      {
        id: "3",
        name: "FinSecure",
        description: "Blockchain-решение для безопасных финансовых транзакций",
        stage: "prototype",
        industry: ["FinTech", "Blockchain", "Security"],
        funding: 350000,
        team: [
          { name: "Ольга Козлова", role: "CEO" },
          { name: "Иван Новиков", role: "CTO" }
        ],
        metrics: { growth: 80, teamSize: 6 },
        investors: ["500 Startups"],
        accelerators: ["500 Global"],
        status: "fundraising",
        founded: "2023",
        location: "Сингапур",
        rating: 4.6,
        reviews: [],
        traction: ["Прототип готов", "Тестирование с 3 банками"],
        fundingRound: "Pre-Seed",
        matchingInvestors: ["Coinbase Ventures", "Binance Labs"]
      }
    ];
  };

   if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-gray-900/30 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/50 animate-pulse">
                <div className="h-6 bg-gray-800/50 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-800/50 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-800/50 rounded w-5/6 mb-4"></div>
                <div className="h-8 bg-gray-800/50 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const investors: Investor[] = [
    {
      id: "1",
      name: "Sequoia Capital",
      type: "vc",
      focus: ["AI", "Enterprise", "FinTech"],
      stages: ["seed", "series-a", "series-b"],
      avgInvestment: 5000000,
      portfolio: ["Apple", "Google", "WhatsApp"],
      location: "Силиконовая Долина",
      website: "https://sequoiacap.com",
      rating: 4.9,
      description: "Leading VC with focus on technology companies",
      totalInvestments: 150,
      recentDeals: [
        { startup: "NeuroTech AI", amount: 5000000, date: "2024-01-10", round: "Series A" }
      ],
      minCheck: 1000000,
      maxCheck: 50000000,
      contactEmail: "partners@sequoiacap.com",
      reviewCount: 47
    },
    {
      id: "2",
      name: "Y Combinator",
      type: "vc",
      focus: ["Early Stage", "Technology", "SaaS"],
      stages: ["seed"],
      avgInvestment: 500000,
      portfolio: ["Airbnb", "Dropbox", "Stripe"],
      location: "Силиконовая Долина",
      website: "https://ycombinator.com",
      rating: 4.8,
      description: "World's most prestigious startup accelerator",
      totalInvestments: 3000,
      recentDeals: [
        { startup: "EcoCharge", amount: 500000, date: "2023-11-15", round: "Seed" }
      ],
      minCheck: 125000,
      maxCheck: 1000000,
      contactEmail: "apply@ycombinator.com",
      reviewCount: 892
    },
    {
      id: "3",
      name: "Techstars",
      type: "vc",
      focus: ["FinTech", "HealthTech", "Retail"],
      stages: ["seed"],
      avgInvestment: 120000,
      portfolio: ["SendGrid", "ClassPass"],
      location: "Глобальный",
      website: "https://techstars.com",
      rating: 4.7,
      description: "Global network of accelerators",
      totalInvestments: 2500,
      recentDeals: [
        { startup: "FinSecure", amount: 120000, date: "2023-12-01", round: "Pre-Seed" }
      ],
      minCheck: 100000,
      maxCheck: 500000,
      contactEmail: "info@techstars.com",
      reviewCount: 356
    }
  ];

  // Sample accelerators data based on the provided list
  const accelerators: AcceleratorProgram[] = [
    {
      id: "1",
      name: "Y Combinator",
      organization: "YC",
      description: "Самый престижный акселератор в мире, базируется в Силиконовой долине",
      deadline: "Следующий поток: Февраль 2024",
      duration: "3 месяца",
      funding: "$500,000",
      equity: "7%",
      benefits: ["Менторство", "Доступ к сети", "Demo Day"],
      focus: ["Technology", "SaaS", "Marketplaces"],
      website: "https://ycombinator.com",
      rating: 4.9,
      reviews: [],
      region: "Северная Америка",
      applicationLink: "https://ycombinator.com/apply",
      nextCohort: "Лето 2024",
      alumni: ["Airbnb", "Dropbox", "Stripe"],
      acceptanceRate: "1-3%"
    },
    {
      id: "2",
      name: "Techstars",
      organization: "Techstars",
      description: "Глобальная сеть акселераторов с программами в нескольких локациях",
      deadline: "Разные даты по программам",
      duration: "3 месяца",
      funding: "$120,000",
      equity: "6%",
      benefits: ["Сеть менторов", "Инвестиции", "Партнерства"],
      focus: ["FinTech", "HealthTech", "Retail"],
      website: "https://techstars.com",
      rating: 4.7,
      reviews: [],
      region: "Глобальный",
      applicationLink: "https://techstars.com/apply",
      nextCohort: "Весна 2024",
      alumni: ["SendGrid", "ClassPass"],
      acceptanceRate: "~2%"
    },
    {
      id: "3",
      name: "500 Global",
      organization: "500 Global",
      description: "Глобальный венчурный фонд и акселератор с присутствием в более чем 75 странах",
      deadline: "Скоро открытие",
      duration: "4 месяца",
      funding: "$150,000",
      equity: "Не разглашается",
      benefits: ["Глобальная сеть", "Менторство", "Доступ к инвесторам"],
      focus: ["Разнообразие", "Глобальная экспансия"],
      website: "https://500.co",
      rating: 4.6,
      reviews: [],
      region: "Глобальный",
      applicationLink: "https://500.co/apply",
      nextCohort: "Весна 2024",
      alumni: ["Credit Karma", "Canva"],
      acceptanceRate: "~3%"
    }
  ];

  const articles: Article[] = [
    {
      id: "1",
      title: "10 ошибок стартапов на ранней стадии",
      excerpt: "Разбираем самые распространенные ошибки, которые совершают основатели...",
      content: "",
      author: "Анна Ковалева",
      date: "2024-01-15",
      category: "Советы",
      tags: ["стартапы", "ошибки", "советы"],
      readTime: 8,
      type: "guide",
      featured: true,
      views: 1245,
      likes: 89
    },
    {
      id: "2",
      title: "Тренды AI инвестиций в 2024",
      excerpt: "Какие направления искусственного интеллекта привлекают больше всего инвестиций...",
      content: "",
      author: "Максим Орлов",
      date: "2024-01-12",
      category: "Аналитика",
      tags: ["AI", "инвестиции", "тренды"],
      readTime: 12,
      type: "research",
      featured: true,
      views: 2107,
      likes: 156
    },
    {
      id: "3",
      title: "Интервью с основателем NeuroTech AI",
      excerpt: "Как мы построили компанию с оценкой $50M за 2 года...",
      content: "",
      author: "Редакция InnovateGlobal",
      date: "2024-01-10",
      category: "Интервью",
      tags: ["успех", "AI", "медтех"],
      readTime: 15,
      type: "interview",
      featured: false,
      views: 892,
      likes: 67
    },
    {
      id: "4",
      title: "Кейс: Почему провалился проект EcoFood",
      excerpt: "Разбор причин неудачи перспективного foodtech стартапа...",
      content: "",
      author: "Дмитрий Соколов",
      date: "2024-01-08",
      category: "Кейсы",
      tags: ["провал", "анализ", "foodtech"],
      readTime: 10,
      type: "case-study",
      featured: false,
      views: 1567,
      likes: 94
    }
  ];

  const communityMembers: CommunityMember[] = [
    {
      id: "1",
      name: "Алексей Иванов",
      role: "Основатель TechStart",
      expertise: ["AI", "SaaS", "Enterprise"],
      startups: ["NeuroTech AI"],
      location: "Силиконовая Долина",
      rating: 4.8,
      reviewCount: 23,
      availableFor: ["Менторство", "Консультации"],
      skills: ["Product Strategy", "Fundraising", "Team Building"]
    },
    {
      id: "2",
      name: "Мария Петрова",
      role: "Венчурный партнер",
      expertise: ["FinTech", "Blockchain", "Investments"],
      startups: [],
      location: "Нью-Йорк",
      rating: 4.9,
      reviewCount: 45,
      availableFor: ["Инвестиции", "Советы"],
      skills: ["Due Diligence", "Deal Structuring", "Portfolio Management"]
    },
    {
      id: "3",
      name: "Дмитрий Смирнов",
      role: "Технический директор",
      expertise: ["Backend", "DevOps", "Scalability"],
      startups: ["ScaleFast", "CloudOptima"],
      location: "Берлин",
      rating: 4.7,
      reviewCount: 18,
      availableFor: ["Технические консультации"],
      skills: ["System Architecture", "Microservices", "Cloud Infrastructure"]
    },
    {
      id: "4",
      name: "Ольга Козлова",
      role: "Product Manager",
      expertise: ["UX/UI", "Product Strategy", "Growth"],
      startups: ["UserJoy", "GrowthLab"],
      location: "Лондон",
      rating: 4.6,
      reviewCount: 31,
      availableFor: ["Product Reviews", "Career Advice"],
      skills: ["User Research", "A/B Testing", "Roadmapping"]
    }
  ];

  const events: Event[] = [
    {
      id: "1",
      title: "Demo Day: Winter 2024 Cohort",
      description: "Презентация стартапов из зимнего потока акселератора",
      date: "2024-03-15",
      time: "14:00",
      type: "online",
      link: "https://meet.innovateglobal.com/demo-day",
      organizer: "InnovateGlobal Accelerator",
      category: "Инвестиции",
      attendees: 45,
      maxAttendees: 100
    },
    {
      id: "2",
      title: "AI & ML Investor Meetup",
      description: "Встреча инвесторов, специализирующихся на искусственном интеллекте",
      date: "2024-02-20",
      time: "18:30",
      type: "offline",
      location: "Москва, Коворкинг ",
      organizer: "AI Investors Club",
      category: "Нетворкинг",
      attendees: 28,
      maxAttendees: 50
    },
    {
      id: "3",
      title: "Pitch Deck Workshop",
      description: "Практический воркшоп по созданию эффективных питч-презентаций",
      date: "2024-02-10",
      time: "11:00",
      type: "online",
      link: "https://meet.innovateglobal.com/pitch-workshop",
      organizer: "InnovateGlobal Education",
      category: "Образование",
      attendees: 67,
      maxAttendees: 100
    }
  ];

  const tools: Tool[] = [
    {
      id: "1",
      title: "Оценка идеи и валидация",
      icon: <FaLightbulb />,
      description: "Проанализируйте потенциал вашей бизнес-идеи",
      category: "Идея",
      premium: false,
      link: "/tools/idea-validation"
    },
    {
      id: "2",
      title: "Финансовые калькуляторы",
      icon: <FaCalculator />,
      description: "Шаблон финансовой модели для стартапа",
      category: "Финансы",
      premium: false,
      link: "/tools/financial-calculators"
    },
    {
      id: "3",
      title: "Pitch Deck конструктор",
      icon: <FaFileAlt />,
      description: "Создайте идеальную презентацию для инвесторов",
      category: "Презентации",
      premium: false,
      link: "/tools/pitch-deck"
    },
    {
      id: "4",
      title: "Business Model Canvas",
      icon: <FaChartLine />,
      description: "Интерактивный шаблон бизнес-модели",
      category: "Стратегия",
      premium: false,
      link: "/tools/business-model"
    },
    {
      id: "5",
      title: "Метрики и KPI трекер",
      icon: <FaChartBar />,
      description: "Отслеживание ключевых показателей эффективности",
      category: "Аналитика",
      premium: true,
      link: "/tools/metrics-tracker"
    },
    {
      id: "6",
      title: "AI-ассистент",
      icon: <FaRobot />,
      description: "ИИ-помощник для анализа и рекомендаций",
      category: "AI",
      premium: true,
      link: "/tools/ai-assistant"
    }
  ];

  // Chart Data
  const marketData = {
    labels: ['AI', 'FinTech', 'HealthTech', 'CleanTech', 'SaaS'],
    datasets: [
      {
        label: 'Инвестиции ($М)',
        data: [450, 380, 290, 210, 520],
        backgroundColor: 'rgba(236, 72, 153, 0.6)',
        borderColor: 'rgba(236, 72, 153, 1)',
        borderWidth: 1,
      },
    ],
  };

  const growthData = {
    labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн'],
    datasets: [
      {
        label: 'Новые стартапы',
        data: [65, 78, 90, 81, 96, 110],
        borderColor: 'rgba(34, 211, 238, 1)',
        backgroundColor: 'rgba(34, 211, 238, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const stageDistributionData = {
    labels: ['Идея', 'Прототип', 'Запуск', 'Масштабирование'],
    datasets: [
      {
        data: [25, 35, 20, 20],
        backgroundColor: [
          'rgba(236, 72, 153, 0.8)',
          'rgba(34, 211, 238, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(139, 92, 246, 0.8)',
        ],
        borderWidth: 0,
      },
    ],
  };

  // Featured Startups of the Week
  const featuredStartups = startups.filter(s => s.rating >= 4.5);

  // Hot Opportunities (fundraising startups)
  const hotOpportunities = startups.filter(s => s.status === 'fundraising');

  // Community Leaders (top rated members)
  const communityLeaders = communityMembers.filter(m => m.rating >= 4.7);


  // Particle Component with deterministic positioning
const Particle = ({ id }: { id: number }) => {
  // Deterministic positioning based on ID to avoid hydration mismatch
  const positions = [
    { x: 5.60809, y: 76.5935 },
    { x: 10.4378, y: 88.0647 },
    { x: 25.7655, y: 75.6002 },
    { x: 9.45592, y: 15.1034 },
    { x: 53.2154, y: 2.0063 },
    { x: 21.2203, y: 36.7863 },
    { x: 27.0579, y: 88.9828 },
    { x: 70.6685, y: 11.9644 },
    { x: 87.8306, y: 66.9282 },
    { x: 36.4339, y: 40.4154 },
    { x: 33.92, y: 96.3752 },
    { x: 21.1195, y: 23.4006 },
    { x: 32.77, y: 53.5487 },
    { x: 64.4617, y: 33.2968 },
    { x: 26.723, y: 57.7456 },
    { x: 66.6863, y: 29.9762 },
    { x: 97.0003, y: 80.8533 },
    { x: 51.9801, y: 37.4046 },
    { x: 33.3106, y: 66.1765 },
    { x: 17.1681, y: 40.7578 }
  ];

  const position = positions[id % positions.length];

  return (
    <motion.div
      className="absolute w-1 h-1 bg-gradient-to-r from-fuchsia-400 to-cyan-400 rounded-full"
      initial={{
        x: `${position.x}vw`,
        y: `${position.y}vh`,
        scale: 0,
      }}
      animate={{
        x: `${position.x + Math.sin(id) * 10}vw`,
        y: `${position.y + Math.cos(id) * 10}vh`,
        scale: [0, 1, 0],
      }}
      transition={{
        duration: Math.sin(id) * 10 + 10,
        repeat: Infinity,
        delay: Math.cos(id) * 5,
      }}
    />
  );
};

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif]">
      <Sidebar />
      {/* Animated Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Animated Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(236, 72, 153, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
          }}
        />

        {/* Floating 3D Elements */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96"
          animate={{
            rotateX: [0, 360],
            rotateY: [0, 180],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="w-full h-full border-2 border-fuchsia-400/20 rounded-3xl transform rotate-45" />
        </motion.div>

        <motion.div
          className="absolute bottom-1/3 right-1/4 w-64 h-64"
          animate={{
            rotateX: [180, 0],
            rotateY: [90, 270],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="w-full h-full border-2 border-cyan-400/20 rounded-2xl" />
        </motion.div>

        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-20 left-20 w-80 h-80 bg-fuchsia-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            borderRadius: ["50%", "40% 60% 70% 30%", "50%"],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />

        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            borderRadius: ["40% 60% 70% 30%", "50%", "30% 70% 50% 60%"],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
        />
      </div>

      <style jsx global>{`
        @keyframes neonGlow {
          0% { box-shadow: 0 0 5px rgba(236, 72, 153, 0.3); }
          50% { box-shadow: 0 0 20px rgba(236, 72, 153, 0.7); }
          100% { box-shadow: 0 0 5px rgba(236, 72, 153, 0.3); }
        }
        .glass {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
        }
        .neon-border {
          animation: neonGlow 2s infinite;
        }
      `}</style>

      {/* Enhanced Hero Section with Search and CTA Buttons */}
      <section className="max-w-6xl mx-auto mb-10 mt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-fuchsia-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Глобальная Экосистема
            <motion.span 
              className="block bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              Инноваций
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            Объединяем стартапы, инвесторов и экспертов в едином пространстве для создания технологий будущего
          </motion.p>
        </motion.div>

        {/* Enhanced Search and CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="relative"
        >
          {/* Main Search Container */}
          <div className="relative max-w-4xl mx-auto mb-12">
            {/* Animated Background Glow */}
            <motion.div
              className="absolute -inset-4 bg-gradient-to-r from-fuchsia-600/20 to-cyan-600/20 rounded-3xl blur-xl opacity-60"
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />
            
            {/* Search Input */}
            <div className="relative">
              <div className="relative flex items-center">
                <FaSearch className="absolute left-6 h-5 w-5 text-fuchsia-400 z-10" />
                <input
                  type="text"
                  placeholder="Найдите стартапы, инвесторов, инструменты..."
                  className="w-full pl-16 pr-6 py-5 rounded-2xl bg-gray-900/80 backdrop-blur-2xl border-2 border-gray-700/50 focus:border-fuchsia-500 focus:ring-4 focus:ring-fuchsia-500/20 text-gray-300 placeholder-gray-500 transition-all duration-300 text-lg shadow-2xl"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="absolute right-4 flex items-center space-x-2">
                  <kbd className="px-3 py-1 text-sm text-gray-400 bg-gray-800/50 rounded-lg border border-gray-700/50">
                    ⌘K
                  </kbd>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white rounded-xl font-semibold text-sm"
                  >
                    Поиск
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Quick Search Tags */}
            <motion.div 
              className="flex flex-wrap justify-center gap-3 mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              {["AI Стартапы", "Инвесторы", "Акселераторы", "Сообщество", "Инструменты"].map((tag, index) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  className="px-4 py-2 bg-gray-800/50 text-gray-300 rounded-full text-sm border border-gray-700/50 hover:border-fuchsia-500/50 hover:text-fuchsia-400 transition-all duration-300 cursor-pointer"
                  whileHover={{ y: -2 }}
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Enhanced CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
          >
            {/* Primary CTA Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group"
            >
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-fuchsia-600 to-cyan-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
              <Button 
                variant="primary" 
                size="lg" 
                className="relative rounded-2xl px-16 py-5 text-xl font-bold border-2 border-transparent bg-gradient-to-r from-fuchsia-500 to-cyan-500 shadow-2xl"
              >
                <motion.span
                  className="flex items-center space-x-4"
                  whileHover={{ x: 5 }}
                >
                  <span>Launch Your Vision</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <FaRocket className="text-xl" />
                  </motion.div>
                </motion.span>
              </Button>
            </motion.div>

            {/* Secondary CTA Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="secondary" 
                size="lg" 
                className="rounded-2xl px-14 py-5 text-xl font-bold border-2 group relative overflow-hidden backdrop-blur-2xl"
              >
                <span className="relative z-10 flex items-center space-x-4">
                  <motion.div
                    whileHover={{ rotate: 90 }}
                    transition={{ duration: 0.3 }}
                  >
                    <FaPlay className="text-sm" />
                  </motion.div>
                  <span>Explore Ecosystem</span>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/10 to-cyan-500/10"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Header - Simplified */}
      <header className="max-w-7xl mx-auto mb-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-4"
          >
          </motion.div>
          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-3 rounded-2xl bg-gray-800/50 border border-gray-700/50 text-gray-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300"
            >
              <FaRegBell className="text-lg" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-gray-900"></span>
            </motion.button>
          </div>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mt-6"></div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
{/* Enhanced Navigation */}
<nav className="max-w-7xl mx-auto mb-6">
  <motion.div 
    className="relative"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
  >
    {/* Background Container */}
    <div className="bg-gray-900/40 backdrop-blur-2xl rounded-3xl p-3 border-2 border-gray-700/30 shadow-2xl">
      <div className="flex justify-between items-center">
        {/* Navigation Tabs */}
        <div className="flex items-center space-x-7">
          {[
            { id: "home", label: "Главная", icon: <FaRegCompass /> },
            { id: "startups", label: "Стартапы", icon: <FaRocket /> },
            { id: "investors", label: "Инвесторы", icon: <FaMoneyBillWave /> },
            { id: "accelerators", label: "Акселераторы", icon: <FaUniversity /> },
            { id: "knowledge", label: "База знаний", icon: <FaBook /> },
            { id: "community", label: "Сообщество", icon: <FaUsers /> },
            { id: "tools", label: "Инструменты", icon: <FaCog /> },
          ].map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center px-5 py-3 rounded-2xl font-semibold transition-all duration-300 group ${
                activeTab === tab.id
                  ? "text-white bg-gradient-to-r from-fuchsia-500 to-cyan-500 shadow-lg"
                  : "text-gray-400 hover:text-white hover:bg-gray-800/50"
              }`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Active Tab Indicator */}
              {activeTab === tab.id && (
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-2xl"
                  layoutId="navActive"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              
              <span className="relative z-10 flex items-center space-x-2">
                <span className={`text-lg transition-transform duration-300 ${
                  activeTab === tab.id ? 'scale-110' : 'group-hover:scale-110'
                }`}>
                  {tab.icon}
                </span>
                <span className="text-sm">{tab.label}</span>
              </span>

              {/* Hover Effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-fuchsia-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                activeTab === tab.id ? 'opacity-100' : ''
              }`}></div>
            </motion.button>
          ))}
        </div>

        {/* Right Section - Quick Actions */}
        <div className="flex items-center space-x-2 pr-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="p-2.5 text-gray-400 hover:text-fuchsia-400 hover:bg-fuchsia-500/10 rounded-2xl transition-all duration-300"
          >
            <FaPlus />
          </motion.button>
        </div>
      </div>
    </div>

    {/* Progress Bar */}
    <motion.div 
      className="h-1 bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-full mt-3 shadow-lg shadow-fuchsia-500/30"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ delay: 0.5, duration: 1 }}
    />
  </motion.div>
</nav>
        {/* Main Content */}
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-12"
            >

{/* Stats Section */}
<section className="relative mb-20">
  <div className="grid md:grid-cols-4 gap-8">
    {[
      { number: "2,500+", label: "Стартапов", icon: <FaRocket />, color: "from-fuchsia-500 to-pink-500" },
      { number: "500+", label: "Инвесторов", icon: <FaMoneyBillWave />, color: "from-cyan-500 to-blue-500" },
      { number: "80+", label: "Акселераторов", icon: <FaUniversity />, color: "from-purple-500 to-indigo-500" },
      { number: "10,000+", label: "Участников", icon: <FaUsers />, color: "from-green-500 to-emerald-500" },
    ].map((stat, index) => (
      <motion.div
        key={stat.label}
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: index * 0.1 + 0.3 }}
        whileHover={{ y: -5, scale: 1.02 }}
        className="relative group"
      >
        <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl blur-xl -z-10"></div>
        <div className={`bg-gradient-to-br from-gray-900/40 to-gray-800/20 backdrop-blur-2xl rounded-3xl p-8 border border-gray-700/30 hover:border-transparent transition-all duration-500 h-full flex flex-col items-center justify-center text-center group-hover:shadow-2xl group-hover:shadow-${stat.color.split(' ')[1]}/20`}>
          <div className={`text-4xl mb-4 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent p-3 rounded-2xl bg-gray-800/50`}>
            {stat.icon}
          </div>
          <div className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {stat.number}
          </div>
          <div className="text-gray-400 font-medium">{stat.label}</div>
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </motion.div>
    ))}
  </div>
</section>

{/* Mission & Vision Section */}
<section className="mb-20">
  <div className="grid lg:grid-cols-2 gap-8">
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 }}
      whileHover={{ y: -5 }}
      className="relative group"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-600 to-cyan-600 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative bg-gradient-to-br from-gray-900/40 to-gray-800/20 backdrop-blur-2xl rounded-2xl p-8 border border-fuchsia-500/20 h-full">
        <div className="flex items-center mb-6">
          <div className="p-3 rounded-2xl bg-gradient-to-r from-fuchsia-500/20 to-pink-500/20 mr-4">
            <FaBullseye className="text-2xl text-fuchsia-400" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            Наша Миссия
          </h2>
        </div>
        <p className="text-gray-300 text-lg leading-relaxed">
          Создать <span className="text-fuchsia-400 font-semibold">самую эффективную глобальную экосистему</span> для инноваций, 
          где каждый предприниматель может найти ресурсы, знания и партнеров для реализации своих идей, 
          преодолевая географические и отраслевые барьеры.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Доступность", "Инновации", "Сообщество", "Глобальность"].map((tag, i) => (
            <span key={tag} className="px-3 py-1 bg-fuchsia-500/10 text-fuchsia-400 rounded-full text-sm border border-fuchsia-500/20">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6 }}
      whileHover={{ y: -5 }}
      className="relative group"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative bg-gradient-to-br from-gray-900/40 to-gray-800/20 backdrop-blur-2xl rounded-2xl p-8 border border-cyan-500/20 h-full">
        <div className="flex items-center mb-6">
          <div className="p-3 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 mr-4">
            <FaGlobe className="text-2xl text-cyan-400" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Наше Видение
          </h2>
        </div>
        <p className="text-gray-300 text-lg leading-relaxed">
          Стать <span className="text-cyan-400 font-semibold">основной платформой</span> для глобального инновационного сообщества, 
          где рождаются и масштабируются технологии, меняющие мир к лучшему, 
          создавая устойчивое будущее через сотрудничество и инновации.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Технологии", "Будущее", "Устойчивость", "Сотрудничество"].map((tag, i) => (
            <span key={tag} className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-sm border border-cyan-500/20">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  </div>
</section>

{/* Charts Section */}
<section className="grid lg:grid-cols-2 gap-8 mb-20">
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.7 }}
    className="relative group"
  >
    <div className="absolute -inset-0.5 bg-gradient-to-r from-fuchsia-600 to-cyan-600 rounded-3xl blur opacity-30 group-hover:opacity-70 transition duration-1000 group-hover:duration-200"></div>
    <div className="relative bg-gradient-to-br from-gray-900/40 to-gray-800/20 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/30">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white flex items-center">
          <FaChartBar className="mr-3 text-fuchsia-400" />
          Инвестиции по отраслям
        </h3>
        <div className="flex items-center text-sm text-cyan-400">
          <FaEye className="mr-1" />
          Live Data
        </div>
      </div>
      <Bar 
        data={marketData}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
          },
          scales: {
            y: { 
              ticks: { color: '#9CA3AF' },
              grid: { color: 'rgba(255,255,255,0.1)' },
              border: { color: 'rgba(255,255,255,0.1)' }
            },
            x: { 
              ticks: { color: '#9CA3AF' },
              grid: { color: 'rgba(255,255,255,0.1)' },
              border: { color: 'rgba(255,255,255,0.1)' }
            },
          },
        }}
      />
    </div>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.8 }}
    className="relative group"
  >
    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl blur opacity-30 group-hover:opacity-70 transition duration-1000 group-hover:duration-200"></div>
    <div className="relative bg-gradient-to-br from-gray-900/40 to-gray-800/20 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/30">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white flex items-center">
          <FaChartLine className="mr-3 text-cyan-400" />
          Рост экосистемы
        </h3>
        <div className="flex items-center text-sm text-green-400">
          <span className="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></span>
          +34%
        </div>
      </div>
      <Line 
        data={growthData}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
          },
          scales: {
            y: { 
              ticks: { color: '#9CA3AF' },
              grid: { color: 'rgba(255,255,255,0.1)' },
              border: { color: 'rgba(255,255,255,0.1)' }
            },
            x: { 
              ticks: { color: '#9CA3AF' },
              grid: { color: 'rgba(255,255,255,0.1)' },
              border: { color: 'rgba(255,255,255,0.1)' }
            },
          },
        }}
      />
    </div>
  </motion.div>
</section>
{/* Startup Distribution Chart */}
<section className="mb-20">
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.9 }}
    className="relative group"
  >
    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl blur opacity-30 group-hover:opacity-70 transition duration-1000 group-hover:duration-200"></div>
    <div className="relative bg-gradient-to-br from-gray-900/40 to-gray-800/20 backdrop-blur-2xl rounded-2xl p-8 border border-gray-700/30">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2 flex items-center">
            <FaChartPie className="mr-3 text-purple-400" />
            Распределение стартапов по стадиям
          </h3>
          <p className="text-gray-400">Анализ текущего состояния инновационной экосистемы</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center text-sm text-green-400">
            <FaSeedling className="mr-2" />
            Рост: +15% за квартал
          </div>
          <Button variant="secondary" size="sm">
            <FaDownload className="mr-2" />
            Отчет
          </Button>
        </div>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="max-w-md mx-auto">
          <Doughnut 
            data={stageDistributionData}
            options={{
              responsive: true,
              cutout: '60%',
              plugins: {
                legend: {
                  position: 'bottom',
                  labels: {
                    color: '#fff',
                    font: {
                      size: 12
                    },
                    padding: 20
                  }
                },
              },
            }}
          />
        </div>
        
        <div className="space-y-4">
          {[
            { stage: "Идея", count: "25%", color: "bg-fuchsia-500", projects: "625+" },
            { stage: "Прототип", count: "35%", color: "bg-cyan-500", projects: "875+" },
            { stage: "Запуск", count: "20%", color: "bg-green-500", projects: "500+" },
            { stage: "Масштабирование", count: "20%", color: "bg-purple-500", projects: "500+" },
          ].map((item, index) => (
            <div key={item.stage} className="flex items-center justify-between p-4 bg-gray-800/30 rounded-xl border border-gray-700/50 hover:border-gray-600/50 transition-colors">
              <div className="flex items-center">
                <div className={`w-3 h-3 ${item.color} rounded-full mr-3`}></div>
                <span className="text-white font-medium">{item.stage}</span>
              </div>
              <div className="text-right">
                <div className="text-white font-bold">{item.count}</div>
                <div className="text-gray-400 text-sm">{item.projects}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
</section>

              {/* Featured Startups of the Week */}
              <section>
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center">
                    <FaTrophy className="text-2xl text-yellow-400 mr-3" />
                    <h2 className="text-3xl font-bold text-white">🏆 Стартапы недели</h2>
                  </div>
                  <Button variant="secondary">
                    Смотреть все
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredStartups.map((startup, index) => (
                    <StartupCard key={startup.id} startup={startup} onClick={(id) => router.push(`/business/startups/${id}`)} />
                  ))}
                </div>
              </section>

              {/* Hot Opportunities */}
              <section>
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center">
                    <FaFire className="text-2xl text-orange-400 mr-3" />
                    <h2 className="text-3xl font-bold text-white">🔥 Горячие возможности</h2>
                  </div>
                  <Button variant="secondary">
                    Смотреть все
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {hotOpportunities.map((startup, index) => (
                    <StartupCard key={startup.id} startup={startup} onClick={(id) => router.push(`/business/startups/${id}`)} />
                  ))}
                </div>
              </section>

              {/* Community Leaders */}
              <section>
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold text-white">👥 Лидеры сообщества</h2>
                  <Button variant="secondary">
                    Смотреть все
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {communityLeaders.map((member, index) => (
                    <CommunityMemberCard key={member.id} member={member} />
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === "startups" && (
            <motion.div
              key="startups"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row gap-8">
                {/* Filters Sidebar */}
                <div className="md:w-1/4">
                  <div className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/50 sticky top-24">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                      <FaFilter className="mr-2" />
                      Фильтры
                    </h3>
                    
                    <div className="space-y-4">
                      <FilterSection title="Отрасль">
                        <div className="space-y-2">
                          {["Все", "AI", "FinTech", "HealthTech", "CleanTech", "SaaS", "Blockchain", "E-commerce"].map(industry => (
                            <label key={industry} className="flex items-center">
                              <input
                                type="radio"
                                name="industry"
                                value={industry.toLowerCase()}
                                checked={selectedIndustry === industry.toLowerCase()}
                                onChange={(e) => setSelectedIndustry(e.target.value)}
                                className="mr-2 text-fuchsia-500 focus:ring-fuchsia-500"
                              />
                              <span className="text-sm">{industry}</span>
                            </label>
                          ))}
                        </div>
                      </FilterSection>

                      <FilterSection title="Стадия">
                        <div className="space-y-2">
                          {["Все", "Идея", "Прототип", "Запуск", "Масштабирование"].map(stage => (
                            <label key={stage} className="flex items-center">
                              <input
                                type="radio"
                                name="stage"
                                value={stage.toLowerCase()}
                                checked={selectedStage === stage.toLowerCase()}
                                onChange={(e) => setSelectedStage(e.target.value)}
                                className="mr-2 text-fuchsia-500 focus:ring-fuchsia-500"
                              />
                              <span className="text-sm">{stage}</span>
                            </label>
                          ))}
                        </div>
                      </FilterSection>

                      <FilterSection title="Статус">
                        <div className="space-y-2">
                          {["Все", "Активный", "Привлекает инвестиции", "Приобретен", "Закрыт"].map(status => (
                            <label key={status} className="flex items-center">
                              <input
                                type="checkbox"
                                className="mr-2 text-fuchsia-500 focus:ring-fuchsia-500"
                              />
                              <span className="text-sm">{status}</span>
                            </label>
                          ))}
                        </div>
                      </FilterSection>

                      <FilterSection title="Локация">
                        <div className="space-y-2">
                          {["Все", "Силиконовая Долина", "Нью-Йорк", "Лондон", "Берлин", "Сингапур", "Москва"].map(location => (
                            <label key={location} className="flex items-center">
                              <input
                                type="checkbox"
                                className="mr-2 text-fuchsia-500 focus:ring-fuchsia-500"
                              />
                              <span className="text-sm">{location}</span>
                            </label>
                          ))}
                        </div>
                      </FilterSection>
                    </div>
                  </div>
                </div>

                {/* Startups Grid */}
                <div className="md:w-3/4">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <h2 className="text-3xl font-bold text-white">🚀 Каталог стартапов</h2>
                    <div className="flex items-center space-x-4">
                      <span className="text-gray-400">{startups.length} стартапов</span>
                      <select className="px-4 py-2 rounded-full bg-gray-900/30 backdrop-blur-2xl border border-gray-700/50 text-gray-300">
                        <option>Сначала популярные</option>
                        <option>Сначала новые</option>
                        <option>По рейтингу</option>
                        <option>По финансированию</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {startups.map((startup) => (
                      <StartupCard key={startup.id} startup={startup} onClick={(id) => router.push(`/business/startups/${id}`)}/>
                    ))}
                  </div>

                  {/* Matching System Preview */}
                  <div className="mt-12 bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-8 border border-cyan-500/50">
                    <div className="flex items-center mb-4">
                      <FaHandshake className="text-2xl text-cyan-400 mr-3" />
                      <h3 className="text-2xl font-bold text-white">Система Matching с инвесторами</h3>
                    </div>
                    <p className="text-gray-300 mb-6">
                      Наша AI-система анализирует ваш профиль и автоматически подбирает наиболее релевантных инвесторов
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-white font-semibold mb-3">Рекомендуемые инвесторы для вас:</h4>
                        <ul className="space-y-2">
                          {startups[0]?.matchingInvestors?.map((investor, index) => (
                            <li key={index} className="flex items-center text-cyan-400">
                              <FaCheckCircle className="mr-2" />
                              {investor}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <Button variant="primary" className="w-full">
                          Запустить AI Matching
                        </Button>
                        <p className="text-gray-400 text-sm mt-2 text-center">
                          Получите персонализированные рекомендации инвесторов
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "investors" && (
            <motion.div
              key="investors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-3xl font-bold text-white">💼 Инвесторы и фонды</h2>
                <div className="flex flex-wrap gap-4">
                  <select 
                    className="px-4 py-2 rounded-full bg-gray-900/30 backdrop-blur-2xl border border-gray-700/50 text-gray-300"
                    value={selectedIndustry}
                    onChange={(e) => setSelectedIndustry(e.target.value)}
                  >
                    <option value="all">Все отрасли</option>
                    <option value="AI">AI</option>
                    <option value="FinTech">FinTech</option>
                    <option value="HealthTech">HealthTech</option>
                    <option value="CleanTech">CleanTech</option>
                  </select>
                  <select 
                    className="px-4 py-2 rounded-full bg-gray-900/30 backdrop-blur-2xl border border-gray-700/50 text-gray-300"
                    value={selectedStage}
                    onChange={(e) => setSelectedStage(e.target.value)}
                  >
                    <option value="all">Все стадии</option>
                    <option value="pre-seed">Pre-Seed</option>
                    <option value="seed">Seed</option>
                    <option value="series-a">Series A</option>
                    <option value="series-b">Series B+</option>
                  </select>
                  <select 
                    className="px-4 py-2 rounded-full bg-gray-900/30 backdrop-blur-2xl border border-gray-700/50 text-gray-300"
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                  >
                    <option value="all">Все регионы</option>
                    <option value="north-america">Северная Америка</option>
                    <option value="europe">Европа</option>
                    <option value="asia">Азия</option>
                  </select>
                </div>
              </div>

              {/* Investor Stats */}
              <div className="grid md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 text-center border border-gray-700/50">
                  <div className="text-2xl text-fuchsia-400 mb-2">
                    <FaMoneyBillWave />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">$2.1B</div>
                  <div className="text-gray-400">Общий объем инвестиций</div>
                </div>
                <div className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 text-center border border-gray-700/50">
                  <div className="text-2xl text-cyan-400 mb-2">
                    <FaHandshake />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">156</div>
                  <div className="text-gray-400">Сделок за год</div>
                </div>
                <div className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 text-center border border-gray-700/50">
                  <div className="text-2xl text-green-400 mb-2">
                    <FaChartLine />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">34%</div>
                  <div className="text-gray-400">Средняя доходность</div>
                </div>
                <div className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 text-center border border-gray-700/50">
                  <div className="text-2xl text-yellow-400 mb-2">
                    <FaStar />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">4.7</div>
                  <div className="text-gray-400">Средний рейтинг</div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {investors.map((investor) => (
                  <InvestorCard key={investor.id} investor={investor} />
                ))}
              </div>

              {/* Investment Rounds Tracker */}
              <div className="mt-12 bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-8 border border-fuchsia-500/50">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <FaChartLine className="text-2xl text-fuchsia-400 mr-3" />
                    <h3 className="text-2xl font-bold text-white">Трекер инвестиционных раундов</h3>
                  </div>
                  <Button variant="secondary">
                    Все сделки
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left text-gray-400">
                    <thead className="text-xs uppercase bg-gray-800/50 text-gray-400">
                      <tr>
                        <th className="px-6 py-3">Стартап</th>
                        <th className="px-6 py-3">Инвестор</th>
                        <th className="px-6 py-3">Сумма</th>
                        <th className="px-6 py-3">Раунд</th>
                        <th className="px-6 py-3">Дата</th>
                      </tr>
                    </thead>
                    <tbody>
                      {investors.flatMap(investor => 
                        investor.recentDeals.map((deal, index) => (
                          <tr key={`${investor.id}-${index}`} className="border-b border-gray-700/50 hover:bg-gray-800/30">
                            <td className="px-6 py-4 font-medium text-white">{deal.startup}</td>
                            <td className="px-6 py-4">{investor.name}</td>
                            <td className="px-6 py-4">${(deal.amount / 1000).toFixed(0)}K</td>
                            <td className="px-6 py-4">{deal.round}</td>
                            <td className="px-6 py-4">{deal.date}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "accelerators" && (
            <motion.div
              key="accelerators"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-3xl font-bold text-white">🎓 Акселераторы и инкубаторы</h2>
                <div className="flex flex-wrap gap-4">
                  <select 
                    className="px-4 py-2 rounded-full bg-gray-900/30 backdrop-blur-2xl border border-gray-700/50 text-gray-300"
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                  >
                    <option value="all">Все регионы</option>
                    <option value="north-america">Северная Америка</option>
                    <option value="europe">Европа</option>
                    <option value="asia">Азия</option>
                    <option value="middle-east">Ближний Восток</option>
                    <option value="latin-america">Латинская Америка</option>
                    <option value="africa">Африка</option>
                  </select>
                  <select 
                    className="px-4 py-2 rounded-full bg-gray-900/30 backdrop-blur-2xl border border-gray-700/50 text-gray-300"
                  >
                    <option value="all">Все направления</option>
                    <option value="tech">Технологии</option>
                    <option value="fintech">FinTech</option>
                    <option value="healthtech">HealthTech</option>
                    <option value="cleantech">CleanTech</option>
                  </select>
                </div>
              </div>

              {/* Deadline Tracker */}
              <div className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 border border-green-500/50">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <FaClock className="text-xl text-green-400 mr-3" />
                    <h3 className="text-xl font-bold text-white">Трекер дедлайнов</h3>
                  </div>
                  <Button variant="secondary">
                    Календарь
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {accelerators.slice(0, 4).map(accelerator => (
                    <div key={accelerator.id} className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/50">
                      <h4 className="font-semibold text-white mb-2">{accelerator.name}</h4>
                      <p className="text-sm text-gray-400 mb-2">Дедлайн: {accelerator.deadline}</p>
                      <Button variant="primary" size="sm">
                        Подать заявку
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {accelerators.map((accelerator) => (
                  <AcceleratorCard key={accelerator.id} accelerator={accelerator} />
                ))}
              </div>

              {/* Program Recommendations */}
              <div className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-8 border border-cyan-500/50">
                <div className="flex items-center mb-6">
                  <FaGraduationCap className="text-2xl text-cyan-400 mr-3" />
                  <h3 className="text-2xl font-bold text-white">Рекомендации программ</h3>
                </div>
                <p className="text-gray-300 mb-6">
                  На основе вашего профиля и стадии проекта мы рекомендуем следующие акселераторы:
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  {accelerators.slice(0, 3).map(accelerator => (
                    <div key={accelerator.id} className="bg-gray-800/30 rounded-xl p-6 border border-cyan-500/30">
                      <h4 className="font-semibold text-white mb-2">{accelerator.name}</h4>
                      <p className="text-sm text-gray-400 mb-4">{accelerator.organization}</p>
                      <div className="flex justify-between items-center">
                        <div className="text-sm text-cyan-400">
                          Совпадение: 92%
                        </div>
                        <Button variant="primary" size="sm">
                          Подробнее
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "knowledge" && (
            <motion.div
              key="knowledge"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-3xl font-bold text-white">📚 База знаний</h2>
                <div className="flex flex-wrap gap-4">
                  <select className="px-4 py-2 rounded-full bg-gray-900/30 backdrop-blur-2xl border border-gray-700/50 text-gray-300">
                    <option>Все категории</option>
                    <option>Советы</option>
                    <option>Аналитика</option>
                    <option>Интервью</option>
                    <option>Кейсы</option>
                    <option>Исследования</option>
                  </select>
                  <select className="px-4 py-2 rounded-full bg-gray-900/30 backdrop-blur-2xl border border-gray-700/50 text-gray-300">
                    <option>Сначала новые</option>
                    <option>Сначала популярные</option>
                    <option>По рейтингу</option>
                  </select>
                </div>
              </div>

              {/* Content Type Navigation */}
              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  { id: "all", label: "Все", icon: <FaRss /> },
                  { id: "articles", label: "Статьи", icon: <FaNewspaper /> },
                  { id: "interviews", label: "Интервью", icon: <FaMicrophone /> },
                  { id: "case-studies", label: "Кейсы", icon: <FaChartBar /> },
                  { id: "research", label: "Исследования", icon: <FaSearch /> },
                  { id: "guides", label: "Гайды", icon: <FaBook /> },
                  { id: "infographics", label: "Инфографика", icon: <FaChartPie /> },
                ].map((type) => (
                  <button
                    key={type.id}
                    className="flex items-center px-4 py-2 rounded-full bg-gray-900/30 text-gray-300 hover:bg-fuchsia-500/20 border border-gray-700/50 transition-all duration-300"
                  >
                    <span className="mr-2">{type.icon}</span>
                    {type.label}
                  </button>
                ))}
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>

              {/* Video Content Section */}
              <div className="mt-12">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center">
                    <FaVideo className="text-2xl text-fuchsia-400 mr-3" />
                    <h3 className="text-2xl font-bold text-white">🎬 Видео-контент и вебинары</h3>
                  </div>
                  <Button variant="secondary">
                    Все видео
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-6 border border-gray-700/50">
                      <div className="aspect-video bg-gray-700/50 rounded-xl mb-4 flex items-center justify-center">
                        <FaPlay className="text-4xl text-fuchsia-400" />
                      </div>
                      <h4 className="font-semibold text-white mb-2">Как привлечь первые $100K</h4>
                      <p className="text-gray-400 text-sm mb-4">Практические советы от серийного предпринимателя</p>
                      <div className="flex justify-between items-center text-sm text-gray-400">
                        <span>45 мин</span>
                        <span>1.2K просмотров</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Success/Failure Case Studies */}
              <div className="mt-12">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold text-white">🏆 Кейсы успеха и провалов</h3>
                  <Button variant="secondary">
                    Все кейсы
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-gray-900/30 to-green-900/20 backdrop-blur-2xl rounded-2xl p-6 border border-green-500/50">
                    <div className="flex items-center mb-4">
                      <FaTrophy className="text-2xl text-green-400 mr-3" />
                      <h4 className="text-xl font-bold text-white">Успех: NeuroTech AI</h4>
                    </div>
                    <p className="text-gray-300 mb-4">
                      Как стартап вырос от идеи до компании с оценкой $50M за 2 года
                    </p>
                    <Button variant="primary">
                      Читать кейс
                    </Button>
                  </div>
                  <div className="bg-gradient-to-br from-gray-900/30 to-red-900/20 backdrop-blur-2xl rounded-2xl p-6 border border-red-500/50">
                    <div className="flex items-center mb-4">
                      <FaChartLine className="text-2xl text-red-400 mr-3" />
                      <h4 className="text-xl font-bold text-white">Провал: EcoFood Delivery</h4>
                    </div>
                    <p className="text-gray-300 mb-4">
                      Разбор ошибок, которые привели к закрытию перспективного foodtech проекта
                    </p>
                    <Button variant="primary">
                      Читать кейс
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "community" && (
            <motion.div
              key="community"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-3xl font-bold text-white">👥 Сообщество</h2>
                <div className="flex space-x-4">
                  <Button variant="primary">
                    <FaUserPlus className="mr-2" />
                    Присоединиться
                  </Button>
                </div>
              </div>

              {/* Collaboration System */}
              <div className="bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-8 border border-cyan-500/50">
                <div className="flex items-center mb-6">
                  <FaHandshake className="text-2xl text-cyan-400 mr-3" />
                  <h3 className="text-2xl font-bold text-white">Система коллабораций</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-3xl text-fuchsia-400 mb-2">156</div>
                    <div className="text-gray-400">Активных проектов</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-cyan-400 mb-2">89</div>
                    <div className="text-gray-400">Успешных коллабораций</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-green-400 mb-2">42</div>
                    <div className="text-gray-400">Ищут со-основателей</div>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <Button variant="primary">
                    Найти со-основателя
                  </Button>
                  <Button variant="secondary">
                    Предложить коллаборацию
                  </Button>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {communityMembers.map((member) => (
                  <CommunityMemberCard key={member.id} member={member} />
                ))}
              </div>

              {/* Events Calendar */}
              <div className="mt-12">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center">
                    <FaCalendar className="text-2xl text-fuchsia-400 mr-3" />
                    <h3 className="text-2xl font-bold text-white">🗓️ Календарь мероприятий</h3>
                  </div>
                  <Button variant="secondary">
                    Все мероприятия
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {events.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>

              {/* Forums Preview */}
              <div className="mt-12 bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-8 border border-green-500/50">
                <div className="flex items-center mb-6">
                  <FaComments className="text-2xl text-green-400 mr-3" />
                  <h3 className="text-2xl font-bold text-white">💬 Активные обсуждения</h3>
                </div>
                <div className="space-y-4">
                  {[
                    { title: "Лучшие практики pitch deck в 2024", replies: 42, views: 256 },
                    { title: "Как выбрать между акселераторами?", replies: 28, views: 189 },
                    { title: "Тренды AI инвестиций - обсуждение", replies: 67, views: 421 },
                    { title: "Поиск CTO для SaaS проекта", replies: 15, views: 134 },
                  ].map((topic, index) => (
                    <div key={index} className="flex justify-between items-center p-4 bg-gray-800/30 rounded-xl border border-gray-700/50 hover:border-green-500/30 transition-colors">
                      <div>
                        <h4 className="font-semibold text-white mb-1">{topic.title}</h4>
                        <div className="flex space-x-4 text-sm text-gray-400">
                          <span>{topic.replies} ответов</span>
                          <span>{topic.views} просмотров</span>
                        </div>
                      </div>
                      <Button variant="secondary" size="sm">
                        Присоединиться
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "tools" && (
            <motion.div
              key="tools"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-3xl font-bold text-white">🛠️ Инструменты</h2>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-400">Бесплатные и премиум инструменты</span>
                  <select className="px-4 py-2 rounded-full bg-gray-900/30 backdrop-blur-2xl border border-gray-700/50 text-gray-300">
                    <option>Все категории</option>
                    <option>Идея</option>
                    <option>Финансы</option>
                    <option>Презентации</option>
                    <option>Стратегия</option>
                    <option>Аналитика</option>
                    <option>AI</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>

              {/* AI Assistant Section */}
              <div className="mt-12 bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-2xl rounded-2xl p-8 border border-cyan-500/50">
                <div className="flex items-center mb-6">
                  <FaRobot className="text-2xl text-cyan-400 mr-3" />
                  <h3 className="text-2xl font-bold text-white">🤖 AI-ассистент</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-white font-semibold mb-4">Что может AI-ассистент:</h4>
                    <ul className="space-y-3 text-gray-300">
                      <li className="flex items-center">
                        <FaCheckCircle className="text-green-400 mr-3" />
                        Анализ бизнес-идеи и рынка
                      </li>
                      <li className="flex items-center">
                        <FaCheckCircle className="text-green-400 mr-3" />
                        Генерация финансовых моделей
                      </li>
                      <li className="flex items-center">
                        <FaCheckCircle className="text-green-400 mr-3" />
                        Оптимизация pitch deck
                      </li>
                      <li className="flex items-center">
                        <FaCheckCircle className="text-green-400 mr-3" />
                        Подбор инвесторов и акселераторов
                      </li>
                      <li className="flex items-center">
                        <FaCheckCircle className="text-green-400 mr-3" />
                        Анализ метрик и KPI
                      </li>
                    </ul>
                  </div>
                  <div className="bg-gray-800/30 rounded-xl p-6 border border-cyan-500/30">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                        AI
                      </div>
                      <div>
                        <h5 className="font-semibold text-white">InnovateAI</h5>
                        <p className="text-sm text-gray-400">Ваш помощник в инновациях</p>
                      </div>
                    </div>
                    <div className="bg-gray-900/50 rounded-lg p-4 mb-4">
                      <p className="text-gray-300 text-sm">
                        Привет! Я могу помочь проанализировать вашу бизнес-идею, составить финансовую модель или подобрать релевантных инвесторов. С чего начнем?
                      </p>
                    </div>
                    <div className="flex space-x-3">
                      <input
                        type="text"
                        placeholder="Задайте вопрос..."
                        className="flex-1 px-4 py-2 rounded-full bg-gray-900/30 border border-gray-700/50 text-gray-300 focus:ring-2 focus:ring-cyan-500"
                      />
                      <Button variant="primary">
                        Отправить
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          <AIAssistant />
        </AnimatePresence>
    </main>

      <Tooltip id="global-tooltip" />
    </div>
    
  );
}