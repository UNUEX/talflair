// sections/Pricing.tsx
"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FaCheck } from "react-icons/fa";
import Glass from "./ui/Glass";

interface Feature {
  text: string;
  included: boolean;
}

interface Plan {
  name: string;
  price: string;
  features: Feature[];
  popular: boolean;
  description: string;
}

interface PricingProps {
  plans: Plan[];
}

const Pricing: React.FC<PricingProps> = ({ plans = [] }) => {
  const router = useRouter();
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Тарифы</h2>
        <p className="text-gray-400">Выберите подходящий план</p>
        
        <div className="inline-flex bg-white/5 rounded-lg p-1 mt-4">
          <button
            onClick={() => setBillingPeriod('monthly')}
            className={`px-4 py-2 rounded-md text-sm ${
              billingPeriod === 'monthly'
                ? 'bg-white text-gray-900'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Ежемесячно
          </button>
          <button
            onClick={() => setBillingPeriod('yearly')}
            className={`px-4 py-2 rounded-md text-sm ${
              billingPeriod === 'yearly'
                ? 'bg-white text-gray-900'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Ежегодно
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {plans.map((plan, idx) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <Glass className={`p-6 h-full relative ${plan.popular ? 'ring-1 ring-blue-500' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                  <span className="px-3 py-1 text-xs bg-blue-600 text-white rounded-full">
                    ПОПУЛЯРНЫЙ
                  </span>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                <p className="text-sm text-gray-400 mt-1">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-2xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 text-sm ml-2">/месяц</span>
                </div>
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.slice(0, 4).map((feature, i) => (
                  <li key={i} className="flex items-center text-sm">
                    <FaCheck className={`w-3 h-3 mr-2 ${feature.included ? 'text-green-400' : 'text-gray-600'}`} />
                    <span className={feature.included ? 'text-gray-200' : 'text-gray-500'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
              
              <button
                onClick={() => router.push("/course/subscription")}
                className={`w-full py-3 rounded-lg text-sm font-medium ${
                  plan.popular
                    ? 'bg-white text-gray-900 hover:bg-gray-100'
                    : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                {plan.name === "Free" ? "Начать бесплатно" : "Выбрать тариф"}
              </button>
            </Glass>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;