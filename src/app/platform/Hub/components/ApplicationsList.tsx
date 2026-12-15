// platform/Hub/components/ApplicationsList.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Application {
  projectId: string;
  projectTitle: string;
  projectDescription: string;
  projectStatus: string;
  application: {
    status: string;
    appliedAt: string;
    message?: string;
  };
  project: any;
}

const ApplicationsList: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/projects/user/applications', {
        credentials: 'include',
      });
      
      if (response.ok) {
        const data = await response.json();
        setApplications(data.applications || []);
      }
    } catch (error) {
      console.error('Ошибка загрузки заявок:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return { text: 'На рассмотрении', color: 'bg-yellow-600/20 text-yellow-400 border border-yellow-600/50' };
      case 'accepted':
        return { text: 'Принята', color: 'bg-green-600/20 text-green-400 border border-green-600/50' };
      case 'rejected':
        return { text: 'Отклонена', color: 'bg-red-600/20 text-red-400 border border-red-600/50' };
      default:
        return { text: status, color: 'bg-white/10 text-white/80 border border-white/20' };
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="bg-white/5 rounded-xl border border-white/10 p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">📝</span>
        </div>
        <h3 className="font-bold text-white text-lg mb-2">Нет отправленных заявок</h3>
        <p className="text-white/50 text-sm">Подайте заявку на интересующий проект</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-white mb-4">Мои заявки на проекты</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {applications.map((app) => {
          const statusBadge = getStatusBadge(app.application.status);
          
          return (
            <div
              key={app.projectId}
              onClick={() => router.push(`/store/services/${app.projectId}`)}
              className="group bg-white/5 rounded-xl border border-white/10 p-4 cursor-pointer hover:border-white/20 transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-bold text-white text-sm mb-1.5 truncate">
                    {app.projectTitle}
                  </h4>
                  <p className="text-white/50 text-xs line-clamp-2 mb-2">
                    {app.projectDescription}
                  </p>
                  
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${statusBadge.color}`}>
                      {statusBadge.text}
                    </span>
                    <span className="text-xs text-white/40">
                      {formatDate(app.application.appliedAt)}
                    </span>
                  </div>
                </div>
                
                <div className="text-white/30 group-hover:text-white/80 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              
            {app.application.message && (
              <div className="pt-3 border-t border-white/10">
                {/* Убедитесь, что message - это строка */}
                <p className="text-white/60 text-xs italic">"{String(app.application.message)}"</p>
              </div>
            )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ApplicationsList;