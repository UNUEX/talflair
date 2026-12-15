// platform/components/components/CommentInput.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiSend } from "react-icons/fi";

interface CommentInputProps {
  onAdd: (text: string) => void;
}

const CommentInput: React.FC<CommentInputProps> = ({ onAdd }) => {
  const [comment, setComment] = useState("");

  return (
    <div className="flex items-center space-x-3">
      <input
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Your comment..."
        className="flex-1 p-3 rounded-full bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
      />
      <motion.button
        onClick={() => {
          onAdd(comment);
          setComment("");
        }}
        className="px-4 py-2 rounded-full bg-indigo-500 text-white hover:bg-indigo-600"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <FiSend size={18} />
      </motion.button>
    </div>
  );
};

export default CommentInput;