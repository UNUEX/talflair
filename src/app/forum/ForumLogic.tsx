// src/app/forum/ForumLogic.tsx
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import {
  FiSearch, FiBell, FiUser, FiHome, FiTrendingUp,
  FiBookmark, FiSettings, FiPlus, FiArrowUp,
  FiArrowDown, FiShare2, FiMoreHorizontal, FiMessageSquare,
  FiX, FiSend
} from "react-icons/fi";
import { FaRegCommentAlt, FaRegBookmark, FaBookmark } from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";
import { RiArticleLine, RiQuestionLine, RiDiscussLine, RiNewspaperLine, RiBookLine } from "react-icons/ri";

const DEFAULT_AVATAR = "/avatars/default.jpg";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Types
interface QuestionFormState {
  title: string;
  content: string;
  tags: string[];
  tagInput: string;
}

interface BlogFormState {
  title: string;
  content: string;
  image: string;
  readTime: string;
  tags: string[];
  tagInput: string;
}

interface DiscussionFormState {
  title: string;
  content: string;
  tags: string[];
  tagInput: string;
}

interface NewsFormState {
  title: string;
  content: string;
  source: string;
  tags: string[];
  tagInput: string;
}

interface ResourceFormState {
  title: string;
  content: string;
  link: string;
  tags: string[];
  tagInput: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  icon: JSX.Element;
  threads: number;
  color: string;
}

interface Comment {
  _id?: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  content: string;
  createdAt: string;
}

interface Post {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  category: string;
  votes: number;
  commentsCount: number;
  timestamp: string;
  isUpvoted: boolean;
  isDownvoted: boolean;
  isBookmarked: boolean;
  tags: string[];
  type: 'question' | 'blog' | 'discussion' | 'news' | 'resource';
  image?: string;
  readTime?: string;
  source?: string;
  link?: string;
}

interface User {
  id: string;
  name: string;
  avatar: string;
  role: string;
  online: boolean;
  points: number;
}

interface TrendingTag {
  id: string;
  name: string;
  posts: number;
}

// Static data
const categories: Category[] = [
  { id: '1', name: "Вопросы", description: "Задавайте вопросы и получайте ответы", icon: <RiQuestionLine className="text-blue-600" />, threads: 0, color: "bg-blue-600" },
  { id: '2', name: "Блоги", description: "Публикации и статьи", icon: <RiArticleLine className="text-purple-600" />, threads: 0, color: "bg-purple-600" },
  { id: '3', name: "Обсуждения", description: "Свободные темы для дискуссий", icon: <RiDiscussLine className="text-green-600" />, threads: 0, color: "bg-green-600" },
  { id: '4', name: "Новости", description: "Актуальные новости экосистемы", icon: <RiNewspaperLine className="text-red-600" />, threads: 0, color: "bg-red-600" },
  { id: '5', name: "Ресурсы", description: "Полезные материалы и руководства", icon: <RiBookLine className="text-yellow-600" />, threads: 0, color: "bg-yellow-600" },
];

const staticTrendingTags: TrendingTag[] = [
  { id: '1', name: "ENT", posts: 156 },
  { id: '2', name: "образование", posts: 98 },
  { id: '3', name: "карьера", posts: 87 },
  { id: '4', name: "программирование", posts: 76 },
  { id: '5', name: "стажировки", posts: 65 },
  { id: '6', name: "NU", posts: 54 },
  { id: '7', name: "математика", posts: 43 },
  { id: '8', name: "ML", posts: 32 },
];

const staticActiveUsers: User[] = [
  { id: '1', name: "Алишер", avatar: "/avatars/user1.jpg", role: "Модератор", online: true, points: 1243 },
  { id: '2', name: "Данияр", avatar: "/avatars/user2.jpg", role: "Эксперт", online: true, points: 876 },
  { id: '3', name: "Айгерим", avatar: "/avatars/user3.jpg", role: "HR", online: false, points: 542 },
  { id: '4', name: "Аружан", avatar: "/avatars/user4.jpg", role: "Активный участник", online: true, points: 321 },
  { id: '5', name: "Мерей", avatar: "/avatars/user5.jpg", role: "Новичок", online: false, points: 45 },
];

export default function useForumLogic() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [postType, setPostType] = useState<'question' | 'blog' | 'discussion' | 'news' | 'resource' | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dynamicCategories, setDynamicCategories] = useState<Category[]>(categories);
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [expandedPost, setExpandedPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [isAddingComment, setIsAddingComment] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const router = useRouter();
  const [userData, setUserData] = useState<{ name: string; avatar: string; type: string } | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState<string>("");
  const [avatarForHeader, setAvatarForHeader] = useState<string>("/avatars/default.jpg");
  const [userType, setUserType] = useState<string>("");
  const [userAvatarPath, setUserAvatarPath] = useState<string>(DEFAULT_AVATAR);

  // Form states с правильными типами
  const [questionForm, setQuestionForm] = useState<QuestionFormState>({
    title: "",
    content: "",
    tags: [],
    tagInput: ""
  });

  const [blogForm, setBlogForm] = useState<BlogFormState>({
    title: "",
    content: "",
    image: "",
    readTime: "",
    tags: [],
    tagInput: ""
  });

  const [discussionForm, setDiscussionForm] = useState<DiscussionFormState>({
    title: "",
    content: "",
    tags: [],
    tagInput: ""
  });

  const [newsForm, setNewsForm] = useState<NewsFormState>({
    title: "",
    content: "",
    source: "",
    tags: [],
    tagInput: ""
  });

  const [resourceForm, setResourceForm] = useState<ResourceFormState>({
    title: "",
    content: "",
    link: "",
    tags: [],
    tagInput: ""
  });

  // Helper functions
  const fileToDataUrl = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error("Ошибка чтения файла"));
      reader.readAsDataURL(file);
    });
  };

  const getAvatarUrl = (avatarPath: string | undefined): string => {
    if (!avatarPath || avatarPath === DEFAULT_AVATAR) return DEFAULT_AVATAR;
    if (avatarPath.startsWith('http') || avatarPath.startsWith('data:')) return avatarPath;
    if (avatarPath.startsWith('/avatars/') || avatarPath.startsWith('/covers/')) {
      return avatarPath;
    }
    return `${API_BASE_URL}${avatarPath}`;
  };

  // Auth check
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/auth/check', {
          credentials: 'include',
        });
        
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            const storedProfile = JSON.parse(localStorage.getItem("profile") || "{}");
            const rawPath = data.user.avatar || DEFAULT_AVATAR;
            setUserAvatarPath(rawPath);

            const displayAvatar = storedProfile.avatar && storedProfile.avatar.startsWith('data:') 
              ? storedProfile.avatar 
              : getAvatarUrl(rawPath);

            localStorage.setItem("userName", data.user.name || data.user.companyName);
            localStorage.setItem("userType", data.user.type);
            localStorage.setItem("avatar", displayAvatar);
            localStorage.setItem("userAvatarPath", rawPath);

            setUserName(data.user.name || data.user.companyName);
            setUserType(data.user.type);
            setAvatarForHeader(displayAvatar);
            setIsAuthenticated(true);

            setUserData({
              name: data.user.name || data.user.companyName,
              avatar: displayAvatar,
              type: data.user.type
            });
          } else {
            setIsAuthenticated(false);
            setUserData(null);
          }
        } else {
          setIsAuthenticated(false);
          setUserData(null);
        }
      } catch (err) {
        console.error('Auth check failed:', err);
        setIsAuthenticated(false);
        setUserData(null);
      }
    };

    checkAuth();
  }, []);

  // Handle image selection
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      fileToDataUrl(file).then(setImagePreview).catch(err => console.error(err));
    }
  };

  // Fetch comments
  const fetchComments = async (postId: string, postType: string) => {
    if (!postId) return;

    setIsLoadingComments(true);
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
      const typePath = postType === 'news' ? 'news' : `${postType.toLowerCase()}s`;
      const response = await fetch(`${baseUrl}/${typePath}/${postId}/comments`);

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.warn('Server returned non-JSON response for comments:', text.substring(0, 200));
        setComments([]);
        return;
      }

      if (response.status >= 200 && response.status < 300) {
        const data = await response.json();
        console.log('Fetched comments:', data);

        const safeComments: Comment[] = Array.isArray(data) ? data.filter((comment: any) => comment.author?.name).map((comment: any) => ({
          _id: comment._id,
          author: {
            name: comment.author.name,
            avatar: getAvatarUrl(comment.author?.avatar),
            role: comment.author?.role || "Участник"
          },
          content: comment.content || "",
          createdAt: comment.createdAt || new Date().toISOString()
        })) : [];

        setComments(safeComments);
        setExpandedPost((prev: Post | null) => prev ? { ...prev, commentsCount: safeComments.length } : null);
      } else {
        console.warn('No comments found or server error, using empty array');
        setComments([]);
        setExpandedPost((prev: Post | null) => prev ? { ...prev, commentsCount: 0 } : null);
      }
    } catch (err) {
      console.error('Error fetching comments:', err);
      setComments([]);
      setExpandedPost((prev: Post | null) => prev ? { ...prev, commentsCount: 0 } : null);
    } finally {
      setIsLoadingComments(false);
    }
  };

  // Add comment
  const addComment = async (postId: string, postType: string) => {
    try {
      const authCheck = await fetch('http://localhost:5000/api/auth/check', {
        credentials: 'include',
      });
      
      if (!authCheck.ok) {
        setIsRedirecting(true);
        setTimeout(() => {
          router.push(`/auth?returnUrl=${encodeURIComponent(window.location.href)}`);
        }, 500);
        return;
      }

      if (!newComment.trim()) {
        toast.error("Комментарий не может быть пустым");
        return;
      }

      setIsAddingComment(true);

      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
      const typePath = postType === 'news' ? 'news' : `${postType.toLowerCase()}s`;
      const endpoint = `${baseUrl}/${typePath}/${postId}/comments`;

      const authorData = userData ? {
        name: userData.name,
        avatar: userAvatarPath,
        role: userType || "Участник"
      } : {
        name: "User",
        avatar: DEFAULT_AVATAR,
        role: "Участник"
      };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          author: authorData,
          content: newComment.trim()
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const addedComment = await response.json();
      
      const uiAddedComment = {
        ...addedComment,
        author: {
          ...addedComment.author,
          avatar: getAvatarUrl(addedComment.author.avatar)
        }
      };
      
      setFilteredPosts(prevPosts =>
        prevPosts.map(post =>
          post.id === postId
            ? { ...post, commentsCount: (post.commentsCount || 0) + 1 }
            : post
        )
      );
      
      setComments(prevComments => [
        ...prevComments,
        uiAddedComment,
      ]);

      setExpandedPost((prev: Post | null) =>
        prev && prev.id === postId
          ? { ...prev, commentsCount: (prev.commentsCount || 0) + 1 }
          : prev
      );
      
      setNewComment("");
    } catch (err) {
      console.error('Error adding comment:', err);
      if (err instanceof Error && err.message.includes('401')) {
        setIsRedirecting(true);
        setTimeout(() => {
          router.push(`/auth?returnUrl=${encodeURIComponent(window.location.href)}`);
        }, 500);
      } else {
        toast.error(`Не удалось добавить комментарий: ${err instanceof Error ? err.message : String(err)}`);
      }
    } finally {
      setIsAddingComment(false);
    }
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await fetch('http://localhost:5000/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
      
      setUserData(null);
      setIsAuthenticated(false);
      setUserMenuOpen(false);
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

        const [blogsRes, discussionsRes, newsRes, questionsRes, resourcesRes] = await Promise.all([
          fetch(`${baseUrl}/blogs`).then(res => res.json()),
          fetch(`${baseUrl}/discussions`).then(res => res.json()),
          fetch(`${baseUrl}/news`).then(res => res.json()),
          fetch(`${baseUrl}/questions`).then(res => res.json()),
          fetch(`${baseUrl}/resources`).then(res => res.json()),
        ]);

        const blogs: Post[] = blogsRes.map((item: any) => ({
          id: item._id,
          title: item.title,
          content: item.content,
          author: {
            name: item.author?.name || "Аноним",
            avatar: getAvatarUrl(item.author?.avatar),
            role: item.author?.role || "Участник"
          },
          category: "Блоги",
          votes: item.votes || 0,
          commentsCount: item.comments?.length || 0,
          timestamp: new Date(item.createdAt).toLocaleString('ru', { dateStyle: 'short', timeStyle: 'short' }),
          isUpvoted: false,
          isDownvoted: false,
          isBookmarked: false,
          tags: item.tags || [],
          type: 'blog',
          image: item.image ? `${API_BASE_URL}${item.image}` : undefined,
          readTime: item.readTime || undefined
        }));

        const discussions: Post[] = discussionsRes.map((item: any) => ({
          id: item._id,
          title: item.title,
          content: item.content,
          author: {
            name: item.author?.name || "Аноним",
            avatar: getAvatarUrl(item.author?.avatar),
            role: item.author?.role || "Участник"
          },
          category: "Обсуждения",
          votes: item.votes || 0,
          commentsCount: item.comments?.length || 0,
          timestamp: new Date(item.createdAt).toLocaleString('ru', { dateStyle: 'short', timeStyle: 'short' }),
          isUpvoted: false,
          isDownvoted: false,
          isBookmarked: false,
          tags: item.tags || [],
          type: 'discussion'
        }));

        const news: Post[] = newsRes.map((item: any) => ({
          id: item._id,
          title: item.title,
          content: item.content,
          author: {
            name: item.author?.name || "Аноним",
            avatar: getAvatarUrl(item.author?.avatar),
            role: item.author?.role || "Участник"
          },
          category: "Новости",
          votes: item.votes || 0,
          commentsCount: item.comments?.length || 0,
          timestamp: new Date(item.createdAt).toLocaleString('ru', { dateStyle: 'short', timeStyle: 'short' }),
          isUpvoted: false,
          isDownvoted: false,
          isBookmarked: false,
          tags: item.tags || [],
          type: 'news',
          source: item.source || undefined
        }));

        const questions: Post[] = questionsRes.map((item: any) => ({
          id: item._id,
          title: item.title,
          content: item.content,
          author: {
            name: item.author?.name || "Аноним",
            avatar: getAvatarUrl(item.author?.avatar),
            role: item.author?.role || "Участник"
          },
          category: "Вопросы",
          votes: item.votes || 0,
          commentsCount: item.comments?.length || 0,
          timestamp: new Date(item.createdAt).toLocaleString('ru', { dateStyle: 'short', timeStyle: 'short' }),
          isUpvoted: false,
          isDownvoted: false,
          isBookmarked: false,
          tags: item.tags || [],
          type: 'question'
        }));

        const resources: Post[] = resourcesRes.map((item: any) => ({
          id: item._id,
          title: item.title,
          content: item.content,
          author: {
            name: item.author?.name || "Аноним",
            avatar: getAvatarUrl(item.author?.avatar),
            role: item.author?.role || "Участник"
          },
          category: "Ресурсы",
          votes: item.votes || 0,
          commentsCount: item.comments?.length || 0,
          timestamp: new Date(item.createdAt).toLocaleString('ru', { dateStyle: 'short', timeStyle: 'short' }),
          isUpvoted: false,
          isDownvoted: false,
          isBookmarked: false,
          tags: item.tags || [],
          type: 'resource',
          link: item.link || undefined
        }));

        const allPostsData = [...blogs, ...discussions, ...news, ...questions, ...resources];

        const updatedCategories = categories.map(category => ({
          ...category,
          threads: allPostsData.filter(post => post.category === category.name).length
        }));

        setDynamicCategories(updatedCategories);
        setAllPosts(allPostsData);
        setFilteredPosts(allPostsData);
      } catch (err: any) {
        setError("Не удалось загрузить данные. Попробуйте позже.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter posts
  useEffect(() => {
    let result = [...allPosts];

    if (activeCategory) {
      result = result.filter(post => post.category === activeCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(post =>
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    setFilteredPosts(result);
  }, [activeCategory, searchQuery, allPosts]);

  // Handle comments when expanded post changes
  useEffect(() => {
    if (expandedPost) {
      fetchComments(expandedPost.id, expandedPost.type);
    } else {
      setComments([]);
      setNewComment('');
    }
  }, [expandedPost?.id, expandedPost?.type]);

  // Handle upvote
  const handleUpvote = (postId: string) => {
    setFilteredPosts(prev => prev.map(post => {
      if (post.id === postId) {
        if (post.isUpvoted) {
          return { ...post, votes: post.votes - 1, isUpvoted: false };
        }
        if (post.isDownvoted) {
          return { ...post, votes: post.votes + 2, isUpvoted: true, isDownvoted: false };
        }
        return { ...post, votes: post.votes + 1, isUpvoted: true };
      }
      return post;
    }));

    if (expandedPost && expandedPost.id === postId) {
      setExpandedPost((prev: Post | null) => {
        if (!prev) return null;
        if (prev.isUpvoted) {
          return { ...prev, votes: prev.votes - 1, isUpvoted: false };
        }
        if (prev.isDownvoted) {
          return { ...prev, votes: prev.votes + 2, isUpvoted: true, isDownvoted: false };
        }
        return { ...prev, votes: prev.votes + 1, isUpvoted: true };
      });
    }
  };

  // Handle downvote
  const handleDownvote = (postId: string) => {
    setFilteredPosts(prev => prev.map(post => {
      if (post.id === postId) {
        if (post.isDownvoted) {
          return { ...post, votes: post.votes + 1, isDownvoted: false };
        }
        if (post.isUpvoted) {
          return { ...post, votes: post.votes - 2, isUpvoted: false, isDownvoted: true };
        }
        return { ...post, votes: post.votes - 1, isDownvoted: true };
      }
      return post;
    }));
    if (expandedPost && expandedPost.id === postId) {
      setExpandedPost((prev: Post | null) => {
        if (!prev) return null;
        if (prev.isDownvoted) {
          return { ...prev, votes: prev.votes + 1, isDownvoted: false };
        }
        if (prev.isUpvoted) {
          return { ...prev, votes: prev.votes - 2, isUpvoted: false, isDownvoted: true };
        }
        return { ...prev, votes: prev.votes - 1, isDownvoted: true };
      });
    }
  };

  // Toggle bookmark
  const toggleBookmark = (postId: string) => {
    setFilteredPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return { ...post, isBookmarked: !post.isBookmarked };
      }
      return post;
    }));
    if (expandedPost && expandedPost.id === postId) {
      setExpandedPost((prev: Post | null) => prev ? { ...prev, isBookmarked: !prev.isBookmarked } : null);
    }
  };

  // Handle add tag
  const handleAddTag = (formType: string) => {
    switch (formType) {
      case 'question': {
        const tagInput = questionForm.tagInput.trim();
        if (tagInput) {
          setQuestionForm((prev) => {
            if (prev.tags.includes(tagInput)) {
              toast.error('Этот тег уже добавлен');
              return { ...prev, tagInput: '' };
            }
            return { 
              ...prev, 
              tags: [...prev.tags, tagInput], 
              tagInput: '' 
            };
          });
        }
        break;
      }
      case 'blog': {
        const tagInput = blogForm.tagInput.trim();
        if (tagInput) {
          setBlogForm((prev) => {
            if (prev.tags.includes(tagInput)) {
              toast.error('Этот тег уже добавлен');
              return { ...prev, tagInput: '' };
            }
            return { 
              ...prev, 
              tags: [...prev.tags, tagInput], 
              tagInput: '' 
            };
          });
        }
        break;
      }
      case 'discussion': {
        const tagInput = discussionForm.tagInput.trim();
        if (tagInput) {
          setDiscussionForm((prev) => {
            if (prev.tags.includes(tagInput)) {
              toast.error('Этот тег уже добавлен');
              return { ...prev, tagInput: '' };
            }
            return { 
              ...prev, 
              tags: [...prev.tags, tagInput], 
              tagInput: '' 
            };
          });
        }
        break;
      }
      case 'news': {
        const tagInput = newsForm.tagInput.trim();
        if (tagInput) {
          setNewsForm((prev) => {
            if (prev.tags.includes(tagInput)) {
              toast.error('Этот тег уже добавлен');
              return { ...prev, tagInput: '' };
            }
            return { 
              ...prev, 
              tags: [...prev.tags, tagInput], 
              tagInput: '' 
            };
          });
        }
        break;
      }
      case 'resource': {
        const tagInput = resourceForm.tagInput.trim();
        if (tagInput) {
          setResourceForm((prev) => {
            if (prev.tags.includes(tagInput)) {
              toast.error('Этот тег уже добавлен');
              return { ...prev, tagInput: '' };
            }
            return { 
              ...prev, 
              tags: [...prev.tags, tagInput], 
              tagInput: '' 
            };
          });
        }
        break;
      }
      default:
        return;
    }
  };

  // Handle remove tag
  const handleRemoveTag = (formType: string, tag: string) => {
    switch (formType) {
      case 'question':
        setQuestionForm((prev) => ({
          ...prev,
          tags: prev.tags.filter(t => t !== tag)
        }));
        break;
      case 'blog':
        setBlogForm((prev) => ({
          ...prev,
          tags: prev.tags.filter(t => t !== tag)
        }));
        break;
      case 'discussion':
        setDiscussionForm((prev) => ({
          ...prev,
          tags: prev.tags.filter(t => t !== tag)
        }));
        break;
      case 'news':
        setNewsForm((prev) => ({
          ...prev,
          tags: prev.tags.filter(t => t !== tag)
        }));
        break;
      case 'resource':
        setResourceForm((prev) => ({
          ...prev,
          tags: prev.tags.filter(t => t !== tag)
        }));
        break;
    }
  };

  // Handle create post
  const handleCreatePost = async () => {
    if (!isAuthenticated || !userData) {
      toast.error("Пожалуйста, войдите в систему для создания поста");
      setIsRedirecting(true);
      setTimeout(() => {
        router.push(`/auth?returnUrl=${encodeURIComponent(window.location.href)}`);
      }, 500);
      return;
    }

    if (!postType) {
      toast.error("Выберите тип поста");
      return;
    }

    try {
      // Проверка аутентификации на сервере
      const authCheck = await fetch(`${API_BASE_URL}/api/auth/check`, {
        method: 'GET',
        credentials: 'include',
      });

      if (!authCheck.ok) {
        throw new Error('Неавторизован');
      }

      let endpoint: string;
      let headers: { [key: string]: string } = {};
      let body: FormData | string;

      switch (postType) {
        case 'blog':
          if (!blogForm.title || !blogForm.content || !selectedImage) {
            toast.error("Заголовок, содержание и изображение обязательны");
            return;
          }
          const formData = new FormData();
          formData.append('title', blogForm.title);
          formData.append('content', blogForm.content);
          formData.append('image', selectedImage);
          if (blogForm.readTime) formData.append('readTime', blogForm.readTime);
          formData.append('tags', JSON.stringify(blogForm.tags));
          formData.append('author', JSON.stringify({
            name: userData.name,
            avatar: userAvatarPath,
            role: userType || 'Участник'
          }));
          endpoint = `${API_BASE_URL}/api/blogs`;
          body = formData;
          break;

        case 'question':
          if (!questionForm.title || !questionForm.content) {
            toast.error("Заголовок и содержание обязательны");
            return;
          }
          body = JSON.stringify({
            title: questionForm.title,
            content: questionForm.content,
            tags: questionForm.tags,
            author: {
              name: userData.name,
              avatar: userAvatarPath,
              role: userType || 'Участник'
            }
          });
          endpoint = `${API_BASE_URL}/api/questions`;
          headers = { 'Content-Type': 'application/json' };
          break;

        case 'discussion':
          if (!discussionForm.title || !discussionForm.content) {
            toast.error("Заголовок и содержание обязательны");
            return;
          }
          body = JSON.stringify({
            title: discussionForm.title,
            content: discussionForm.content,
            tags: discussionForm.tags,
            author: {
              name: userData.name,
              avatar: userAvatarPath,
              role: userType || 'Участник'
            }
          });
          endpoint = `${API_BASE_URL}/api/discussions`;
          headers = { 'Content-Type': 'application/json' };
          break;

        case 'news':
          if (!newsForm.title || !newsForm.content) {
            toast.error("Заголовок и содержание обязательны");
            return;
          }
          body = JSON.stringify({
            title: newsForm.title,
            content: newsForm.content,
            source: newsForm.source,
            tags: newsForm.tags,
            author: {
              name: userData.name,
              avatar: userAvatarPath,
              role: userType || 'Участник'
            }
          });
          endpoint = `${API_BASE_URL}/api/news`;
          headers = { 'Content-Type': 'application/json' };
          break;

        case 'resource':
          if (!resourceForm.title || !resourceForm.content) {
            toast.error("Заголовок и содержание обязательны");
            return;
          }
          body = JSON.stringify({
            title: resourceForm.title,
            content: resourceForm.content,
            link: resourceForm.link,
            tags: resourceForm.tags,
            author: {
              name: userData.name,
              avatar: userAvatarPath,
              role: userType || 'Участник'
            }
          });
          endpoint = `${API_BASE_URL}/api/resources`;
          headers = { 'Content-Type': 'application/json' };
          break;

        default:
          return;
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        body,
        headers,
        credentials: 'include'
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 401) {
          setIsAuthenticated(false);
          setUserData(null);
          setIsRedirecting(true);
          setTimeout(() => {
            router.push(`/auth?returnUrl=${encodeURIComponent(window.location.href)}`);
          }, 500);
          return;
        }
        throw new Error(errorData.message || 'Ошибка при создании поста');
      }

      const newPost = await response.json();
      setAllPosts((prev) => [{
        ...newPost,
        id: newPost._id,
        category: postType === 'blog' ? 'Блоги' : 
                 postType === 'question' ? 'Вопросы' :
                 postType === 'discussion' ? 'Обсуждения' :
                 postType === 'news' ? 'Новости' : 'Ресурсы',
        votes: newPost.votes || 0,
        commentsCount: newPost.comments?.length || 0,
        timestamp: new Date(newPost.createdAt).toLocaleString('ru', { dateStyle: 'short', timeStyle: 'short' }),
        isUpvoted: false,
        isDownvoted: false,
        isBookmarked: false,
        tags: newPost.tags || [],
        type: postType,
        author: {
          name: newPost.author.name,
          avatar: getAvatarUrl(newPost.author.avatar),
          role: newPost.author.role || 'Участник'
        },
        image: newPost.image ? `${API_BASE_URL}${newPost.image}` : undefined,
        readTime: newPost.readTime || undefined,
        source: newPost.source || undefined,
        link: newPost.link || undefined
      }, ...prev]);

      // Reset forms
      setQuestionForm({ title: '', content: '', tags: [], tagInput: '' });
      setBlogForm({ title: '', content: '', image: '', readTime: '', tags: [], tagInput: '' });
      setDiscussionForm({ title: '', content: '', tags: [], tagInput: '' });
      setNewsForm({ title: '', content: '', source: '', tags: [], tagInput: '' });
      setResourceForm({ title: '', content: '', link: '', tags: [], tagInput: '' });
      setSelectedImage(null);
      setImagePreview('');
      setIsCreatingPost(false);
      setPostType(null);
      toast.success('Пост успешно создан!');
    } catch (error: any) {
      console.error('Error creating post:', error);
      toast.error(error.message || 'Произошла ошибка при создании поста');
    }
  };

  return {
    // State
    activeCategory, setActiveCategory,
    searchQuery, setSearchQuery,
    filteredPosts, setFilteredPosts,
    mobileMenuOpen, setMobileMenuOpen,
    userMenuOpen, setUserMenuOpen,
    notificationsOpen, setNotificationsOpen,
    isCreatingPost, setIsCreatingPost,
    postType, setPostType,
    isLoading,
    error,
    dynamicCategories,
    allPosts, setAllPosts,
    expandedPost, setExpandedPost,
    comments, setComments,
    newComment, setNewComment,
    isLoadingComments,
    isAddingComment,
    isRedirecting, setIsRedirecting,
    selectedImage, setSelectedImage,
    imagePreview, setImagePreview,
    userData, setUserData,
    isAuthenticated, setIsAuthenticated,
    userName, setUserName,
    avatarForHeader, setAvatarForHeader,
    userType, setUserType,
    userAvatarPath, setUserAvatarPath,
    
    // Form states
    questionForm, setQuestionForm,
    blogForm, setBlogForm,
    discussionForm, setDiscussionForm,
    newsForm, setNewsForm,
    resourceForm, setResourceForm,
    
    // Static data
    staticTrendingTags,
    staticActiveUsers,
    categories,
    
    // Functions
    fileToDataUrl,
    getAvatarUrl,
    handleImageSelect,
    fetchComments,
    addComment,
    handleLogout,
    handleUpvote,
    handleDownvote,
    toggleBookmark,
    handleAddTag,
    handleRemoveTag,
    handleCreatePost,
    router
  };
}