//sections/SearchSection.tsx
"use client";
import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { FaSearch, FaPlay, FaUserGraduate } from "react-icons/fa";
import { useRouter } from "next/navigation";

interface SearchSectionProps {
  categories: string[];
  activeCat: string;
  setActiveCat: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showSearchResults: boolean;
  setShowSearchResults: (show: boolean) => void;
  searchResults: any[];
  setSearchResults: (results: any[]) => void;
  courses: any[];
  instructors: any[];
  handleResultClick: (result: any) => void;
}

const SearchSection: React.FC<SearchSectionProps> = ({
  categories = ["Все", "IT", "Маркетинг", "Дизайн", "Data Science", "Soft Skills"],
  activeCat = "Все",
  setActiveCat,
  searchQuery = "",
  setSearchQuery,
  showSearchResults = false,
  setShowSearchResults,
  searchResults = [],
  setSearchResults,
  courses = [],
  instructors = [],
  handleResultClick
}) => {
  const router = useRouter();

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    const results: any[] = [];

    courses.forEach((course) => {
      if (course.title.toLowerCase().includes(query.toLowerCase())) {
        results.push({ 
          type: "course", 
          id: course._id, 
          title: course.title, 
          description: course.instructor 
        });
      }
    });

    instructors.forEach((instructor) => {
      if (instructor.name.toLowerCase().includes(query.toLowerCase())) {
        results.push({ 
          type: "instructor", 
          id: instructor.name, 
          title: instructor.name, 
          description: instructor.role 
        });
      }
    });

    categories.forEach((category) => {
      if (category.toLowerCase().includes(query.toLowerCase()) && category !== "Все") {
        results.push({ 
          type: "category", 
          id: category, 
          title: category, 
          description: `${courses.filter((c) => c.category === category).length} курсов` 
        });
      }
    });

    setSearchResults(results.slice(0, 5));
    setShowSearchResults(results.length > 0);
  };

  return (
    <div className="flex flex-col lg:flex-row items-center gap-4 w-full max-w-6xl mx-4 lg:mx-8">
      {/* Search Bar */}
      <div className="flex-1 w-full lg:max-w-2xl">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaSearch className="h-4 w-4 text-gray-400" />
          </div>
          <input
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => searchQuery.length >= 1 && setShowSearchResults(true)}
            onBlur={() => setTimeout(() => setShowSearchResults(false), 150)}
            placeholder="Поиск курсов, преподавателей, категорий..."
            className="block w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white/5 border border-white/15 
                     focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500/50 
                     backdrop-blur-xl transition-all duration-200 placeholder-gray-400
                     hover:bg-white/7 hover:border-white/20"
          />
          
          {showSearchResults && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute z-50 mt-3 w-full rounded-2xl border border-white/15 
                       bg-gray-900/95 backdrop-blur-2xl shadow-2xl overflow-hidden"
            >
              {searchResults.length > 0 ? (
                <div className="py-2">
                  {searchResults.slice(0, 5).map((result, index) => (
                    <motion.div
                      key={`${result.type}-${result.id}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleResultClick(result)}
                      className="px-4 py-3.5 hover:bg-white/5 cursor-pointer transition-colors 
                               border-b border-white/5 last:border-b-0 active:scale-[0.98]"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-lg grid place-items-center border transition-colors
                            ${result.type === "course"
                              ? "bg-blue-500/15 text-blue-300 border-blue-500/30"
                              : result.type === "instructor"
                              ? "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30"
                              : "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                            }`}
                        >
                          {result.type === "course" ? (
                            <FaPlay className="w-3 h-3" />
                          ) : result.type === "instructor" ? (
                            <FaUserGraduate className="w-3 h-3" />
                          ) : (
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-white truncate">{result.title}</p>
                          <p className="text-sm text-gray-400 truncate">{result.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    onClick={() => {
                      router.push(`/course/platform/catalog?search=${encodeURIComponent(searchQuery)}`);
                      setShowSearchResults(false);
                    }}
                    className="px-4 py-3 bg-white/5 text-center text-sm text-blue-300 
                             hover:bg-white/10 cursor-pointer transition-colors border-t 
                             border-white/10 active:scale-[0.98] font-medium"
                  >
                    Показать все результаты ({searchResults.length})
                  </motion.div>
                </div>
              ) : (
                <div className="px-4 py-6 text-center">
                  <div className="text-gray-400 mb-2">Ничего не найдено</div>
                  <div className="text-sm text-gray-500">Попробуйте изменить запрос</div>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Categories Filter */}
      <div className="w-full lg:w-auto">
        <div className="flex flex-wrap gap-2 items-center justify-center lg:justify-start">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              className={`px-4 py-2 rounded-full border transition-colors ${
                activeCat === c
                  ? "border-blue-400 bg-blue-500/10 text-blue-200"
                  : "border-white/10 bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchSection;