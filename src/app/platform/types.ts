// platform/types.ts
export type NavItem = 
  | "home"
  | "ai"
  | "profile"
  | "menu"
  | "messages"
  | "friends"
  | "bookmarks"
  | "events"
  | "notifications"
  | "logout"
  | "dashboard"
  | "bank"
  | "community";

export interface Profile {
  name: string;
  bio: string;
  avatar?: string;
  cover?: string;
  userType?: string;
}

export interface CommentItem {
  id: string;
  text: string;
  authorName: string;
  createdAt: number;
}

export interface Post {
  id: string;
  author: { name: string; avatar?: string };
  content: string;
  image?: string;
  likes: number;
  comments: CommentItem[];
  createdAt: number;
}

export interface Notification {
  id: string;
  type: "like" | "comment" | "friend" | "invitation";
  content: string;
  from: { name: string; avatar?: string };
  createdAt: number;
  action?: { label: string; onClick: () => void };
}

export interface Message {
  id: string;
  from: string;
  text: string;
  createdAt: number;
  attachment?: string | null;
}

export interface Chat {
  id: string;
  user: { name: string; avatar?: string; isOnline: boolean };
  lastMessage: string;
  lastMessageTime: number;
}

export interface Friend {
  id: string;
  name: string;
  avatar?: string;
  isOnline: boolean;
  university?: string;
  company?: string;
  createdAt: number;
}

export interface Bookmark {
  id: string;
  type: "post" | "vacancy" | "course" | "event";
  title: string;
  author: { name: string; avatar?: string };
  image?: string;
  tags: string[];
  createdAt: number;
}

export interface Event {
  id: string;
  title: string;
  date: number;
  location: string;
  isOnline: boolean;
  organizer: { name: string; avatar?: string };
  joined: boolean;
}