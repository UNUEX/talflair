//auth/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState<"user" | "legal">("user");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [organizationType, setOrganizationType] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [bin, setBin] = useState("");
  const [industry, setIndustry] = useState("");
  const [about, setAbout] = useState("");
  const [error, setError] = useState("");
  const [returnUrl, setReturnUrl] = useState("/platform");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Array of images to cycle through
  const images = [
    "/img/aut1.png",
    "/img/aut2.png",
    "/img/aut3.png",
    "/img/aut4.png",
    "/img/aut5.png",
  ];

  // Effect to cycle images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(interval);
  }, [images.length]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const returnUrlParam = urlParams.get('returnUrl');
      if (returnUrlParam) {
        setReturnUrl(returnUrlParam);
      }
    }
  }, []);

  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => setIsTransitioning(false), 300);
    return () => clearTimeout(timer);
  }, [isLogin, userType]);

  const switchToLogin = () => {
    setIsLogin(true);
    clearForm();
  };

  const switchToRegister = () => {
    setIsLogin(false);
    clearForm();
  };

  const clearForm = () => {
    setEmail("");
    setPassword("");
    setName("");
    setCompanyName("");
    setOrganizationType("");
    setCountry("");
    setCity("");
    setBin("");
    setIndustry("");
    setAbout("");
    setError("");
  };

  async function fileToDataUrl(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error("Ошибка чтения изображения"));
      reader.readAsDataURL(blob);
    });
  }

  async function fetchImageAsDataUrl(url: string): Promise<string> {
    try {
      const response = await fetch(url);
      if (!response.ok) return "";
      const blob = await response.blob();
      return await fileToDataUrl(blob);
    } catch (e) {
      console.warn(`Ошибка загрузки изображения ${url}:`, e);
      return "";
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!email || !password) {
      setError("Введите email и пароль");
      setIsLoading(false);
      return;
    }

    if (!isLogin && userType === "user" && !name) {
      setError("Введите имя");
      setIsLoading(false);
      return;
    }

    if (!isLogin && userType === "legal") {
      if (!companyName || !organizationType || !country || !city || !bin || !industry) {
        setError("Заполните все обязательные поля для юр. лица");
        setIsLoading(false);
        return;
      }
    }

    const endpoint = isLogin ? "login" : "register";
    const path = userType === "legal" ? "/api/auth/legal" : "/api/auth";

    const payload = userType === "user"
      ? { email, password, name }
      : isLogin
      ? { email, password }
      : {
          email,
          password,
          name: companyName,
          organizationType,
          country,
          city,
          bin,
          industry,
          about,
        };

    try {
      console.log('Sending request to:', `http://localhost:5000${path}/${endpoint}`);
      console.log('Payload:', { ...payload, password: '***' });

      const res = await fetch(`http://localhost:5000${path}/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      console.log('Response status:', res.status);
      console.log('Response data:', data);

      if (!res.ok) {
        const errorMessage = data.message || 
                            data.error || 
                            `Ошибка ${res.status} при ${isLogin ? 'входе' : 'регистрации'}`;
        setError(errorMessage);
        setIsLoading(false);
        return;
      }

      try {
        const avatarDataUrl = data.user.avatar ? 
          await fetchImageAsDataUrl(`http://localhost:5000${data.user.avatar}`) : "";
        const coverDataUrl = data.user.cover ? 
          await fetchImageAsDataUrl(`http://localhost:5000${data.user.cover}`) : "";

        const profileData = {
          name: data.user.name,
          bio: data.user.about || (userType === "user" ? "О себе" : "О компании"),
          avatar: avatarDataUrl,
          cover: coverDataUrl,
        };
        localStorage.setItem("social_profile_v1", JSON.stringify(profileData));
        localStorage.setItem("userName", data.user.name);
        localStorage.setItem("userType", data.user.type);
        localStorage.setItem("position", data.user.position || (data.user.type === "user" ? "Пользователь" : "Компания"));
        localStorage.setItem("connections", data.user.connections.toString());
        localStorage.setItem("about", data.user.about || (data.user.type === "user" ? "О себе" : "О компании"));

        router.push(returnUrl || "/platform");
      } catch (imageError) {
        console.warn('Image conversion error:', imageError);
        localStorage.setItem("userName", data.user.name);
        localStorage.setItem("userType", data.user.type);
        router.push(returnUrl || "/platform");
      }

    } catch (err) {
      console.error('Fetch error:', err);
      setError("Ошибка соединения с сервером. Проверьте, запущен ли сервер на порту 5000.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    setIsLoading(true);
    setError("");
    try {
      window.location.href = `http://localhost:5000/api/auth/google?returnUrl=${encodeURIComponent(returnUrl || "/platform")}`;
    } catch (err) {
      console.error('Google Sign-In error:', err);
      setError("Ошибка при попытке входа через Google.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Full-screen video background */}
      <motion.video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/img/Collwave.mp4"
        autoPlay
        loop
        muted
        playsInline
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />

      {/* Centered container for image and form */}
      <motion.div 
        className="relative z-20 w-full max-w-4xl flex flex-row bg-gray-900/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-orange-500/20 overflow-hidden"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ perspective: 1000 }}
      >
        {/* Left image section with blur and overlay */}
        <div className="hidden lg:block w-1/2 relative">
          <AnimatePresence>
            <motion.div 
              key={currentImageIndex}
              className="absolute inset-0 bg-cover bg-center backdrop-blur-md"
              style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-gray-900/50" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right form section with ultra-modern design */}
        <div className="w-full lg:w-1/2 p-8 bg-gray-900/10 backdrop-blur-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-purple-500/10 pointer-events-none" />
          <div className="relative text-center mb-6">
            <motion.h2 
              className="text-3xl font-bold text-white tracking-tight"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {isLogin ? "Добро пожаловать" : "Создайте аккаунт"}
            </motion.h2>
            <p className="text-orange-300 mt-1 text-sm tracking-wide">
              {isLogin ? "Войдите в свой аккаунт" : "Присоединяйтесь к нашему сообществу"}
            </p>
          </div>

          <div className="flex mb-6 gap-2 justify-center">
            <motion.button
              onClick={() => setUserType("user")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                userType === "user" 
                  ? "bg-gradient-to-r from-orange-500 to-purple-600 text-white shadow-lg shadow-orange-500/30" 
                  : "bg-gray-700/30 text-gray-300 hover:bg-gray-600/30 hover:shadow-orange-500/20"
              }`}
              whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(255, 167, 38, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              Физ. лицо
            </motion.button>
            <motion.button
              onClick={() => setUserType("legal")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                userType === "legal" 
                  ? "bg-gradient-to-r from-orange-500 to-purple-600 text-white shadow-lg shadow-orange-500/30" 
                  : "bg-gray-700/30 text-gray-300 hover:bg-gray-600/30 hover:shadow-orange-500/20"
              }`}
              whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(255, 167, 38, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              Юр. лицо
            </motion.button>
          </div>

          <div className="flex justify-center gap-4 mb-6 bg-gray-800/20 p-1 rounded-full border border-orange-500/20">
            <motion.button
              onClick={switchToLogin}
              className={`flex-1 py-2 px-4 rounded-full font-medium transition-all duration-300 ${
                isLogin
                  ? 'bg-gradient-to-r from-orange-500 to-purple-600 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-transparent text-gray-300 hover:text-orange-300 hover:shadow-orange-500/20'
              }`}
              whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(255, 167, 38, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              Вход
            </motion.button>
            <motion.button
              onClick={switchToRegister}
              className={`flex-1 py-2 px-4 rounded-full font-medium transition-all duration-300 ${
                !isLogin
                  ? 'bg-gradient-to-r from-orange-500 to-purple-600 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-transparent text-gray-300 hover:text-orange-300 hover:shadow-orange-500/20'
              }`}
              whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(255, 167, 38, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              Регистрация
            </motion.button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="max-h-[40vh] overflow-y-auto scrollbar-thin scrollbar-thumb-orange-500/50 scrollbar-track-gray-900/20">
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: isTransitioning ? 0 : 1, y: isTransitioning ? 20 : 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {!isLogin && userType === "user" && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <label className="block text-sm font-medium text-gray-200 mb-1">Имя</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 border border-orange-500/30 rounded-lg bg-gray-800/20 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,167,38,0.5)]"
                        placeholder="Ваше имя"
                      />
                    </motion.div>
                  )}

                  {!isLogin && userType === "legal" && (
                    <div className="space-y-4">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <label className="block text-sm font-medium text-gray-200 mb-1">Название организации *</label>
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="w-full p-3 border border-orange-500/30 rounded-lg bg-gray-800/20 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,167,38,0.5)]"
                          placeholder="ТОО Millen"
                          required
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        <label className="block text-sm font-medium text-gray-200 mb-1">Тип организации *</label>
                        <select
                          value={organizationType}
                          onChange={(e) => setOrganizationType(e.target.value)}
                          className="w-full p-3 border border-orange-500/30 rounded-lg bg-gray-800/20 text-white focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,167,38,0.5)]"
                          required
                        >
                          <option value="" className="text-gray-400">Выберите тип</option>
                          <option value="АО" className="text-white">АО</option>
                          <option value="ТОО" className="text-white">ТОО</option>
                          <option value="ИП" className="text-white">ИП</option>
                          <option value="НАО" className="text-white">НАО</option>
                        </select>
                      </motion.div>

                      <div className="flex gap-2">
                        <motion.div
                          className="w-1/2"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.2 }}
                        >
                          <label className="block text-sm font-medium text-gray-200 mb-1">Страна *</label>
                          <input
                            type="text"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className="w-full p-3 border border-orange-500/30 rounded-lg bg-gray-800/20 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,167,38,0.5)]"
                            placeholder="Казахстан"
                            required
                          />
                        </motion.div>
                        <motion.div
                          className="w-1/2"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.2 }}
                        >
                          <label className="block text-sm font-medium text-gray-200 mb-1">Город *</label>
                          <input
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full p-3 border border-orange-500/30 rounded-lg bg-gray-800/20 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,167,38,0.5)]"
                            placeholder="Алматы"
                            required
                          />
                        </motion.div>
                      </div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.3 }}
                      >
                        <label className="block text-sm font-medium text-gray-200 mb-1">ИНН / БИН *</label>
                        <input
                          type="text"
                          value={bin}
                          onChange={(e) => setBin(e.target.value)}
                          className="w-full p-3 border border-orange-500/30 rounded-lg bg-gray-800/20 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,167,38,0.5)]"
                          placeholder="123456789012"
                          required
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.4 }}
                      >
                        <label className="block text-sm font-medium text-gray-200 mb-1">Сфера деятельности *</label>
                        <input
                          type="text"
                          value={industry}
                          onChange={(e) => setIndustry(e.target.value)}
                          className="w-full p-3 border border-orange-500/30 rounded-lg bg-gray-800/20 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,167,38,0.5)]"
                          placeholder="образование, IT, консалтинг"
                          required
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.5 }}
                      >
                        <label className="block text-sm font-medium text-gray-200 mb-1">
                          Описание о компании <span className="text-gray-400 text-xs">(опционально)</span>
                        </label>
                        <textarea
                          value={about}
                          onChange={(e) => setAbout(e.target.value)}
                          className="w-full p-3 border border-orange-500/30 rounded-lg bg-gray-800/20 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,167,38,0.5)]"
                          placeholder="Расскажите о компании..."
                          rows={3}
                        />
                      </motion.div>
                    </div>
                  )}

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <label className="block text-sm font-medium text-gray-200 mb-1">Email *</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 border border-orange-500/30 rounded-lg bg-gray-800/20 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,167,38,0.5)]"
                      placeholder="example@mail.com"
                      required
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <label className="block text-sm font-medium text-gray-200 mb-1">Пароль *</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full p-3 border border-orange-500/30 rounded-lg bg-gray-800/20 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,167,38,0.5)]"
                      placeholder="••••••••"
                      required
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {error && (
              <motion.div 
                className="p-3 bg-red-500/20 text-red-200 rounded-lg text-sm border border-red-500/30"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                {error}
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-orange-500 to-purple-600 text-white py-3 px-4 rounded-lg transition-all duration-300 shadow-lg shadow-orange-500/30 hover:shadow-[0_0_20px_rgba(255,167,38,0.7)] transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 167, 38, 0.7)" }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  "0 0 10px rgba(255, 167, 38, 0.5)",
                  "0 0 20px rgba(255, 167, 38, 0.7)",
                  "0 0 10px rgba(255, 167, 38, 0.5)",
                ],
                transition: { repeat: Infinity, duration: 2 },
              }}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {isLogin ? "Вход..." : "Регистрация..."}
                </span>
              ) : (
                isLogin ? "Войти" : "Зарегистрироваться"
              )}
            </motion.button>

            {/* Google Sign-In Button */}
            <motion.button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full mt-3 bg-gray-800/20 text-white py-3 px-4 rounded-lg border border-orange-500/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,167,38,0.7)] transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 167, 38, 0.7)" }}
              whileTap={{ scale: 0.95 }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                width="24"
                height="24"
                className="inline-block"
              >
                <path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#34A853" d="M46.98 24.55c0-1.7-.15-3.33-.43-4.89H24v9.26h12.89c-.56 2.96-2.25 5.49-4.78 7.18l7.73 5.99c4.51-4.16 7.14-10.31 7.14-17.54z" />
                <path fill="#FBBC05" d="M10.54 28.28l-7.98-6.19C1.02 24.91 0 27.87 0 31.02c0 3.15 1.02 6.11 2.56 8.93l7.98-6.19c-.49-1.54-.76-3.18-.76-4.88 0-1.7.27-3.34.76-4.88z" />
                <path fill="#EA4335" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-5.99c-2.19 1.46-4.93 2.33-8.16 2.33-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              Войти через Google
            </motion.button>
          </form>

          <div className="mt-4 text-center">
            <motion.button
              onClick={isLogin ? switchToRegister : switchToLogin}
              className="text-orange-300 hover:text-orange-100 text-sm transition-colors duration-300 hover:shadow-[0_0_10px_rgba(255,167,38,0.5)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isLogin ? "Нет аккаунта? Создать" : "Уже есть аккаунт? Войти"}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}