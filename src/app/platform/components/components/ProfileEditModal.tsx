// platform/components/components/ProfileEditModal.tsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Profile {
  name: string;
  bio: string;
  avatar?: string;
  cover?: string;
  userType?: string;
}

interface ProfileEditModalProps {
  profile: Profile;
  onSave: (name: string, bio: string) => void;
}

const ProfileEditModal: React.FC<ProfileEditModalProps> = ({ profile, onSave }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium hover:from-indigo-700 hover:to-purple-700 transition"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Редактировать профиль
      </motion.button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl p-6 w-full max-w-md border border-gray-200/30 dark:border-gray-700/30 shadow-lg"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Редактировать профиль</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Имя</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 rounded-lg border border-gray-200/50 dark:border-gray-700/50 bg-white/60 dark:bg-gray-800/60 focus:outline-none focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition text-base"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Биография</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full p-3 rounded-lg border border-gray-200/50 dark:border-gray-700/50 bg-white/60 dark:bg-gray-800/60 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition text-base"
                    rows={4}
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <motion.button
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 rounded-full border border-gray-200/50 dark:border-gray-700/50 text-gray-600 dark:text-gray-300 hover:bg-gray-100/30 dark:hover:bg-gray-700/30 transition text-base"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Отмена
                  </motion.button>
                  <motion.button
                    onClick={() => {
                      onSave(name, bio);
                      setIsOpen(false);
                    }}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 transition text-base"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Сохранить
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProfileEditModal;