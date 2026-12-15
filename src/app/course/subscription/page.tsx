// src/app/course/subscription.tsx
"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaCheck, FaLock, FaArrowLeft } from "react-icons/fa";
import { useRouter } from "next/navigation";

const plans = [
  { 
    name: "Free", 
    price: "0₸/мес", 
    features: ["Доступ к 5 курсам", "Базовая поддержка", "Ограниченные материалы"],
    popular: false
  },
  { 
    name: "Pro", 
    price: "3000₸/мес", 
    features: ["Доступ ко всем курсам", "Сертификаты", "Приоритетная поддержка", "Практические задания"],
    popular: true
  },
  { 
    name: "Enterprise", 
    price: "По запросу", 
    features: ["Корпоративный доступ", "Персональный менеджер", "Кастомные программы", "Аналитика прогресса"],
    popular: false
  }
];

export default function SubscriptionPage() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState(1); // По умолчанию выбран Pro план
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    agreeTerms: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Здесь будет логика обработки платежа
    router.push("/course/platform/payment-success");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={() => router.back()}
          className="flex items-center text-blue-600 text-blue-800 mb-6 transition-colors"
        >
          <FaArrowLeft className="mr-2" />
          Назад к тарифам
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Левая часть - изображение и информация */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 md:p-12 text-white">
              <div className="max-w-md mx-auto h-full flex flex-col justify-center">
                <motion.h2 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl md:text-4xl font-bold mb-6"
                >
                  {plans[selectedPlan].name} подписка
                </motion.h2>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mb-8"
                >
                  <span className="text-5xl font-bold">{plans[selectedPlan].price}</span>
                  {selectedPlan === 1 && <span className="text-xl opacity-80 ml-2">/месяц</span>}
                </motion.div>
                
                <motion.ul 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="space-y-4 mb-8"
                >
                  {plans[selectedPlan].features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <FaCheck className="mt-1 mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </motion.ul>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-auto"
                >
                  <div className="flex items-center gap-3 bg-white/20 p-4 rounded-lg">
                    <FaLock className="text-xl" />
                    <div>
                      <p className="font-medium">Безопасные платежи</p>
                      <p className="text-sm opacity-80">Ваши данные защищены</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Правая часть - форма оформления */}
            <div className="p-8 md:p-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Оформление подписки</h3>
              
              {/* Выбор тарифа */}
              <div className="mb-8">
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Выберите тариф</h4>
                <div className="grid grid-cols-3 gap-3">
                  {plans.map((plan, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedPlan(i)}
                     className={`p-3 rounded-lg border-2 transition-all ${selectedPlan === i ? 'border-blue-500 bg-blue-50 text-blue-700 font-semibold' : 'border-gray-200 text-gray-800'}`}



                    >
                      <div className="text-left">
                        <p className="font-medium">{plan.name}</p>
                        <p className="text-sm text-gray-600">{plan.price}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Форма оплаты */}
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Имя и фамилия
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                      Номер карты
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        required
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all pl-12"
                      />
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center">
                        <div className="flex space-x-1">
                          {['Visa', 'Mastercard', 'Mir'].map((type, i) => (
                            <div key={i} className="w-6 h-4 bg-gray-200 rounded-sm"></div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                        Срок действия
                      </label>
                      <input
                        type="text"
                        id="expiryDate"
                        name="expiryDate"
                        required
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">
                        CVV
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="cvv"
                          name="cvv"
                          required
                          value={formData.cvv}
                          onChange={handleInputChange}
                          placeholder="•••"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="agreeTerms"
                        name="agreeTerms"
                        type="checkbox"
                        required
                        checked={formData.agreeTerms}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="agreeTerms" className="font-medium text-gray-700">
                        Я соглашаюсь с <a href="#" className="text-blue-600 text-blue-500">условиями подписки</a> и <a href="#" className="text-blue-600 text-blue-500">политикой конфиденциальности</a>
                      </label>
                    </div>
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold rounded-lg shadow-lg shadow-xl transition-all from-blue-700 to-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      Оплатить {plans[selectedPlan].price}
                    </button>
                  </div>

                  <div className="text-center text-sm text-gray-500">
                    <p>Подписка автоматически продлевается. Вы можете отменить в любой момент.</p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}