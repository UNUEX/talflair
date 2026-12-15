// src/components/fea.tsx
import React from 'react';
import { Target, Shield, MessageSquare, Zap, Search, Globe, Rocket, Users } from 'lucide-react';

export const Feat: React.FC = () => {
  return (
    <div className="py-16 md:py-32 overflow-hidden">
      {/* Section 1: Для заказчиков */}
      <section className="max-w-7xl mx-auto px-8 mb-32 animate-on-scroll opacity-0">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Текстовая часть */}
          <div className="space-y-8">
            <div className="inline-block animate-on-scroll opacity-0" style={{ animationDelay: '0.1s' }}>
              <span className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-medium">
                Для тех, у кого есть идея
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Собери команду мечты<br />для своего проекта
              </span>
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed max-w-lg animate-on-scroll opacity-0" style={{ animationDelay: '0.3s' }}>
              Один пост — и сотни специалистов из разных областей готовы предложить свою экспертизу. От дизайнеров и разработчиков до маркетологов и инвесторов.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="flex items-start gap-5 animate-on-scroll opacity-0" style={{ animationDelay: '0.4s' }}>
                <div className="p-4 bg-yellow-500/20 rounded-2xl flex-shrink-0">
                  <Target size={32} className="text-yellow-400" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Чёткая структура задач</h4>
                  <p className="text-gray-400">Milestones, дедлайны и приоритеты</p>
                </div>
              </div>
              <div className="flex items-start gap-5 animate-on-scroll opacity-0" style={{ animationDelay: '0.5s' }}>
                <div className="p-4 bg-yellow-500/20 rounded-2xl flex-shrink-0">
                  <Shield size={32} className="text-yellow-400" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Escrow и защита</h4>
                  <p className="text-gray-400">Деньги замораживаются до выполнения</p>
                </div>
              </div>
              <div className="flex items-start gap-5 animate-on-scroll opacity-0" style={{ animationDelay: '0.6s' }}>
                <div className="p-4 bg-yellow-500/20 rounded-2xl flex-shrink-0">
                  <MessageSquare size={32} className="text-yellow-400" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Общение в одном месте</h4>
                  <p className="text-gray-400">Чат, видео, файлы и комментарии</p>
                </div>
              </div>
              <div className="flex items-start gap-5 animate-on-scroll opacity-0" style={{ animationDelay: '0.7s' }}>
                <div className="p-4 bg-yellow-500/20 rounded-2xl flex-shrink-0">
                  <Zap size={32} className="text-yellow-400" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Быстрый отклик</h4>
                  <p className="text-gray-400">Первые предложения уже через часы</p>
                </div>
              </div>
            </div>
          </div>

          {/* Изображение */}
          <div className="relative order-first lg:order-last animate-on-scroll opacity-0" style={{ animationDelay: '0.4s' }}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Создание проекта на платформе"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/60" />
            </div>
            <div className="absolute -bottom-12 -left-12 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl" />
          </div>
        </div>
      </section>

      {/* Section 2: Для экспертов */}
      <section className="max-w-7xl mx-auto px-8 mb-32 animate-on-scroll opacity-0">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Изображение */}
          <div className="relative animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80"
                alt="Поиск и отклик на проекты"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-black/20 to-black/60" />
            </div>
            <div className="absolute -top-12 -right-12 w-80 h-80 bg-yellow-600/10 rounded-full blur-3xl" />
          </div>

          {/* Текстовая часть */}
          <div className="space-y-8">
            <div className="inline-block animate-on-scroll opacity-0" style={{ animationDelay: '0.3s' }}>
              <span className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-medium">
                Для специалистов и фрилансеров
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight animate-on-scroll opacity-0" style={{ animationDelay: '0.4s' }}>
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Найди проекты,<br />которые вдохновляют
              </span>
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed max-w-lg animate-on-scroll opacity-0" style={{ animationDelay: '0.5s' }}>
              Работай над тем, что действительно интересно. Выбирай оплату деньгами или долей в проекте. Сотрудничай с амбициозными командами по всему миру.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="flex items-start gap-5 animate-on-scroll opacity-0" style={{ animationDelay: '0.6s' }}>
                <div className="p-4 bg-yellow-500/20 rounded-2xl flex-shrink-0">
                  <Search size={32} className="text-yellow-400" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Умный поиск</h4>
                  <p className="text-gray-400">По навыкам, бюджету и типу сотрудничества</p>
                </div>
              </div>
              <div className="flex items-start gap-5 animate-on-scroll opacity-0" style={{ animationDelay: '0.7s' }}>
                <div className="p-4 bg-yellow-500/20 rounded-2xl flex-shrink-0">
                  <Globe size={32} className="text-yellow-400" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Глобальный рынок</h4>
                  <p className="text-gray-400">Проекты из любой страны и индустрии</p>
                </div>
              </div>
              <div className="flex items-start gap-5 animate-on-scroll opacity-0" style={{ animationDelay: '0.8s' }}>
                <div className="p-4 bg-yellow-500/20 rounded-2xl flex-shrink-0">
                  <Rocket size={32} className="text-yellow-400" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Equity-возможности</h4>
                  <p className="text-gray-400">Стань сооснователем перспективного стартапа</p>
                </div>
              </div>
              <div className="flex items-start gap-5 animate-on-scroll opacity-0" style={{ animationDelay: '0.9s' }}>
                <div className="p-4 bg-yellow-500/20 rounded-2xl flex-shrink-0">
                  <Users size={32} className="text-yellow-400" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">Долгосрочные команды</h4>
                  <p className="text-gray-400">Не разовые задачи, а настоящие коллаборации</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Как всё работает */}
      <section className="py-32 relative animate-on-scroll opacity-0">
        <div className="max-w-5xl mx-auto px-8 text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-16 animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
            <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-600 bg-clip-text text-transparent">
              Простой путь от идеи до результата
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-6 animate-on-scroll opacity-0" style={{ animationDelay: '0.4s' }}>
              <div className="w-24 h-24 mx-auto bg-yellow-500/20 rounded-3xl flex items-center justify-center">
                <Target size={48} className="text-yellow-400" />
              </div>
              <h3 className="text-2xl font-bold">1. Опиши проект</h3>
              <p className="text-gray-400 text-lg">Задачи, бюджет, сроки и желаемые навыки</p>
            </div>

            <div className="space-y-6 animate-on-scroll opacity-0 md:translate-y-[-40px]" style={{ animationDelay: '0.6s' }}>
              <div className="w-24 h-24 mx-auto bg-yellow-500/20 rounded-3xl flex items-center justify-center">
                <Users size={48} className="text-yellow-400" />
              </div>
              <h3 className="text-2xl font-bold">2. Собери команду</h3>
              <p className="text-gray-400 text-lg">Получай отклики и выбирай лучших</p>
            </div>

            <div className="space-y-6 animate-on-scroll opacity-0" style={{ animationDelay: '0.8s' }}>
              <div className="w-24 h-24 mx-auto bg-yellow-500/20 rounded-3xl flex items-center justify-center">
                <Rocket size={48} className="text-yellow-400" />
              </div>
              <h3 className="text-2xl font-bold">3. Делай крутые вещи</h3>
              <p className="text-gray-400 text-lg">Работайте вместе и меняйте мир</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};