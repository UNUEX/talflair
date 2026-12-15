// src/app/forum/page.tsx
"use client";
import "@/app/globals.css";
import { useCallback, useEffect, useMemo, useState } from "react";
import ForumLogic from "./ForumLogic";
import ForumComponents from "./ForumComponents";
import ForumLayout from "./ForumLayout";

export default function ForumPage() {
  const logic = ForumLogic();
  const components = ForumComponents(logic);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleScroll = useCallback(() => {
    setShowScrollTop(window.scrollY > 400);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Мемоизированные вычисления
  const todayPostsCount = useMemo(() => {
    const today = new Date().toDateString();
    return logic.allPosts.filter(post => 
      new Date(post.timestamp).toDateString() === today
    ).length;
  }, [logic.allPosts]);

  const statistics = useMemo(() => [
    { label: "Всего постов", value: logic.allPosts.length, color: "text-blue-600" },
    { label: "Активных пользователей", value: logic.staticActiveUsers.length, color: "text-green-600" },
    { label: "Новых сегодня", value: todayPostsCount, color: "text-purple-600" },
  ], [logic.allPosts, logic.staticActiveUsers, todayPostsCount]);

  return (
    <ForumLayout
      // State
      isLoading={logic.isLoading}
      isRedirecting={logic.isRedirecting}
      isCreatingPost={logic.isCreatingPost}
      expandedPost={logic.expandedPost}
      postType={logic.postType}
      searchQuery={logic.searchQuery}
      activeCategory={logic.activeCategory}
      filteredPosts={logic.filteredPosts}
      allPosts={logic.allPosts}
      staticActiveUsers={logic.staticActiveUsers}
      dynamicCategories={logic.dynamicCategories}
      
      // Functions
      setIsCreatingPost={logic.setIsCreatingPost}
      setActiveCategory={logic.setActiveCategory}
      setSearchQuery={logic.setSearchQuery}
      setExpandedPost={logic.setExpandedPost}
      setPostType={logic.setPostType}
      handleCreatePost={logic.handleCreatePost}
      
      // Components
      renderForumHeader={components.renderForumHeader}
      renderMobileMenu={components.renderMobileMenu}
      renderCategorySidebar={components.renderCategorySidebar}
      renderPostCard={components.renderPostCard}
      renderPostDetails={components.renderPostDetails}
      renderPostForm={components.renderPostForm}
      renderRecommendations={components.renderRecommendations}
      
      // UI
      showScrollTop={showScrollTop}
      scrollToTop={scrollToTop}
      
      // Data
      statistics={statistics}
    />
  );
}