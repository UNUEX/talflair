"use client";
import { useState } from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { HiArrowRight } from "react-icons/hi";
import { IoSend } from "react-icons/io5";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import Link from "next/link";

export default function FooterEnhanced({
  textColor = "text-gray-600",
  bgColor = "bg-white"
}) {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setEmail("");
  };

  const navigationSections = [
    {
      title: "Платформа",
      links: [
        { name: "Возможности", path: "/features" },
        { name: "Enterprise", path: "/enterprise" },
        { name: "ИИ Ассистент", path: "/ai" },
        { name: "Безопасность", path: "/security" },
        { name: "Цены", path: "/pricing" },
        { name: "Команда", path: "/team" },
        { name: "Ресурсы", path: "/resources" },
        { name: "Дорожная карта", path: "/roadmap" },
        { name: "Сравнить", path: "/compare" },
      ]
    },
    {
      title: "Экосистема",
      links: [
        { name: "API для разработчиков", path: "/api" },
        { name: "Партнеры", path: "/partners" },
        { name: "GitHub CLI", path: "/cli" },
        { name: "GitHub Desktop", path: "/desktop" },
        { name: "GitHub Mobile", path: "/mobile" },
        { name: "Маркетплейс", path: "/marketplace" },
        { name: "MCP Registry", path: "/mcp" },
        { name: "Образование", path: "/education" },
        { name: "Навыки", path: "/skills" },
      ]
    },
    {
      title: "Поддержка",
      links: [
        { name: "Документация", path: "/docs" },
        { name: "Форум сообщества", path: "/community" },
        { name: "Премиум поддержка", path: "/support" },
        { name: "Связаться", path: "/contact" },
        { name: "FAQ", path: "/faq" },
      ]
    },
    {
      title: "Компания",
      links: [
        { name: "О нас", path: "/about" },
        { name: "Карьера", path: "/careers" },
        { name: "Блог", path: "/blog" },
        { name: "Новости", path: "/news" },
        { name: "Социальное влияние", path: "/impact" },
      ]
    }
  ];

  const contacts = [
    { icon: <MdEmail className="text-gray-400" />, text: "support@eduhub.com", href: "mailto:support@eduhub.com" },
    { icon: <MdPhone className="text-gray-400" />, text: "+7 (123) 456-78-90", href: "tel:+71234567890" },
    { icon: <MdLocationOn className="text-gray-400" />, text: "Астана, ул. Есил, 25", href: "https://maps.google.com" }
  ];

  const socials = [
    { icon: <FaFacebook />, name: "Facebook", url: "https://www.facebook.com/" },
    { icon: <FaTwitter />, name: "Twitter", url: "https://www.twitter.com/" },
    { icon: <FaInstagram />, name: "Instagram", url: "https://www.instagram.com/" },
    { icon: <FaLinkedin />, name: "LinkedIn", url: "https://www.linkedin.com/" },
    { icon: <FaYoutube />, name: "YouTube", url: "https://www.youtube.com/" }
  ];

  const chunkLinks = (links: any[], size: number) => {
    const chunks = [];
    for (let i = 0; i < links.length; i += size) chunks.push(links.slice(i, i + size));
    return chunks;
  };

  // Улучшенная логика определения тёмного режима
  const isDark = 
    bgColor === 'bg-gray-900' || 
    bgColor === 'bg-dark-footer' ||
    bgColor.includes('rgba(12, 14, 21') || // Для кастомных RGBA цветов
    bgColor.includes('rgb(12, 14, 21)');

  const borderColor = isDark ? 'border-gray-700' : 'border-gray-200';
  const titleColor = isDark ? 'text-white' : 'text-gray-900';
  const linkColor = isDark ? 'text-gray-300 hover:text-white' : 'text-gray-500 hover:text-gray-900';
  const inputBg = isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300';
  const buttonBg = isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-900 hover:bg-gray-800';

  // Фон для футера
  const footerBackground = isDark 
    ? "rgba(12, 14, 21, 1)" 
    : bgColor === 'bg-white' 
      ? '#ffffff' 
      : bgColor;

  return (
    <footer
      className={`${textColor} border-t ${borderColor} transition-colors duration-700`}
      style={{
        background: footerBackground,
      }}
    >
      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-10 mb-10">
          {/* Левая часть */}
          <div className="lg:w-1/3 space-y-5">
            <div className="flex items-center">
              <div className={`w-10 h-10 ${isDark ? 'bg-gradient-to-br from-gray-700 to-gray-800' : 'bg-gradient-to-br from-gray-800 to-gray-900'} rounded-lg flex items-center justify-center text-white font-bold text-lg mr-3 shadow`}>
                EH
              </div>
              <div>
                <span className={`text-xl font-bold ${titleColor} block`}>Talflair</span>
                <span className={`${isDark ? 'text-gray-400' : 'text-gray-500'} text-sm`}>Образование будущего</span>
              </div>
            </div>

            <div className="space-y-3">
              {contacts.map((contact, i) => (
                <div key={i} className="flex items-center group">
                  <span className={`mr-2.5 ${isDark ? 'text-gray-500 group-hover:text-gray-300' : 'text-gray-400 group-hover:text-gray-600'} transition-colors`}>
                    {contact.icon}
                  </span>
                  <a href={contact.href} className={`${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} text-base font-medium`}>
                    {contact.text}
                  </a>
                </div>
              ))}
            </div>

            <div className="flex space-x-2.5">
              {socials.map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  className={`w-9 h-9 rounded-md flex items-center justify-center ${isDark ? 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 border-gray-700' : 'bg-gray-50 text-gray-500 hover:text-gray-700 hover:bg-gray-100 border-gray-200'} transition-all border`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Форма подписки */}
            <div className={`pt-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
              <h3 className={`text-base font-semibold ${titleColor} mb-2`}>Подписка</h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'} mb-3 text-sm leading-relaxed`}>
                Советы и новости — дважды в месяц.
              </p>
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ваш email"
                  className={`flex-1 px-3.5 py-2.5 text-sm border rounded-l-md focus:ring-2 focus:ring-gray-400 focus:border-transparent ${inputBg}`}
                  required
                />
                <button
                  type="submit"
                  className={`${buttonBg} text-white px-4 py-2.5 rounded-r-md flex items-center justify-center transition`}
                >
                  <IoSend size={15} />
                </button>
              </form>
            </div>
          </div>

          {/* Правая часть */}
          <div className="lg:w-2/3 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {navigationSections.map((section, sIndex) => (
              <div key={sIndex}>
                <h3 className={`text-lg font-semibold ${titleColor} mb-3 uppercase tracking-wide border-b ${borderColor} pb-1.5`}>
                  {section.title}
                </h3>
                <ul className="grid grid-cols-2 gap-2.5">
                  {chunkLinks(section.links, 5).map((chunk, cIndex) =>
                    chunk.map((link, i) => (
                      <li key={i}>
                        <Link
                          href={link.path}
                          className={`flex items-center ${linkColor} text-[15px] group py-0.5`}
                        >
                          <HiArrowRight className={`mr-2 ${isDark ? 'text-gray-600 group-hover:text-gray-400' : 'text-gray-300 group-hover:text-gray-600'}`} size={12} />
                          {link.name}
                        </Link>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Нижняя линия */}
        <div className={`border-t ${borderColor} pt-5 flex flex-col md:flex-row justify-between items-center`}>
          <p className={`${isDark ? 'text-gray-500' : 'text-gray-400'} text-sm font-medium mb-2 md:mb-0`}>
            © 2025 EduHub. Все права защищены.
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            {["Условия", "Конфиденциальность", "Карта сайта", "Git", "Cookies"].map((item, i) => (
              <Link
                key={i}
                href={`/${item.toLowerCase().replace(" ", "-")}`}
                className={`${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'} text-sm font-medium transition`}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}