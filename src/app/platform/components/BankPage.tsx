import React, { useState } from 'react';
import { 
  DollarSign, TrendingUp, CreditCard, PiggyBank, Shield, 
  BarChart3, Wallet, Clock, Calendar, Target, PieChart, 
  FileText, Download, Upload, ArrowUpRight, ArrowDownRight, 
  Bell, Settings, User, ChevronDown, Filter, RefreshCw,
  Building, Briefcase, Home, Car, ShoppingBag, Coffee,
  Zap, Globe, Smartphone, Wifi, BookOpen, Gift,
  Percent, Users, ShieldCheck, Award, TrendingDown, Crown
} from 'lucide-react';

export default function FinancePage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('monthly');

  // Enhanced financial metrics with more visual data
  const financialMetrics = [
    { 
      title: 'Net Worth', 
      value: '$124,850', 
      change: '+12.8%', 
      trend: 'up',
      icon: DollarSign,
      color: 'from-blue-500 to-cyan-500',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
      sparkline: [65, 70, 75, 80, 85, 90, 92, 94, 96, 98, 100, 110],
      detail: 'Total Assets: $158,420 | Liabilities: $33,570'
    },
    { 
      title: 'Monthly Income', 
      value: '$8,645', 
      change: '+8.2%', 
      trend: 'up',
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      sparkline: [80, 82, 84, 86, 85, 87, 89, 90, 92, 94, 95, 96],
      detail: 'Salary: $7,200 | Investments: $1,445'
    },
    { 
      title: 'Investments', 
      value: '$58,320', 
      change: '+15.7%', 
      trend: 'up',
      icon: BarChart3,
      color: 'from-purple-500 to-pink-500',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
      sparkline: [60, 65, 70, 75, 80, 85, 88, 90, 92, 95, 98, 100],
      detail: 'YTD Return: +$7,842 | Risk: Medium'
    },
    { 
      title: 'Savings Rate', 
      value: '32%', 
      change: '+4.2%', 
      trend: 'up',
      icon: PiggyBank,
      color: 'from-orange-500 to-yellow-500',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
      sparkline: [20, 22, 24, 26, 28, 30, 31, 31.5, 32, 32, 32, 32],
      detail: 'Saved: $2,766 | Goal: 35%'
    }
  ];

  // Enhanced expense categories with icons and trends
  const expenseCategories = [
    { name: 'Housing', amount: 2200, percentage: 35, icon: Home, color: 'bg-blue-500', trend: 'stable', iconColor: 'text-blue-500' },
    { name: 'Transportation', amount: 850, percentage: 13, icon: Car, color: 'bg-green-500', trend: 'down', iconColor: 'text-green-500' },
    { name: 'Food & Dining', amount: 750, percentage: 12, icon: Coffee, color: 'bg-purple-500', trend: 'up', iconColor: 'text-purple-500' },
    { name: 'Shopping', amount: 650, percentage: 10, icon: ShoppingBag, color: 'bg-pink-500', trend: 'up', iconColor: 'text-pink-500' },
    { name: 'Investments', amount: 1800, percentage: 28, icon: TrendingUp, color: 'bg-orange-500', trend: 'up', iconColor: 'text-orange-500' },
    { name: 'Entertainment', amount: 300, percentage: 5, icon: Target, color: 'bg-cyan-500', trend: 'stable', iconColor: 'text-cyan-500' },
    { name: 'Utilities', amount: 420, percentage: 7, icon: Zap, color: 'bg-yellow-500', trend: 'down', iconColor: 'text-yellow-500' },
    { name: 'Subscriptions', amount: 185, percentage: 3, icon: Wifi, color: 'bg-indigo-500', trend: 'stable', iconColor: 'text-indigo-500' }
  ];

  // Investment portfolio with performance data
  const investmentPortfolio = [
    { name: 'Tech Stocks', value: 18450, change: '+8.5%', allocation: '32%', color: 'bg-blue-500', performance: [65, 68, 72, 70, 75, 78, 82, 85, 88, 90, 92, 95] },
    { name: 'Index Funds', value: 15680, change: '+6.2%', allocation: '27%', color: 'bg-green-500', performance: [70, 72, 74, 73, 75, 76, 78, 80, 82, 84, 86, 88] },
    { name: 'Real Estate', value: 12800, change: '+4.8%', allocation: '22%', color: 'bg-purple-500', performance: [80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91] },
    { name: 'Bonds', value: 7640, change: '+2.1%', allocation: '13%', color: 'bg-orange-500', performance: [90, 91, 92, 91, 92, 93, 94, 93, 94, 95, 96, 97] },
    { name: 'Crypto', value: 3750, change: '-3.2%', allocation: '6%', color: 'bg-pink-500', performance: [100, 95, 90, 85, 80, 75, 70, 65, 60, 55, 50, 45] }
  ];

  // Recent transactions with more data
  const recentTransactions = [
    { name: 'TechCorp Dividend', date: 'Today', amount: '+$425', type: 'income', category: 'Dividend', icon: DollarSign, avatar: 'TC', bgColor: 'bg-blue-100' },
    { name: 'Mortgage Payment', date: 'Today', amount: '-$1,850', type: 'expense', category: 'Housing', icon: Home, avatar: '🏠', bgColor: 'bg-green-100' },
    { name: 'Investment Deposit', date: 'Yesterday', amount: '-$1,200', type: 'investment', category: 'Savings', icon: PiggyBank, avatar: '💎', bgColor: 'bg-purple-100' },
    { name: 'Freelance Project', date: 'Jun 14', amount: '+$3,500', type: 'income', category: 'Work', icon: Briefcase, avatar: '💼', bgColor: 'bg-orange-100' },
    { name: 'Grocery Shopping', date: 'Jun 13', amount: '-$187', type: 'expense', category: 'Food', icon: ShoppingBag, avatar: '🛒', bgColor: 'bg-pink-100' },
    { name: 'Car Insurance', date: 'Jun 12', amount: '-$225', type: 'expense', category: 'Transport', icon: Car, avatar: '🚗', bgColor: 'bg-cyan-100' }
  ];

  // Financial goals with visual progress
  const financialGoals = [
    { name: 'Emergency Fund', target: 15000, current: 12450, progress: 83, deadline: 'Dec 2024', icon: Shield, color: 'from-blue-400 to-blue-600' },
    { name: 'Down Payment', target: 50000, current: 28500, progress: 57, deadline: 'Mar 2025', icon: Home, color: 'from-green-400 to-green-600' },
    { name: 'Retirement', target: 500000, current: 84250, progress: 17, deadline: '2040', icon: Target, color: 'from-purple-400 to-purple-600' },
    { name: 'Vacation Fund', target: 5000, current: 3200, progress: 64, deadline: 'Aug 2024', icon: Coffee, color: 'from-orange-400 to-orange-600' }
  ];

  // Upcoming bills with status
  const upcomingBills = [
    { name: 'Electric Bill', amount: 185, dueDate: 'Jun 20', status: 'upcoming', icon: Zap, daysLeft: 2 },
    { name: 'Car Payment', amount: 450, dueDate: 'Jun 22', status: 'upcoming', icon: Car, daysLeft: 4 },
    { name: 'Internet', amount: 89, dueDate: 'Jun 25', status: 'upcoming', icon: Wifi, daysLeft: 7 },
    { name: 'Credit Card', amount: 1250, dueDate: 'Jun 28', status: 'pending', icon: CreditCard, daysLeft: 10 }
  ];

  // Spending insights with visual indicators
  const spendingInsights = [
    { category: 'Dining Out', amount: 320, vsAverage: '+15%', advice: 'Consider cooking more at home', trend: 'up', icon: Coffee },
    { category: 'Subscriptions', amount: 145, vsAverage: '+8%', advice: 'Review unused subscriptions', trend: 'up', icon: Wifi },
    { category: 'Transportation', amount: 420, vsAverage: '-5%', advice: 'Great! Keep using public transit', trend: 'down', icon: Car },
    { category: 'Shopping', amount: 650, vsAverage: '+22%', advice: 'Set a monthly shopping limit', trend: 'up', icon: ShoppingBag }
  ];

  // Monthly cash flow data for chart
  const monthlyCashFlow = [
    { month: 'Jan', income: 7500, expenses: 6200, savings: 1300 },
    { month: 'Feb', income: 8200, expenses: 5800, savings: 2400 },
    { month: 'Mar', income: 7800, expenses: 6500, savings: 1300 },
    { month: 'Apr', income: 8500, expenses: 6700, savings: 1800 },
    { month: 'May', income: 9200, expenses: 7100, savings: 2100 },
    { month: 'Jun', income: 8645, expenses: 6350, savings: 2295 }
  ];

  // Credit score breakdown
  const creditScoreData = {
    score: 785,
    change: '+15',
    breakdown: [
      { factor: 'Payment History', percentage: 95, color: 'bg-green-500' },
      { factor: 'Credit Utilization', percentage: 85, color: 'bg-blue-500' },
      { factor: 'Credit Age', percentage: 90, color: 'bg-purple-500' },
      { factor: 'New Credit', percentage: 75, color: 'bg-yellow-500' },
      { factor: 'Credit Mix', percentage: 88, color: 'bg-orange-500' }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
      {/* Enhanced Creative Header with Visual Elements */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center transform group-hover:scale-105 transition-transform">
                  <DollarSign className="text-white" size={28} />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center animate-pulse">
                  <TrendingUp size={12} />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold">Wealth Dashboard</h1>
                <p className="text-blue-200 text-sm">Your complete financial overview</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              {/* Animated Financial Summary */}
              <div className="hidden lg:flex items-center space-x-6">
                <div className="text-right">
                  <p className="text-blue-200 text-sm">Net Worth</p>
                  <div className="flex items-center space-x-2">
                    <p className="text-xl font-bold">$124,850</p>
                    <span className="text-green-300 text-sm flex items-center">
                      <ArrowUpRight size={14} />
                      +12.8%
                    </span>
                  </div>
                </div>
                <div className="h-8 w-px bg-white/20"></div>
                <div className="text-right">
                  <p className="text-blue-200 text-sm">Monthly Cash Flow</p>
                  <div className="flex items-center space-x-2">
                    <p className="text-xl font-bold text-green-300">+$2,415</p>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>

              {/* Header Actions with Visual Indicators */}
              <div className="flex items-center space-x-3">
                <button className="relative p-2 hover:bg-white/10 rounded-xl transition-all hover:scale-105">
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full animate-ping"></span>
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full"></span>
                </button>
                <button className="p-2 hover:bg-white/10 rounded-xl transition-all hover:rotate-180 duration-300">
                  <RefreshCw size={20} />
                </button>
                <div className="relative group">
                  <button className="flex items-center space-x-3 p-2 hover:bg-white/10 rounded-xl transition-all">
                    <div className="relative">
                      <div className="w-9 h-9 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full"></div>
                      <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-400 rounded-full border-2 border-blue-700"></div>
                    </div>
                    <div className="text-left hidden lg:block">
                      <p className="text-sm font-medium">Kate Wilson</p>
                      <p className="text-xs text-blue-200">Premium Member</p>
                    </div>
                    <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Navigation Tabs with Visual Effects */}
          <div className="flex space-x-1 mt-8 overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview', icon: PieChart, count: 4 },
              { id: 'accounts', label: 'Accounts', icon: Wallet, count: 3 },
              { id: 'investments', label: 'Investments', icon: TrendingUp, count: 5 },
              { id: 'budget', label: 'Budget', icon: CreditCard, count: 8 },
              { id: 'goals', label: 'Goals', icon: Target, count: 4 },
              { id: 'analytics', label: 'Analytics', icon: BarChart3, count: 12 },
              { id: 'reports', label: 'Reports', icon: FileText, count: 6 }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center space-x-2 px-6 py-3 rounded-t-xl font-medium transition-all ${
                  activeTab === tab.id 
                    ? 'bg-white text-blue-700 shadow-lg' 
                    : 'text-blue-100 hover:bg-white/10'
                }`}
              >
                <tab.icon size={18} />
                <span>{tab.label}</span>
                {tab.count > 0 && (
                  <span className={`absolute -top-1 -right-1 w-5 h-5 text-xs rounded-full flex items-center justify-center ${
                    activeTab === tab.id ? 'bg-blue-100 text-blue-700' : 'bg-white/20 text-white'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Time Range Selector with Visual Feedback */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Financial Overview</h2>
            <p className="text-gray-600">Here's what's happening with your finances</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white rounded-xl border border-gray-200 p-1 shadow-sm">
              {['daily', 'weekly', 'monthly', 'yearly'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                    timeRange === range 
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
            <button className="flex items-center space-x-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 shadow-sm transition-all hover:shadow-md">
              <Calendar size={18} className="text-gray-600" />
              <span className="text-sm font-medium">June 2024</span>
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        {/* Enhanced Financial Metrics Grid with Visual Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {financialMetrics.map((metric, index) => (
            <div key={index} className="relative bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Background Gradient Effect */}
              <div className="absolute inset-0 rounded-2xl opacity-5" style={{background: metric.gradient}}></div>
              
              <div className="relative">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${metric.color} shadow-md`}>
                    <metric.icon className="text-white" size={24} />
                  </div>
                  <span className={`text-sm font-medium flex items-center ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    {metric.change}
                  </span>
                </div>
                <h3 className="text-gray-500 text-sm mb-1">{metric.title}</h3>
                <p className="text-2xl font-bold text-gray-800 mb-2">{metric.value}</p>
                <p className="text-xs text-gray-400 mb-3">{metric.detail}</p>
                
                {/* Enhanced Sparkline Chart */}
                <div className="h-12 relative">
                  <svg className="w-full h-full" viewBox="0 0 120 40">
                    <defs>
                      <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={metric.color.includes('blue') ? '#3b82f6' : metric.color.includes('green') ? '#10b981' : metric.color.includes('purple') ? '#8b5cf6' : '#f59e0b'} stopOpacity="0.1" />
                        <stop offset="100%" stopColor={metric.color.includes('blue') ? '#3b82f6' : metric.color.includes('green') ? '#10b981' : metric.color.includes('purple') ? '#8b5cf6' : '#f59e0b'} stopOpacity="0.5" />
                      </linearGradient>
                    </defs>
                    <path
                      d={`M 0,${40 - metric.sparkline[0]} ${metric.sparkline.slice(1).map((val, i) => `L ${(i + 1) * 10},${40 - val}`).join(' ')}`}
                      fill="none"
                      stroke={metric.trend === 'up' ? '#10b981' : '#ef4444'}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M 0,${40 - metric.sparkline[0]} ${metric.sparkline.slice(1).map((val, i) => `L ${(i + 1) * 10},${40 - val}`).join(' ')} L 120,40 L 0,40 Z`}
                      fill={`url(#gradient-${index})`}
                    />
                    
                    {/* Data points */}
                    {metric.sparkline.map((val, i) => (
                      <circle
                        key={i}
                        cx={i * 10}
                        cy={40 - val}
                        r="1.5"
                        fill="white"
                        stroke={metric.trend === 'up' ? '#10b981' : '#ef4444'}
                        strokeWidth="1"
                      />
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Dashboard Grid with Enhanced Visuals */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Expense Breakdown with Enhanced Donut Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">Spending Breakdown</h2>
                <p className="text-gray-500 text-sm">Where your money goes each month</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-xs text-gray-600">Expenses</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-xs text-gray-600">Savings</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-8">
              {/* Enhanced Donut Chart with Animation */}
              <div className="relative">
                <div className="relative w-64 h-64">
                  {/* Background Circle */}
                  <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#f3f4f6" strokeWidth="8" />
                  </svg>
                  
                  {/* Animated Donut Segments */}
                  <svg className="relative w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {expenseCategories.map((cat, i, arr) => {
                      const prevPercentage = arr.slice(0, i).reduce((sum, c) => sum + c.percentage, 0);
                      const dashArray = `${cat.percentage} ${100 - cat.percentage}`;
                      const dashOffset = -prevPercentage;
                      return (
                        <circle
                          key={i}
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke={cat.color}
                          strokeWidth="8"
                          strokeDasharray={dashArray}
                          strokeDashoffset={dashOffset}
                          opacity="0.9"
                          className="transition-all duration-1000"
                          style={{ strokeDashoffset: dashOffset }}
                        />
                      );
                    })}
                  </svg>
                  
                  {/* Center Content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-800">$6,350</div>
                      <div className="text-sm text-gray-500">Monthly Spend</div>
                      <div className="text-xs text-green-600 mt-1 flex items-center justify-center">
                        <ArrowDownRight size={12} />
                        <span>5% less than last month</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Legend with mini charts */}
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {expenseCategories.slice(0, 4).map((cat, i) => (
                    <div key={i} className="text-center">
                      <div className="text-xs font-medium text-gray-700">{cat.name}</div>
                      <div className="text-xs text-gray-500">{cat.percentage}%</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Category Details */}
              <div className="flex-1 space-y-3">
                {expenseCategories.map((cat, i) => (
                  <div key={i} className="group relative flex items-center justify-between p-3 hover:bg-gradient-to-r hover:from-gray-50 hover:to-white rounded-xl transition-all duration-200 hover:shadow-sm">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${cat.color} bg-opacity-10 group-hover:scale-110 transition-transform`}>
                        <cat.icon className={cat.iconColor} size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-gray-800 truncate">{cat.name}</div>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${cat.color} rounded-full transition-all duration-500`}
                              style={{ width: `${cat.percentage}%` }}
                            ></div>
                          </div>
                          <div className="text-xs text-gray-500">{cat.percentage}%</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-800">${cat.amount.toLocaleString()}</div>
                      <div className={`text-xs flex items-center justify-end ${cat.trend === 'up' ? 'text-red-500' : 'text-green-500'}`}>
                        {cat.trend === 'up' ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                        <span className="ml-0.5">{cat.trend !== 'stable' ? 'vs last month' : 'Stable'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Financial Goals with Visual Progress */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">Financial Goals</h2>
                <p className="text-gray-500 text-sm">Track your progress</p>
              </div>
              <button className="text-blue-600 text-sm font-medium hover:text-blue-700 flex items-center">
                <Target size={16} className="mr-1" />
                View All
              </button>
            </div>

            <div className="space-y-4">
              {financialGoals.map((goal, i) => (
                <div key={i} className="group relative p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:border-blue-200 transition-all duration-300 hover:shadow-md">
                  {/* Progress Background */}
                  <div 
                    className="absolute inset-0 rounded-xl opacity-10"
                    style={{ background: `linear-gradient(135deg, ${goal.color.replace('from-', '#').replace('to-', ' ')})` }}
                  ></div>
                  
                  <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${goal.color} bg-opacity-10`}>
                          <goal.icon className={goal.color.includes('blue') ? 'text-blue-600' : goal.color.includes('green') ? 'text-green-600' : goal.color.includes('purple') ? 'text-purple-600' : 'text-orange-600'} size={18} />
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">{goal.name}</div>
                          <div className="text-xs text-gray-500">Due {goal.deadline}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-800">${goal.current.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">of ${goal.target.toLocaleString()}</div>
                      </div>
                    </div>
                    
                    {/* Enhanced Progress Bar */}
                    <div className="mb-2">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>{goal.progress}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${goal.color} rounded-full transition-all duration-1000`}
                          style={{ width: `${goal.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    {/* Mini Visual Indicator */}
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>0%</span>
                      <span>50%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Grid with Enhanced Visuals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {/* Investment Portfolio with Mini Charts */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">Investment Portfolio</h2>
                <p className="text-gray-500 text-sm">Total Value: $58,320</p>
              </div>
              <div className="text-green-600 text-sm font-medium flex items-center bg-green-50 px-3 py-1 rounded-full">
                <ArrowUpRight size={16} />
                +8.4% this month
              </div>
            </div>

            <div className="space-y-4">
              {investmentPortfolio.map((item, i) => (
                <div key={i} className="group flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-all duration-200">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                      <span className="font-medium text-gray-800">{item.name}</span>
                    </div>
                    <div className="text-xs text-gray-500 px-2 py-0.5 bg-gray-100 rounded">
                      {item.allocation}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-800">${item.value.toLocaleString()}</div>
                    <div className={`text-xs ${item.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {item.change}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Enhanced Investment Growth Chart */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="h-32 relative">
                <svg className="w-full h-full" viewBox="0 0 300 100">
                  {/* Grid lines */}
                  {[20, 40, 60, 80].map((y, i) => (
                    <line key={i} x1="0" y1={y} x2="300" y2={y} stroke="#f3f4f6" strokeWidth="1" />
                  ))}
                  
                  {/* Investment lines */}
                  {investmentPortfolio.map((item, index) => (
                    <path
                      key={index}
                      d={`M 0,${100 - item.performance[0]} ${item.performance.slice(1).map((val, i) => `L ${(i + 1) * 25},${100 - val}`).join(' ')}`}
                      fill="none"
                      stroke={item.color.replace('bg-', '#')}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  ))}
                  
                  {/* Highlight current point */}
                  <circle cx="275" cy={100 - investmentPortfolio[0].performance[11]} r="3" fill="#3b82f6" />
                  <circle cx="275" cy={100 - investmentPortfolio[0].performance[11]} r="6" fill="#3b82f6" opacity="0.2" />
                </svg>
                
                {/* Legend */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400">
                  <span>Jan</span>
                  <span>Mar</span>
                  <span>May</span>
                  <span>Jul</span>
                  <span>Sep</span>
                  <span>Dec</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Transactions with Avatars */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">Recent Transactions</h2>
                <p className="text-gray-500 text-sm">Latest account activity</p>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-all hover:rotate-12">
                  <Upload size={18} className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-all hover:rotate-12">
                  <Download size={18} className="text-gray-600" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {recentTransactions.map((transaction, i) => (
                <div key={i} className="group flex items-center justify-between p-3 hover:bg-gradient-to-r hover:from-gray-50 hover:to-white rounded-xl transition-all duration-200 hover:shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${transaction.bgColor} group-hover:scale-110 transition-transform`}>
                      <span className="text-sm">{transaction.avatar}</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">{transaction.name}</div>
                      <div className="text-xs text-gray-500">
                        {transaction.date} • {transaction.category}
                      </div>
                    </div>
                  </div>
                  <div className={`font-semibold text-lg ${
                    transaction.type === 'income' ? 'text-green-600' :
                    transaction.type === 'investment' ? 'text-blue-600' :
                    'text-red-600'
                  }`}>
                    {transaction.amount}
                  </div>
                </div>
              ))}
            </div>

            {/* Visual Transaction Summary */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <div className="text-sm text-gray-500">Income</div>
                  <div className="text-xl font-bold text-green-600">+$3,925</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Expenses</div>
                  <div className="text-xl font-bold text-red-600">-$2,262</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Net</div>
                  <div className="text-xl font-bold text-blue-600">+$1,663</div>
                </div>
              </div>
            </div>
          </div>

          {/* Credit Score & Upcoming Bills */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            {/* Credit Score Section */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">Credit Score</h2>
                  <p className="text-gray-500 text-sm">Updated weekly</p>
                </div>
                <div className="text-green-600 text-sm font-medium flex items-center">
                  <ArrowUpRight size={16} />
                  +{creditScoreData.change} points
                </div>
              </div>
              
              {/* Credit Score Circle */}
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#f3f4f6" strokeWidth="8" />
                  <circle 
                    cx="50" cy="50" r="45" fill="none" 
                    stroke="url(#creditGradient)" 
                    strokeWidth="8" 
                    strokeLinecap="round"
                    strokeDasharray={`${creditScoreData.score / 1000 * 283} 283`}
                  />
                  <defs>
                    <linearGradient id="creditGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-3xl font-bold text-gray-800">{creditScoreData.score}</div>
                  <div className="text-xs text-gray-500">Excellent</div>
                </div>
              </div>
              
              {/* Credit Factors */}
              <div className="space-y-2">
                {creditScoreData.breakdown.map((factor, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{factor.factor}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${factor.color} rounded-full`}
                          style={{ width: `${factor.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">{factor.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Bills */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-gray-800">Upcoming Bills</h3>
                <div className="text-sm text-blue-600 hover:text-blue-700 font-medium cursor-pointer">
                  Pay All
                </div>
              </div>
              
              <div className="space-y-3">
                {upcomingBills.map((bill, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:border-blue-200 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        <bill.icon size={18} className="text-gray-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">{bill.name}</div>
                        <div className="text-xs text-gray-500">Due in {bill.daysLeft} days</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-800">${bill.amount}</div>
                      <div className={`text-xs px-2 py-0.5 rounded-full ${
                        bill.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {bill.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Cash Flow Chart */}
        <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Monthly Cash Flow</h2>
              <p className="text-gray-500 text-sm">Income vs Expenses trend</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-sm text-gray-600">Income</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-sm text-gray-600">Expenses</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-sm text-gray-600">Savings</span>
              </div>
            </div>
          </div>

          <div className="h-64">
            <svg className="w-full h-full" viewBox="0 0 800 200">
              {/* Grid lines */}
              {[0, 50, 100, 150, 200].map((y, i) => (
                <line key={i} x1="0" y1={y} x2="800" y2={y} stroke="#f3f4f6" strokeWidth="1" />
              ))}
              
              {/* Income bars */}
              {monthlyCashFlow.map((month, i) => (
                <g key={i}>
                  <rect
                    x={i * 120 + 30}
                    y={200 - (month.income / 10000) * 200}
                    width="30"
                    height={(month.income / 10000) * 200}
                    fill="#10b981"
                    opacity="0.8"
                    rx="4"
                  />
                  {/* Expense bars */}
                  <rect
                    x={i * 120 + 70}
                    y={200 - (month.expenses / 10000) * 200}
                    width="30"
                    height={(month.expenses / 10000) * 200}
                    fill="#ef4444"
                    opacity="0.8"
                    rx="4"
                  />
                  {/* Savings line */}
                  <circle
                    cx={i * 120 + 90}
                    cy={200 - (month.savings / 10000) * 200}
                    r="4"
                    fill="#3b82f6"
                  />
                  {/* Month labels */}
                  <text x={i * 120 + 65} y="195" textAnchor="middle" className="text-xs fill-gray-400">
                    {month.month}
                  </text>
                </g>
              ))}
              
              {/* Savings line connection */}
              <path
                d={`M 90,${200 - (monthlyCashFlow[0].savings / 10000) * 200} ${monthlyCashFlow.slice(1).map((month, i) => `L ${(i + 1) * 120 + 90},${200 - (month.savings / 10000) * 200}`).join(' ')}`}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            </svg>
          </div>
          
          {/* Summary Stats */}
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <div className="text-sm text-gray-600 mb-1">Avg. Monthly Income</div>
              <div className="text-2xl font-bold text-gray-800">$8,308</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-xl">
              <div className="text-sm text-gray-600 mb-1">Avg. Monthly Expenses</div>
              <div className="text-2xl font-bold text-gray-800">$6,425</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-sm text-gray-600 mb-1">Avg. Monthly Savings</div>
              <div className="text-2xl font-bold text-gray-800">$1,883</div>
            </div>
          </div>
        </div>

        {/* Quick Actions Footer with Enhanced Visuals */}
        <div className="mt-8 relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-2xl p-8 text-white overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white rounded-full blur-2xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-cyan-400 rounded-full blur-2xl"></div>
          </div>
          
          <div className="relative">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-6 md:mb-0 text-center md:text-left">
                <h3 className="text-2xl font-bold mb-2">Boost Your Financial Health</h3>
                <p className="text-blue-200">Take action to improve your financial wellness</p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <button className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-all transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl">
                  <div className="flex items-center space-x-2">
                    <Zap size={18} />
                    <span>Automate Savings</span>
                  </div>
                </button>
                <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/30 transition-all transform hover:-translate-y-0.5">
                  <div className="flex items-center space-x-2">
                    <TrendingUp size={18} />
                    <span>Investment Advice</span>
                  </div>
                </button>
                <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/30 transition-all transform hover:-translate-y-0.5">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck size={18} />
                    <span>Credit Score Check</span>
                  </div>
                </button>
              </div>
            </div>
            
            {/* Achievement Badges */}
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Award size={16} />
                <span className="text-sm">6 Month Savings Streak</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Crown size={16} />
                <span className="text-sm">Top 10% Investor</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Percent size={16} />
                <span className="text-sm">32% Savings Rate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}