// platform/page.tsx
// Modernized Next.js page component for a social media application using client-side rendering
"use client";

// Import necessary dependencies
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast, Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
// Import components
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MobileMenu from "./components/MobileMenu";
import HomePage from "./components/HomePage";
import ProfilePage from "./components/ProfilePage";
import DashboardPage from "./components/DashboardPage";
import BankPage from "./components/BankPage";
import CommunityPage from "./components/CommunityPage";
import MessagesPage from "./components/MessagesPage";
import FriendsPage from "./components/FriendsPage";
import BookmarksPage from "./components/BookmarksPage";
import EventsPage from "./components/EventsPage";
import NotificationsPage from "./components/NotificationsPage";
import RightSidebar from "./components/RightSidebar";
import MediumSidebar from "./components/MediumSidebar";
import ChatSidebar from "./components/ChatSidebar";
import AIChatPage from "./components/AIChatPage";
// Import types
import { 
  NavItem, 
  Profile, 
  Post, 
  CommentItem, 
  Notification, 
  Chat, 
  Friend, 
  Bookmark, 
  Event 
} from "./types"; 
// Import icons
import { FiLogOut } from "react-icons/fi";
export type { NavItem };
// ---------------------- Types ----------------------


// ---------------------- Helpers & Hooks ----------------------
function id() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

async function fileToDataUrl(file: File) {
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("File reading error"));
    reader.readAsDataURL(file);
  });
}

async function resizeImageDataUrl(dataUrl: string, maxWidth = 1200, quality = 0.8) {
  return await new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas unsupported"));
      ctx.drawImage(img, 0, 0, w, h);
      const out = canvas.toDataURL("image/jpeg", quality);
      resolve(out);
    };
    img.onerror = () => reject(new Error("Failed to load image for resizing"));
    img.src = dataUrl;
  });
}

function useImageStore(profile: Profile, setProfile: React.Dispatch<React.SetStateAction<Profile>>) {
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function _processAndSave(file: File, key: "avatar" | "cover") {
    setLoading(true);
    setError(null);
    try {
      if (!file.type.startsWith("image/")) throw new Error("File is not an image");
      const raw = await fileToDataUrl(file);
      const processed = await resizeImageDataUrl(raw, 1200, 0.8);
      const formData = new FormData();
      formData.append(key, file);

      const res = await fetch("http://localhost:5000/api/auth/profile", {
        method: "PUT",
        credentials: "include",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Error uploading image to server");

      const updated = { ...profile, [key]: processed };
      setProfile(updated);
      localStorage.setItem("profile", JSON.stringify(updated));
      toast.success(`${key === "avatar" ? "Avatar" : "Cover"} updated!`);
      if (mounted.current) setLoading(false);
      return processed;
    } catch (err: any) {
      console.error(err);
      if (mounted.current) {
        setError(err.message || "Upload error");
        setLoading(false);
        toast.error(err.message || "Upload error");
      }
    }
  }

  return {
    uploadAvatar: (file: File) => _processAndSave(file, "avatar"),
    uploadCover: (file: File) => _processAndSave(file, "cover"),
    loading,
    error,
    removeAvatar: async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/profile", {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ avatar: "" }),
        });

        if (!res.ok) throw new Error("Error removing avatar");
        const updated = { ...profile, avatar: "" } as Profile;
        setProfile(updated);
        localStorage.setItem("profile", JSON.stringify(updated));
        toast.success("Avatar removed!");
      } catch (err: any) {
        setError(err.message || "Error removing avatar");
        toast.error(err.message || "Error removing avatar");
      }
    },
    removeCover: async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/profile", {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cover: "" }),
        });

        if (!res.ok) throw new Error("Error removing cover");
        const updated = { ...profile, cover: "" } as Profile;
        setProfile(updated);
        localStorage.setItem("profile", JSON.stringify(updated));
        toast.success("Cover removed!");
      } catch (err: any) {
        setError(err.message || "Error removing cover");
        toast.error(err.message || "Error removing cover");
      }
    },
  };
}

// ---------------------- Component ----------------------
export default function SocialApp() {
  const [activeNavItem, setActiveNavItem] = useState<NavItem>("home");
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState("");
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [profile, setProfile] = useState<Profile>({
    name: "User Name",
    bio: "Your bio goes here.",
    avatar: "",
    cover: "",
  });
  const [openCommentsFor, setOpenCommentsFor] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [friendFilter, setFriendFilter] = useState<"all" | "recent" | "online">("all");
  const [friendSearch, setFriendSearch] = useState("");
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [bookmarkTab, setBookmarkTab] = useState<"post" | "vacancy" | "course" | "event">("post");
  const [events, setEvents] = useState<Event[]>([]);
  const [eventTab, setEventTab] = useState<"upcoming" | "mine" | "past">("upcoming");
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();


  // Функция для определения, на каких страницах скрывать сайдбары
const shouldHideSidebars = (): boolean => {
  const pagesWithoutSidebars: NavItem[] = ['community','bank','bookmarks','dashboard','events','friends','messages','notifications','profile','ai'];
  return pagesWithoutSidebars.includes(activeNavItem);
};

  // Load initial data
  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch user profile
        const resProfile = await fetch("http://localhost:5000/api/auth/check", {
          credentials: "include",
        });
        const dataProfile = await resProfile.json();
         console.log('User profile loaded:', {
      name: dataProfile.user?.name,
      type: dataProfile.user?.type,
      id: dataProfile.user?._id
    });
        if (resProfile.ok && dataProfile.user) {
          const avatarDataUrl = dataProfile.user.avatar
            ? await fetchImageAsDataUrl(`http://localhost:5000${dataProfile.user.avatar}`)
            : "/avatars/default.jpg";
          const coverDataUrl = dataProfile.user.cover
            ? await fetchImageAsDataUrl(`http://localhost:5000${dataProfile.user.cover}`)
            : "";
          const updatedProfile = {
            name: dataProfile.user.name || dataProfile.user.companyName || "User Name",
            bio: dataProfile.user.about || "Your bio goes here.",
            avatar: avatarDataUrl,
            cover: coverDataUrl,
            userType: dataProfile.user.type || "user",
          };
          setProfile(updatedProfile);
          localStorage.setItem("profile", JSON.stringify(updatedProfile));
          localStorage.setItem("userType", dataProfile.user.type || "user");
        } else {
          const raw = localStorage.getItem("profile");
          if (raw) {
            const savedProfile = JSON.parse(raw);
            setProfile({
              ...savedProfile,
              userType: localStorage.getItem("userType") || savedProfile.userType || "user",
            });
          }
        }

        // Fetch posts
        const resPosts = await fetch("http://localhost:5000/api/posts", {
          credentials: "include",
        });
        console.log('Posts response status:', resPosts.status);
        if (resPosts.ok) {
          const dataPosts = await resPosts.json();
          console.log('Loaded posts:', dataPosts.length);
          console.log('Posts data:', dataPosts);
          const postsWithAvatars = await Promise.all(
            dataPosts.map(async (post: any) => ({
              ...post,
              author: {
                ...post.author,
                avatar: post.author.avatar
                  ? await fetchImageAsDataUrl(`http://localhost:5000${post.author.avatar}`)
                  : "/avatars/default.jpg",
              },
            }))
          );
          setPosts(postsWithAvatars);
        }else {
        console.error('Failed to load posts:', resPosts.status);
      }

          // Загрузка мероприятий пользователя из БД
    try {
      const resEvents = await fetch("http://localhost:5000/api/events/user/my-events", {
        credentials: "include",
      });
      
      if (resEvents.ok) {
        const dataEvents = await resEvents.json();
        console.log('Loaded user events from DB:', dataEvents.events?.length || 0);
        
        if (dataEvents.events && dataEvents.events.length > 0) {
          const userEventsWithAvatars = await Promise.all(
            dataEvents.events.map(async (event: any) => {
              // Получаем аватар организатора
              let organizerAvatar = "/avatars/default.jpg";
              try {
                if (event.organizerId?.avatar) {
                  organizerAvatar = await fetchImageAsDataUrl(`http://localhost:5000${event.organizerId.avatar}`);
                }
              } catch (e) {
                console.warn('Error loading organizer avatar:', e);
              }
              
              return {
                id: event._id,
                title: event.title,
                date: new Date(event.startDate).getTime(),
                location: event.location || "Online",
                isOnline: event.format === 'online',
                organizer: {
                  name: event.organizerId?.name || event.organizerId?.companyName || "Organizer",
                  avatar: organizerAvatar
                },
                joined: true, // Пользователь является организатором
                status: event.status,
                category: event.category,
                format: event.format,
                maxParticipants: event.maxParticipants,
                currentParticipants: event.currentParticipants,
                isFromDb: true // Флаг, что событие из БД
              };
            })
          );
          
          // Добавляем к существующим событиям
          setEvents(prev => {
            const existingIds = new Set(prev.map(e => e.id));
            const newEvents = userEventsWithAvatars.filter((e: any) => !existingIds.has(e.id));
            return [...newEvents, ...prev]; // События из БД первыми
          });
        }
      } else {
        console.log('No user events found or auth error');
      }
    } catch (eventError) {
      console.warn('Error loading user events:', eventError);
    }

        // Mock data for notifications, chats, friends, bookmarks, and events
        setNotifications([
          {
            id: id(),
            type: "like",
            content: "Anna Smith liked your post",
            from: { name: "Anna Smith", avatar: "/avatars/anna.jpg" },
            createdAt: Date.now() - 1000 * 60 * 5,
          },
          {
            id: id(),
            type: "comment",
            content: "John Doe commented on your post",
            from: { name: "John Doe", avatar: "/avatars/john.jpg" },
            createdAt: Date.now() - 1000 * 60 * 60,
          },
        ]);

        setChats([
          {
            id: id(),
            user: { name: "Anna Smith", avatar: "/avatars/anna.jpg", isOnline: true },
            lastMessage: "Hey, how's it going?",
            lastMessageTime: Date.now() - 1000 * 60 * 10,
          },
          {
            id: id(),
            user: { name: "John Doe", avatar: "/avatars/john.jpg", isOnline: false },
            lastMessage: "See you tomorrow!",
            lastMessageTime: Date.now() - 1000 * 60 * 60,
          },
        ]);

        setFriends([
          {
            id: id(),
            name: "Anna Smith",
            avatar: "/avatars/anna.jpg",
            isOnline: true,
            university: "MIT",
            company: "Tech Corp",
            createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
          },
          {
            id: id(),
            name: "John Doe",
            avatar: "/avatars/john.jpg",
            isOnline: false,
            university: "Stanford",
            company: "Startup Inc",
            createdAt: Date.now() - 1000 * 60 * 60 * 24 * 10,
          },
        ]);

        setBookmarks([
          {
            id: id(),
            type: "post",
            title: "Interesting Tech Post",
            author: { name: "Tech Guru", avatar: "/avatars/tech.jpg" },
            image: "/images/tech-post.jpg",
            tags: ["tech", "innovation"],
            createdAt: Date.now() - 1000 * 60 * 60,
          },
        ]);

        setEvents([
          {
            id: id(),
            title: "Tech Meetup 2025",
            date: Date.now() + 1000 * 60 * 60 * 24 * 7,
            location: "Online",
            isOnline: true,
            organizer: { name: "Tech Events", avatar: "/avatars/tech.jpg" },
            joined: false,
          },
        ]);
      } catch (e) {
        console.warn("Error fetching data:", e);
      }

      

       // Проверяем, нужно ли открыть чужой профиль
    const urlParams = new URLSearchParams(window.location.search);
    const viewProfile = urlParams.get('viewProfile');
    
    if (viewProfile === 'true') {
      const tempProfile = sessionStorage.getItem('viewProfile');
      if (tempProfile) {
        const profileData = JSON.parse(tempProfile);
        // Загружаем данные профиля
        await loadExternalProfile(profileData.id, profileData.type);
        // Устанавливаем активную вкладку
        setActiveNavItem('profile');
        // Очищаем временное хранилище
        sessionStorage.removeItem('viewProfile');
      }
    }
  
    }
    fetchData();
  }, []);

  async function fetchImageAsDataUrl(url: string): Promise<string> {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      return await fileToDataUrl(blob as File);
    } catch (e) {
      console.warn(`Error fetching image ${url}:`, e);
      return "/avatars/default.jpg";
    }
  }

  const { uploadAvatar, uploadCover, loading, error, removeAvatar, removeCover } = useImageStore(
    profile,
    setProfile
  );

  async function handleLogout() {
    try {
      await fetch("http://localhost:5000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      toast.success("Logged out successfully!");
    } catch (e) {
      console.warn("Error logging out:", e);
      toast.error("Error logging out");
    }

    localStorage.removeItem("userName");
    localStorage.removeItem("userType");
    localStorage.removeItem("position");
    localStorage.removeItem("connections");
    localStorage.removeItem("about");

    setNewPost("");
    setSearchQuery("");
    setIsEditing(null);
    setOpenCommentsFor(null);

    router.push("/auth");
  }

  // page.tsx - функция addPost 
  async function addPost() {
    if (!newPost.trim() && !newPostImage) return;
    
    // Оптимизируем Data URL если он слишком большой
    let optimizedImage = newPostImage;
    if (newPostImage && newPostImage.length > 1000000) { // Если больше ~1MB
      try {
        optimizedImage = await resizeImageDataUrl(newPostImage, 800, 0.7);
        console.log('Image optimized from', newPostImage.length, 'to', optimizedImage.length);
      } catch (err) {
        console.warn('Image optimization failed, using original');
      }
    }

    const postData = {
      content: newPost.trim(),
      image: optimizedImage,
    };
    
    console.log('Sending post, content length:', postData.content.length, 'Image size:', postData.image?.length || 0);
    
    try {
      const res = await fetch("http://localhost:5000/api/posts", {
        method: "POST",
        credentials: "include",
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify(postData),
      });
      
      if (!res.ok) {
        const errorText = await res.text();
        console.error('Server response not OK:', res.status, errorText);
        throw new Error(`HTTP ${res.status}: ${errorText}`);
      }
      
      const newPostData = await res.json();
      console.log('Post created successfully');
      
      const newPostWithAvatar = {
        ...newPostData,
        author: {
          ...newPostData.author,
          avatar: profile.avatar || "/avatars/default.jpg",
        },
      };
      setPosts((prev) => [newPostWithAvatar, ...prev]);
      setNewPost("");
      setNewPostImage(null);
      toast.success("Post published!");
      
    } catch (err: any) {
      console.error("Error adding post:", err);
      
      // Более информативные сообщения об ошибках
      if (err.message.includes('Failed to fetch')) {
        toast.error("Network error - check if server is running on port 5000");
      } else if (err.message.includes('HTTP 413')) {
        toast.error("Image too large - try a smaller image");
      } else if (err.message.includes('HTTP 500')) {
        toast.error("Server error - check server logs");
      } else {
        toast.error(err.message || "Error adding post");
      }
    }
  }

  async function deletePost(postId: string) {
    try {
      const res = await fetch(`http://localhost:5000/api/posts/${postId}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        setPosts((prev) => prev.filter((p) => p.id !== postId));
        toast.success("Post deleted!");
      }
    } catch (err) {
      toast.error("Error deleting post");
    }
  }

  async function toggleLike(postId: string) {
    try {
      const res = await fetch(`http://localhost:5000/api/posts/${postId}/like`, {
        method: "PUT",
        credentials: "include",
      });
      if (res.ok) {
        const updatedPost = await res.json();
        setPosts((prev) =>
          prev.map((p) => (p.id === postId ? { ...updatedPost, id: updatedPost._id } : p))
        );
        toast.success("Like toggled!");
      }
    } catch (err) {
      toast.error("Error liking post");
    }
  }

  async function startEdit(postId: string) {
    setIsEditing(postId);
  }

  async function saveEdit(postId: string, content: string) {
    try {
      const res = await fetch(`http://localhost:5000/api/posts/${postId}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      if (res.ok) {
        const updatedPost = await res.json();
        setPosts((prev) =>
          prev.map((p) => (p.id === postId ? { ...updatedPost, id: updatedPost._id } : p))
        );
        setIsEditing(null);
        toast.success("Post updated!");
      }
    } catch (err) {
      toast.error("Error updating post");
    }
  }

  async function addComment(postId: string, text: string) {
    if (!text.trim()) return;
    try {
      const res = await fetch(`http://localhost:5000/api/posts/${postId}/comment`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (res.ok) {
        const updatedPost = await res.json();
        setPosts((prev) =>
          prev.map((p) => (p.id === postId ? { ...updatedPost, id: updatedPost._id } : p))
        );
        toast.success("Comment added!");
      }
    } catch (err) {
      toast.error("Error adding comment");
    }
  }

  async function saveProfileSimple(name: string, bio: string) {
    try {
      const res = await fetch("http://localhost:5000/api/auth/profile", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, about: bio }),
      });

      if (!res.ok) throw new Error("Error updating profile");
      const updated = { ...profile, name, bio };
      setProfile(updated);
      localStorage.setItem("profile", JSON.stringify(updated));
      toast.success("Profile updated!");
    } catch (e) {
      console.warn("Failed to save profile:", e);
      toast.error("Error updating profile");
    }
  }

  const filteredPosts = posts.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.content.toLowerCase().includes(q) ||
      p.author.name.toLowerCase().includes(q) ||
      p.comments.some((c) => c.text.toLowerCase().includes(q))
    );
  });

  const groupNotifications = () => {
    const now = Date.now();
    const today = now - 1000 * 60 * 60 * 24;
    const week = now - 1000 * 60 * 60 * 24 * 7;
    return {
      today: notifications.filter((n) => n.createdAt >= today),
      thisWeek: notifications.filter((n) => n.createdAt >= week && n.createdAt < today),
      earlier: notifications.filter((n) => n.createdAt < week),
    };
  };

  const filteredFriends = friends.filter((f) => {
    if (friendFilter === "online") return f.isOnline;
    if (friendFilter === "recent") return f.createdAt > Date.now() - 1000 * 60 * 60 * 24 * 7;
    return true;
  }).filter(
    (f) =>
      f.name.toLowerCase().includes(friendSearch.toLowerCase()) ||
      (f.university && f.university.toLowerCase().includes(friendSearch.toLowerCase())) ||
      (f.company && f.company.toLowerCase().includes(friendSearch.toLowerCase()))
  );

  const filteredBookmarks = bookmarks.filter((b) => b.type === bookmarkTab);
  const filteredEvents = events.filter((e) => {
    if (eventTab === "upcoming") return e.date > Date.now();
    if (eventTab === "mine") return e.joined;
    if (eventTab === "past") return e.date < Date.now();
    return true;
  });

  // ---------------------- Render Main Content ----------------------
  const renderMainContent = () => {
    switch (activeNavItem) {
      case "home":
        return (
          <HomePage
            profile={profile}
            newPost={newPost}
            setNewPost={setNewPost}
            newPostImage={newPostImage}
            setNewPostImage={setNewPostImage}
            addPost={addPost}
            filteredPosts={filteredPosts}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            openCommentsFor={openCommentsFor}
            setOpenCommentsFor={setOpenCommentsFor}
            startEdit={startEdit}
            saveEdit={saveEdit}
            deletePost={deletePost}
            toggleLike={toggleLike}
            addComment={addComment}
          />
        );
      case "ai": // Добавлено
      return <AIChatPage />;
      case "profile":
        return (
          <ProfilePage
            profile={profile}
            uploadAvatar={uploadAvatar}
            uploadCover={uploadCover}
            saveProfileSimple={saveProfileSimple}
            posts={posts}
            router={router}
          />
        );
      case "dashboard":
        return <DashboardPage />;
      case "bank":
        return <BankPage />;
      case "community":
        return <CommunityPage isDarkMode={isDarkMode} />;
      case "messages":
        return (
          <MessagesPage
            activeChat={activeChat}
            setActiveChat={setActiveChat}
            chats={chats}
            profile={profile}
            isDarkMode={isDarkMode} 
          />
        );
         case "friends":
          return <FriendsPage isDarkMode={isDarkMode} />;
      case "bookmarks":
        return (
          <BookmarksPage
            bookmarks={filteredBookmarks}
            bookmarkTab={bookmarkTab}
            setBookmarkTab={setBookmarkTab}
          />
        );
      case "events":
        return (
          <EventsPage
            events={filteredEvents}
            eventTab={eventTab}
            setEventTab={setEventTab}
            setEvents={setEvents}
          />
        );
      case "notifications":
        return (
          <NotificationsPage
            notifications={notifications}
            groupNotifications={groupNotifications}
          />
        );
      default:
        return null;
    }
  };

  // ---------------------- UI ----------------------
// В UI разделе page.tsx:
return (
  <div className={`min-h-screen flex flex-col ${isDarkMode ? "dark bg-gray-900" : "bg-gray-100"} text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300`}>
    <Toaster position="top-right" />
    
    {/* Header */}
    <Header
      isDarkMode={isDarkMode}
      setIsDarkMode={setIsDarkMode}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      profile={profile}
      setActiveNavItem={setActiveNavItem}
      activeNavItem={activeNavItem}
    />

    {/* Mobile Menu */}
    <MobileMenu
      activeNavItem={activeNavItem}
      setActiveNavItem={setActiveNavItem}
      handleLogout={handleLogout}
    />

    <div className="flex flex-1 pt-16">
  {/* Left Sidebar */}
  <Sidebar
    activeNavItem={activeNavItem}
    setActiveNavItem={setActiveNavItem}
    handleLogout={handleLogout}
    collapsed={collapsed}
    setCollapsed={setCollapsed}
  />

 
 {/* Main Content */}
  <main className={`flex-1 overflow-y-auto transition-all duration-300 ${
    collapsed ? 'md:ml-20' : 'md:ml-64'
  } ${
    shouldHideSidebars() ? '' : (
      rightCollapsed ? 
       'lg:mr-16 xl:mr-[calc(64px+256px)]' : 
        'lg:mr-80 xl:mr-[calc(320px+256px)]'
    )
  }`}>
    <div className="pt-4 px-4 md:px-6">
      {renderMainContent()}
    </div>
  </main>
  
  {/* Medium Sidebar - показывать только на разрешенных страницах */}
  {!shouldHideSidebars() && (
    <MediumSidebar 
      rightCollapsed={rightCollapsed}
      leftCollapsed={collapsed}
    />
  )}

  {/* Right Sidebar - показывать только на разрешенных страницах */}
  {!shouldHideSidebars() && (
    <RightSidebar
      collapsed={rightCollapsed}
      setCollapsed={setRightCollapsed}
    />
  )}
</div>
  </div>
  );
}

function loadExternalProfile(id: any, type: any) {
  throw new Error("Function not implemented.");
}
