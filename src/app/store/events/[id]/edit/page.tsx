// src/app/store/events/[id]/edit/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft, Calendar, MapPin, Users, Tag, DollarSign,
  Trophy, Globe, Lock, Upload, CheckCircle, AlertCircle,
  Save, Eye, FileText, BarChart, Settings, BookOpen,
  Plus, Trash2, X, Clock, Loader2
} from 'lucide-react';
import Sidebar from "@/components/sidebar";

const EditEventPage = () => {
  const router = useRouter();
  const params = useParams();
  const eventId = params.id as string;
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    fullDescription: '',
    category: 'hackathon',
    startDate: '',
    endDate: '',
    format: 'offline',
    location: '',
    maxParticipants: '',
    requirements: '',
    isFree: 'true',
    price: '0',
    currency: '₸',
    status: 'draft',
    visibility: 'public',
    registrationStatus: 'open'
  });

  // Загрузка данных мероприятия
  useEffect(() => {
    const loadEvent = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`http://localhost:5000/api/events/${eventId}`, {
          credentials: 'include'
        });

        if (!response.ok) {
          throw new Error('Мероприятие не найдено');
        }

        const data = await response.json();
        const event = data.event;

        setFormData({
          title: event.title || '',
          description: event.description || '',
          fullDescription: event.fullDescription || '',
          category: event.category || 'hackathon',
          startDate: event.startDate ? new Date(event.startDate).toISOString().slice(0, 16) : '',
          endDate: event.endDate ? new Date(event.endDate).toISOString().slice(0, 16) : '',
          format: event.format || 'offline',
          location: event.location || '',
          maxParticipants: event.maxParticipants?.toString() || '',
          requirements: event.requirements?.join('\n') || '',
          isFree: event.isFree ? 'true' : 'false',
          price: event.price?.toString() || '0',
          currency: event.currency || '₸',
          status: event.status || 'draft',
          visibility: event.visibility || 'public',
          registrationStatus: event.registrationStatus || 'open'
        });
      } catch (err: any) {
        setError(err.message || 'Ошибка загрузки');
        router.push('/store/events');
      } finally {
        setIsLoading(false);
      }
    };

    if (eventId) {
      loadEvent();
    }
  }, [eventId, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`http://localhost:5000/api/events/${eventId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Ошибка обновления');
      }

      setSuccess('Мероприятие обновлено!');
      setTimeout(() => {
        router.push(`/store/events/${eventId}`);
      }, 1500);

    } catch (err: any) {
      setError(err.message || 'Ошибка при сохранении');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <Loader2 className="animate-spin text-yellow-500" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar />
      
      <header className="bg-zinc-950 border-b border-yellow-600/20 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => router.push(`/store/events/${eventId}`)}
                className="p-2 hover:bg-zinc-900 rounded-lg transition"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  Редактирование мероприятия
                </h1>
                <p className="text-sm text-gray-400">{formData.title}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          {error && (
            <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 mb-6">
              <AlertCircle className="inline mr-2" size={20} />
              {error}
            </div>
          )}

          {success && (
            <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg text-green-300 mb-6">
              <CheckCircle className="inline mr-2" size={20} />
              {success}
            </div>
          )}

          <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6 mb-6">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">
              Основная информация
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Название мероприятия *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Краткое описание *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white h-32"
                  required
                  maxLength={200}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Полное описание
                </label>
                <textarea
                  name="fullDescription"
                  value={formData.fullDescription}
                  onChange={handleChange}
                  className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white h-64"
                />
              </div>
            </div>
          </div>

          <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-6 mb-6">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">
              Дата и место
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Дата начала *
                </label>
                <input
                  type="datetime-local"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Дата окончания *
                </label>
                <input
                  type="datetime-local"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Формат проведения
                </label>
                <select
                  name="format"
                  value={formData.format}
                  onChange={handleChange}
                  className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white"
                >
                  <option value="offline">Офлайн</option>
                  <option value="online">Онлайн</option>
                  <option value="hybrid">Гибрид</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Место проведения
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full p-3 bg-zinc-800 border border-yellow-600/30 rounded-lg text-white"
                  placeholder="Введите место проведения"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-6 border-t border-yellow-600/20">
            <button
              type="button"
              onClick={() => router.push(`/store/events/${eventId}`)}
              className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition"
            >
              Отмена
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="px-8 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black rounded-lg font-bold transition disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <Loader2 className="inline mr-2 animate-spin" size={20} />
                  Сохранение...
                </>
              ) : (
                <>
                  <Save className="inline mr-2" size={20} />
                  Сохранить изменения
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEventPage;