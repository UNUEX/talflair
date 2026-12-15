// university/explore/page.tsx
"use client";
import { useState } from "react";
import { universitiesByCountry } from '../data/index';
import ExploreUI from "./ExploreUI";

// Список стран с данными
const countries = [
  { 
    id: "kz", 
    name: "Казахстан", 
    flag: "🇰🇿", 
    description: "Ведущие университеты Казахстана с программами на казахском, русском и английском языках",
    popularFields: ["IT", "Инженерия", "Медицина", "Бизнес", "Право", "Гуманитарные науки"],
    color: "from-blue-600 to-cyan-500",
    bgColor: "bg-gradient-to-r from-blue-50 to-cyan-50"
  },
  { 
    id: "uk", 
    name: "Великобритания", 
    flag: "🇬🇧", 
    description: "Старейшие университеты с традициями академического превосходства",
    popularFields: ["Экономика", "Право", "Гуманитарные науки", "Инженерия", "Искусство", "Медицина"],
    color: "from-blue-800 to-red-700",
    bgColor: "bg-gradient-to-r from-blue-50 to-red-100"
  },
  { 
    id: "usa", 
    name: "США", 
    flag: "🇺🇸", 
    description: "Университеты мирового уровня с программами по всем направлениям",
    popularFields: ["Компьютерные науки", "Бизнес", "Медицина", "Искусство", "Право", "Инженерия"],
    color: "from-blue-700 to-red-600",
    bgColor: "bg-gradient-to-r from-blue-50 to-red-50"
  },
  { 
    id: "ca", 
    name: "Канада", 
    flag: "🇨🇦", 
    description: "Высококачественное образование в мультикультурной среде с доступными ценами",
    popularFields: ["Компьютерные науки", "Инженерия", "Бизнес", "Медицина", "Экология", "Искусство"],
    color: "from-red-600 to-red-400",
    bgColor: "bg-gradient-to-r from-red-50 to-pink-50"
  },
  { 
    id: "de", 
    name: "Германия", 
    flag: "🇩🇪", 
    description: "Бесплатное образование в государственных университетах Германии",
    popularFields: ["Инженерия", "Технологии", "Естественные науки", "Медицина", "Бизнес", "Дизайн"],
    color: "from-black to-yellow-600",
    bgColor: "bg-gradient-to-r from-gray-50 to-yellow-50"
  },
  { 
    id: "fr", 
    name: "Франция", 
    flag: "🇫🇷", 
    description: "Престижные университеты с доступным образованием и богатой историей",
    popularFields: ["Инженерия", "Бизнес", "Искусство", "Гуманитарные науки", "Медицина", "Гастрономия"],
    color: "from-blue-600 to-red-600",
    bgColor: "bg-gradient-to-r from-blue-50 to-red-50"
  },
  { 
    id: "it", 
    name: "Италия", 
    flag: "🇮🇹", 
    description: "Исторические университеты в стране искусства, дизайна и архитектуры",
    popularFields: ["Дизайн", "Архитектура", "Искусство", "Инженерия", "Мода", "Кулинария"],
    color: "from-green-600 to-white to-red-600",
    bgColor: "bg-gradient-to-r from-green-50 to-white to-red-50"
  },
  { 
    id: "be", 
    name: "Бельгия", 
    flag: "🇧🇪", 
    description: "Мультиязычные университеты в сердце Европы с качественным образованием",
    popularFields: ["Европейское право", "Международные отношения", "Инженерия", "Бизнес", "Медицина", "Лингвистика"],
    color: "from-black to-yellow-600 to-red-600",
    bgColor: "bg-gradient-to-r from-yellow-50 to-red-50"
  },
  { 
    id: "kr", 
    name: "Южная Корея", 
    flag: "🇰🇷", 
    description: "Современные университеты с передовыми технологиями и инновациями",
    popularFields: ["IT", "Инженерия", "Бизнес", "Дизайн", "Медицина", "Культура"],
    color: "from-blue-500 to-red-500",
    bgColor: "bg-gradient-to-r from-blue-50 to-red-50"
  },
  { 
    id: "jp", 
    name: "Япония", 
    flag: "🇯🇵", 
    description: "Традиционные университеты с сильными программами в науке и технологиях",
    popularFields: ["Робототехника", "Инженерия", "Бизнес", "Искусство", "Медицина", "Языки"],
    color: "from-red-600 to-white",
    bgColor: "bg-gradient-to-r from-red-50 to-white"
  },
  { 
    id: "cn", 
    name: "Китай", 
    flag: "🇨🇳", 
    description: "Быстро развивающиеся университеты с глобальным влиянием",
    popularFields: ["Инженерия", "Бизнес", "Медицина", "Компьютерные науки", "Языки", "Архитектура"],
    color: "from-red-700 to-yellow-600",
    bgColor: "bg-gradient-to-r from-red-50 to-yellow-50"
  },
  { 
    id: "sg", 
    name: "Сингапур", 
    flag: "🇸🇬", 
    description: "Глобальные университеты в мировом финансовом и технологическом центре",
    popularFields: ["Бизнес", "Финансы", "IT", "Инженерия", "Дизайн", "Искусство"],
    color: "from-red-600 to-white",
    bgColor: "bg-gradient-to-r from-red-50 to-white"
  },
  { 
    id: "id", 
    name: "Индонезия", 
    flag: "🇮🇩", 
    description: "Ведущие университеты в тропической стране с уникальными программами",
    popularFields: ["Сельское хозяйство", "Медицина", "Бизнес", "Инженерия", "Культура", "Туризм"],
    color: "from-red-600 to-white",
    bgColor: "bg-gradient-to-r from-red-50 to-white"
  }
];

// Языки обучения
const availableLanguages = [
  { label: "Английский", key: "English" },
  { label: "Казахский", key: "Kazakh" },
  { label: "Русский", key: "Russian" },
  { label: "Немецкий", key: "German" },
  { label: "Французский", key: "French" },
  { label: "Итальянский", key: "Italian" },
  { label: "Испанский", key: "Spanish" },
  { label: "Нидерландский", key: "Dutch" },
  { label: "Корейский", key: "Korean" },
  { label: "Японский", key: "Japanese" },
  { label: "Китайский", key: "Chinese" },
  { label: "Индонезийский", key: "Indonesian" },
  { label: "Арабский", key: "Arabic" }
];

// Города по странам
const getCitiesByCountry = (countryId: string) => {
  switch(countryId) {
    case 'kz':
      return ["Все", "Алматы", "Астана", "Караганда", "Шымкент"];
    case 'uk':
      return ["Все", "London", "Oxford", "Cambridge", "Manchester", "Edinburgh", "Bristol", "Coventry"];
    case 'usa':
      return ["Все", "Cambridge", "Stanford", "Berkeley", "New Haven", "Princeton", "Chicago", "New York"];
    case 'ca':
      return ["Все", "Toronto", "Vancouver", "Montreal", "Waterloo", "Edmonton", "Hamilton", "Calgary"];
    case 'de':
      return ["Все", "Munich", "Berlin", "Heidelberg", "Aachen", "Freiburg", "Tübingen", "Hamburg"];
    case 'fr':
      return ["Все", "Paris", "Lyon", "Toulouse", "Strasbourg", "Marseille", "Nice", "Bordeaux"];
    case 'it':
      return ["Все", "Rome", "Milan", "Bologna", "Florence", "Naples", "Turin", "Venice"];
    case 'be':
      return ["Все", "Brussels", "Leuven", "Ghent", "Antwerp", "Liège", "Bruges", "Namur"];
    case 'kr':
      return ["Все", "Seoul", "Daejeon", "Pohang", "Ulsan", "Busan"];
    case 'jp':
      return ["Все", "Tokyo", "Kyoto", "Osaka", "Sendai", "Nagoya", "Sapporo", "Fukuoka"];
    case 'cn':
      return ["Все", "Beijing", "Shanghai", "Hangzhou", "Hefei", "Nanjing", "Guangzhou", "Wuhan"];
    case 'id':
      return ["Все", "Depok", "Bandung", "Yogyakarta", "Bogor", "Surabaya", "Semarang", "Malang"];
    case 'sg':
      return ["Все", "Singapore"];
    default:
      return ["Все"];
  }
};

// Программы по странам
const getProgramsByCountry = (countryId: string) => {
  const basePrograms = [
    { label: "Все", key: "" },
    { label: "IT", key: "it" },
    { label: "Медицина", key: "medicine" },
    { label: "Инженерия", key: "engineering" },
    { label: "Бизнес", key: "business" },
    { label: "Право", key: "law" },
    { label: "Экономика", key: "economics" },
    { label: "Социальные науки", key: "social" },
    { label: "Гуманитарные науки", key: "humanities" },
    { label: "Искусство", key: "arts" }
  ];

  if (countryId === 'uk') {
    return [
      ...basePrograms,
      { label: "Финансы", key: "finance" },
      { label: "Международные отношения", key: "international" },
      { label: "Дизайн", key: "design" },
      { label: "Архитектура", key: "architecture" }
    ];
  }

  return basePrograms;
};

const parseRanking = (ranking: string) => {
  const match = ranking.match(/\d+/);
  return match ? parseInt(match[0], 10) : 999;
};

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<'countries' | 'universities'>('countries');
  const [selectedCountry, setSelectedCountry] = useState<string | null>("kz");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedRanking, setSelectedRanking] = useState("Все");
  const [visibleUniversities, setVisibleUniversities] = useState(6);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);
  
  // Временные состояния для фильтров
  const [tempCity, setTempCity] = useState("");
  const [tempProgram, setTempProgram] = useState("");
  const [tempLanguages, setTempLanguages] = useState<string[]>([]);
  const [tempRanking, setTempRanking] = useState("Все");

  // Данные для текущей страны
  const currentCountry = selectedCountry ? countries.find(c => c.id === selectedCountry) || null : null;
  const currentUniversities = selectedCountry ? universitiesByCountry[selectedCountry as keyof typeof universitiesByCountry] : [];

  // Фильтрация стран
  const filteredCountries = countries.filter(country => 
    country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    country.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Функция выбора страны
  const handleCountrySelect = (countryId: string) => {
    setSelectedCountry(countryId);
    setActiveTab('universities');
    resetFilters();
  };

  // Функция возврата к списку стран
  const handleBackToCountries = () => {
    setActiveTab('countries');
  };

  // Обработчики для фильтров университетов
  const handleLanguageChange = (lang: string) => {
    setTempLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const applyFilters = () => {
    setSelectedCity(tempCity);
    setSelectedProgram(tempProgram);
    setSelectedLanguages(tempLanguages);
    setSelectedRanking(tempRanking);
  };

  const resetFilters = () => {
    setTempCity("");
    setTempProgram("");
    setTempLanguages([]);
    setTempRanking("Все");
    setSelectedCity("");
    setSelectedProgram("");
    setSelectedLanguages([]);
    setSelectedRanking("Все");
  };

  // Фильтрация университетов
  const filteredUniversities = currentUniversities.filter((university: any) => {
    const matchesSearch = university.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      university.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      university.city.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCity = !selectedCity || selectedCity === "Все" || university.city.toLowerCase().includes(selectedCity.toLowerCase());

    const matchKey = getProgramsByCountry(selectedCountry || '').find((p) => p.label === selectedProgram)?.key || "";
    const matchesProgram = !matchKey || 
      [...university.programs.undergraduate, ...university.programs.graduate].some((prog: string) => 
        prog.toLowerCase().includes(matchKey.toLowerCase())
      );

    const matchesLanguage = selectedLanguages.length === 0 || 
      selectedLanguages.some((lang) => university.languages.includes(lang));

    const matchesRanking = selectedRanking === "Все" ||
      (selectedRanking === "Top 5" && parseRanking(university.stats.ranking) <= 5) ||
      (selectedRanking === "Top 10" && parseRanking(university.stats.ranking) <= 10);

    return matchesSearch && matchesCity && matchesProgram && matchesLanguage && matchesRanking;
  });

  const toggleWishlist = (id: number) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleCart = (id: number) => {
    setCart(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Получаем актуальные списки для выбранной страны
  const availableCities = getCitiesByCountry(selectedCountry || 'kz');
  const availablePrograms = getProgramsByCountry(selectedCountry || 'kz');

  // Пропсы для UI компонента
  const uiProps = {
    activeTab,
    selectedCountry,
    searchQuery,
    visibleUniversities,
    wishlist,
    cart,
    tempCity,
    tempProgram,
    tempLanguages,
    tempRanking,
    currentCountry,
    currentUniversities,
    filteredCountries,
    filteredUniversities,
    availableLanguages,
    availableCities,
    availablePrograms,
    
    // Функции
    handleCountrySelect,
    handleBackToCountries,
    setSearchQuery,
    setVisibleUniversities,
    setTempCity,
    setTempProgram,
    setTempRanking,
    handleLanguageChange,
    applyFilters,
    resetFilters,
    toggleWishlist,
    toggleCart
  };

  return <ExploreUI {...uiProps} />;
}