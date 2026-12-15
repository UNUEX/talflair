// platform/Hub/components/ProjectApplications.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  User, 
  Calendar, 
  MessageSquare, 
  Users,
  Mail,
  Briefcase,
  ExternalLink,
  RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';

interface Application {
  _id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userType: string;
  message?: string;
  status: 'pending' | 'accepted' | 'rejected';
  appliedAt: string;
  reviewedAt?: string;
  reviewMessage?: string;
}

interface ProjectApplicationsProps {
  projectId: string;
  projectTitle: string;
  onClose: () => void;
}

const ProjectApplications: React.FC<ProjectApplicationsProps> = ({
  projectId,
  projectTitle,
  onClose
}) => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState<string>('pending');
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    accepted: 0,
    rejected: 0
  });

  const loadApplications = async (status = 'pending') => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}/applications?status=${status}`,
        {
          credentials: 'include',
        }
      );
      
      if (response.ok) {
        const data = await response.json();
        setApplications(data.applications || []);
        setStats({
          total: data.total || 0,
          pending: data.pending || 0,
          accepted: data.accepted || 0,
          rejected: data.rejected || 0
        });
      } else {
        const error = await response.json();
        toast.error(error.message || 'Ошибка загрузки заявок');
      }
    } catch (error) {
      console.error('Ошибка загрузки заявок:', error);
      toast.error('Ошибка загрузки заявок');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications(selectedStatus);
  }, [projectId, selectedStatus]);

  const handleReviewApplication = async (applicationId: string, status: 'accepted' | 'rejected') => {
    try {
      const reviewMessage = window.prompt(
        status === 'accepted' 
          ? 'Добавьте сообщение для принятой заявки (необязательно):'
          : 'Укажите причину отклонения заявки:'
      );

      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}/applications/${applicationId}/review`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            status,
            reviewMessage: reviewMessage || ''
          })
        }
      );

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message);
        loadApplications(selectedStatus); // Перезагружаем заявки
      } else {
        const error = await response.json();
        toast.error(error.message || 'Ошибка при обработке заявки');
      }
    } catch (error) {
      console.error('Ошибка обработки заявки:', error);
      toast.error('Ошибка при обработке заявки');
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return { 
          text: 'На рассмотрении', 
          color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
          icon: <Calendar size={12} />
        };
      case 'accepted':
        return { 
          text: 'Принята', 
          color: 'bg-green-500/20 text-green-400 border-green-500/30',
          icon: <CheckCircle size={12} />
        };
      case 'rejected':
        return { 
          text: 'Отклонена', 
          color: 'bg-red-500/20 text-red-400 border-red-500/30',
          icon: <XCircle size={12} />
        };
      default:
        return { 
          text: status, 
          color: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
          icon: null 
        };
    }
  };

  const statusTabs = [
    { id: 'pending', label: 'На рассмотрении', count: stats.pending, color: 'bg-yellow-500' },
    { id: 'accepted', label: 'Принятые', count: stats.accepted, color: 'bg-green-500' },
    { id: 'rejected', label: 'Отклоненные', count: stats.rejected, color: 'bg-red-500' },
    { id: 'all', label: 'Все заявки', count: stats.total, color: 'bg-blue-500' }
  ];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/5 border border-white/10 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-white text-xl">Заявки на проект</h3>
              <p className="text-white/50 text-sm mt-1">{projectTitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => loadApplications(selectedStatus)}
                className="p-2 hover:bg-white/10 rounded-lg transition"
                title="Обновить"
              >
                <RefreshCw size={16} className="text-white/60" />
              </button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition"
              >
                <XCircle size={20} className="text-white/60" />
              </button>
            </div>
          </div>

          {/* Статистика */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {statusTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedStatus(tab.id)}
                className={`p-3 rounded-lg text-center transition ${
                  selectedStatus === tab.id
                    ? 'bg-white/10 border border-white/20'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="text-2xl font-bold text-white">{tab.count}</div>
                <div className="text-xs text-white/50">{tab.label}</div>
              </button>
            ))}
          </div>

          {/* Фильтры */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {statusTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedStatus(tab.id)}
                className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition ${
                  selectedStatus === tab.id
                    ? `text-white border ${tab.color}/30 bg-${tab.color}/10`
                    : 'text-white/60 border-white/10 hover:border-white/20'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
            </div>
          ) : applications.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                <MessageSquare size={24} className="text-white/30" />
              </div>
              <h4 className="font-bold text-white text-lg mb-2">Нет заявок</h4>
              <p className="text-white/50 text-sm">
                {selectedStatus === 'pending' 
                  ? 'На этот проект пока нет новых заявок'
                  : `Нет заявок со статусом "${statusTabs.find(t => t.id === selectedStatus)?.label}"`}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((application) => {
                const statusBadge = getStatusBadge(application.status);
                
                return (
                  <div
                    key={application._id}
                    className="bg-white/5 rounded-lg border border-white/10 p-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                          <User size={18} className="text-white/60" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-white">{application.userName}</h4>
                            <span className={`px-2 py-0.5 rounded-full text-xs flex items-center gap-1 ${statusBadge.color}`}>
                              {statusBadge.icon}
                              {statusBadge.text}
                            </span>
                          </div>
                          <p className="text-white/50 text-sm">
                            Подана: {formatDate(application.appliedAt)}
                          </p>
                          {application.reviewedAt && (
                            <p className="text-white/50 text-sm">
                              Рассмотрена: {formatDate(application.reviewedAt)}
                            </p>
                          )}
                        </div>
                      </div>

                      {application.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleReviewApplication(application._id, 'accepted')}
                            className="px-3 py-1.5 bg-green-500/20 text-green-400 rounded-lg text-sm hover:bg-green-500/30 transition flex items-center gap-1 border border-green-500/30"
                          >
                            <CheckCircle size={14} />
                            Принять
                          </button>
                          <button
                            onClick={() => handleReviewApplication(application._id, 'rejected')}
                            className="px-3 py-1.5 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition flex items-center gap-1 border border-red-500/30"
                          >
                            <XCircle size={14} />
                            Отклонить
                          </button>
                        </div>
                      )}
                    </div>

                    {application.message && (
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                          <MessageSquare size={14} />
                          Сообщение от кандидата:
                        </div>
                        <p className="text-white text-sm italic pl-6">"{application.message}"</p>
                      </div>
                    )}

                    {application.reviewMessage && (
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                          <Briefcase size={14} />
                          {application.status === 'accepted' ? 'Принято с комментарием:' : 'Отклонено по причине:'}
                        </div>
                        <p className="text-white text-sm italic pl-6">"{application.reviewMessage}"</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                      <div className="text-xs text-white/40">
                        ID: {application.userId.slice(-8)}
                      </div>
                      <div className="flex gap-2">
                        <button className="text-xs text-white/60 hover:text-white transition flex items-center gap-1">
                          <Mail size={12} />
                          Написать
                        </button>
                        <button className="text-xs text-white/60 hover:text-white transition flex items-center gap-1">
                          <ExternalLink size={12} />
                          Профиль
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectApplications;