// platform/components/HomePage.tsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCamera,
  FiPlus,
  FiX,
  FiHeart,
  FiMessageCircle,
  FiShare2,
  FiEdit2,
  FiTrash2,
  FiSend,
  FiShoppingBag,
  FiBookOpen,
} from "react-icons/fi";

interface Post {
  id: string;
  author: { name: string; avatar?: string };
  content: string;
  image?: string;
  likes: number;
  comments: Array<{
    id: string;
    text: string;
    authorName: string;
    createdAt: number;
  }>;
  createdAt: number;
}

interface HomePageProps {
  profile: {
    name: string;
    avatar?: string;
  };
  newPost: string;
  setNewPost: (value: string) => void;
  newPostImage: string | null;
  setNewPostImage: (value: string | null) => void;
  addPost: () => Promise<void>;
  filteredPosts: Post[];
  isEditing: string | null;
  setIsEditing: (value: string | null) => void;
  openCommentsFor: string | null;
  setOpenCommentsFor: (value: string | null) => void;
  startEdit: (postId: string) => Promise<void>;
  saveEdit: (postId: string, content: string) => Promise<void>;
  deletePost: (postId: string) => Promise<void>;
  toggleLike: (postId: string) => Promise<void>;
  addComment: (postId: string, text: string) => Promise<void>;
}

// Helper functions
async function fileToDataUrl(file: File) {
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("File reading error"));
    reader.readAsDataURL(file);
  });
}

async function resizeImageDataUrl(dataUrl: string, maxWidth = 800, quality = 0.7) {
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

const HomePage: React.FC<HomePageProps> = ({
  profile,
  newPost,
  setNewPost,
  newPostImage,
  setNewPostImage,
  addPost,
  filteredPosts,
  isEditing,
  setIsEditing,
  openCommentsFor,
  setOpenCommentsFor,
  startEdit,
  saveEdit,
  deletePost,
  toggleLike,
  addComment,
}) => {
  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 flex flex-col lg:flex-row gap-6">
      {/* Main Feed */}
      <div className="flex-1 max-w-3xl space-y-6">
        {/* Create Post */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img src={profile.avatar || "/avatars/default.jpg"} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 resize-none"
              />
              {newPostImage && (
                <div className="mt-3 relative">
                  <img src={newPostImage} alt="Preview" className="max-h-48 rounded-lg object-cover w-full" />
                  <button
                    onClick={() => setNewPostImage(null)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5"
                  >
                    <FiX size={16} />
                  </button>
                </div>
              )}
              <div className="flex justify-between items-center mt-3">
                <label className="cursor-pointer text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400">
                  <FiCamera size={20} />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      if (e.target.files && e.target.files[0]) {
                        const dataUrl = await fileToDataUrl(e.target.files[0]);
                        setNewPostImage(await resizeImageDataUrl(dataUrl));
                      }
                    }}
                  />
                </label>
                <motion.button
                  onClick={addPost}
                  className="px-4 py-2 rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiPlus className="inline mr-1" /> Post
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Posts Feed */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <img src={post.author.avatar || "/avatars/default.jpg"} alt="Author" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-gray-100">{post.author.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{new Date(post.createdAt).toLocaleString()}</div>
                      </div>
                    </div>
                    {isEditing === post.id ? (
                      <div className="mt-3">
                        <textarea
                          defaultValue={post.content}
                          className="w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
                        />
                        <div className="flex space-x-2 mt-2">
                          <motion.button
                            onClick={() => {
                              const textarea = document.querySelector(`textarea`) as HTMLTextAreaElement;
                              if (textarea) saveEdit(post.id, textarea.value);
                            }}
                            className="px-3 py-1.5 rounded-full bg-indigo-500 text-white hover:bg-indigo-600"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <FiCamera className="inline mr-1" /> Save
                          </motion.button>
                          <motion.button
                            onClick={() => setIsEditing(null)}
                            className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Cancel
                          </motion.button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-3 text-gray-700 dark:text-gray-300">{post.content}</div>
                    )}
                    {post.image && (
                      <div className="mt-3">
                        <img src={post.image} alt="Post" className="max-h-80 rounded-lg object-cover w-full" />
                      </div>
                    )}
                    <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-4">
                        <motion.button
                          onClick={() => toggleLike(post.id)}
                          className="flex items-center space-x-1 text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FiHeart />
                          <span>{post.likes}</span>
                        </motion.button>
                        <motion.button
                          onClick={() => setOpenCommentsFor(openCommentsFor === post.id ? null : post.id)}
                          className="flex items-center space-x-1 text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FiMessageCircle />
                          <span>{post.comments.length}</span>
                        </motion.button>
                        <motion.button
                          className="text-gray-600 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FiShare2 />
                        </motion.button>
                      </div>
                      <div className="flex items-center space-x-2">
                        <motion.button
                          onClick={() => startEdit(post.id)}
                          className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FiEdit2 size={16} />
                        </motion.button>
                        <motion.button
                          onClick={() => deletePost(post.id)}
                          className="text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FiTrash2 size={16} />
                        </motion.button>
                      </div>
                    </div>
                    {openCommentsFor === post.id && (
                      <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
                        <div className="space-y-3">
                          {post.comments.map((comment) => (
                            <div key={comment.id} className="flex items-start space-x-2">
                              <div className="w-8 h-8 rounded-full overflow-hidden">
                                <img src="/avatars/default.jpg" alt="Commenter" className="w-full h-full object-cover" />
                              </div>
                              <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-2">
                                <div className="font-semibold text-sm text-gray-900 dark:text-gray-100">{comment.authorName}</div>
                                <div className="text-sm text-gray-700 dark:text-gray-300">{comment.text}</div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">{new Date(comment.createdAt).toLocaleString()}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 flex items-center space-x-2">
                          <input
                            type="text"
                            placeholder="Add a comment..."
                            className="flex-1 p-2 rounded-full bg-gray-200 dark:bg-gray-600 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                addComment(post.id, (e.target as HTMLInputElement).value);
                                (e.target as HTMLInputElement).value = "";
                              }
                            }}
                          />
                          <motion.button
                            onClick={() => {
                              const input = document.querySelector(`input[type="text"]`) as HTMLInputElement;
                              if (input) {
                                addComment(post.id, input.value);
                                input.value = "";
                              }
                            }}
                            className="p-2 rounded-full bg-indigo-500 text-white hover:bg-indigo-600"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <FiSend size={16} />
                          </motion.button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
};

export default HomePage;