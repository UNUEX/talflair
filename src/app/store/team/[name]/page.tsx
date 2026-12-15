// src/app/store/team/[name]/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { 
  ArrowLeft, Users, Calendar, ExternalLink, 
  MessageSquare, Heart, Share2, CheckCircle,
  Mail, MessageCircle, Send, GitBranch, Trophy,
  Briefcase, Target, Zap, Star,
  Loader2,
  AlertCircle,
  MapPin,
  Clock,
  UserPlus
} from 'lucide-react';
import Sidebar from "@/components/sidebar";

// Тип для данных команды
interface TeamMember {
  id: string | number;  
  name: string;
  role: string;
  avatar: string;
  skills: string[];
  email?: string;
  joinedAt?: string;
  isCreator?: boolean;
  isDemo?: boolean;
}

interface TeamProject {
  id: number;
  title: string;
  description: string;
  status: 'active' | 'completed' | 'planning';
}

interface TeamDetail {
  _id?: string;
  id: number;
  name: string;
  description: string;
  fullDescription: string;
  tags: string[];
  membersCount: number;
  projectsCount: number;
  isRecruiting: boolean;
  isFormed: boolean;
  openToProjects: boolean;
  category: 'technical' | 'creative' | 'research';
  createdAt: string;
  contactEmail: string;
  discordLink?: string;
  telegramLink?: string;
  members: TeamMember[];
  projects: TeamProject[];
  location: string;
  founded: string;
  lookingForRoles: string[];
  skills: string[];
  creatorId?: string;
  creatorName?: string;
  status?: string;
  isFromApi?: boolean;
}

// Тип для заявки пользователя
interface UserApplication {
  id: string;
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn';
  message: string;
  appliedAt: string;
  reviewedAt?: string;
  reviewMessage?: string;
}

export default function TeamDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [team, setTeam] = useState<TeamDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userApplication, setUserApplication] = useState<UserApplication | null>(null);
  const [isApplying, setIsApplying] = useState(false);


  // Функция для нормализации имени команды (приводим к тому же виду, что и в списке)
  const normalizeTeamName = (name: string) => {
    return name.toLowerCase().replace(/-/g, ' ').trim();
  };

  // Проверка статуса заявки пользователя
  const checkUserApplication = async (teamId: string) => {
    try {
      const response = await fetch(`http://localhost:5000/api/teams/${teamId}/applications/check`, {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.data) {
          setUserApplication(data.data);
        } else {
          setUserApplication(null);
        }
      }
    } catch (error) {
      console.error('Ошибка проверки заявки:', error);
    }
  };

  // Подать заявку в команду
  const handleApplyToTeam = async () => {
    if (!team?._id) return;
    
    const message = prompt('Введите сообщение для создателя команды:', 
      `Хочу присоединиться к команде ${team.name}!`);
    
    if (message === null) return; // Пользователь отменил
    
    try {
      setIsApplying(true);
      
      const response = await fetch(`http://localhost:5000/api/teams/${team._id}/apply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ message })
      });
      
      if (response.ok) {
        const data = await response.json();
        alert(data.message);
        // Обновляем статус заявки
        checkUserApplication(team._id);
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Ошибка при отправке заявки');
      }
    } catch (error) {
      console.error('Ошибка подачи заявки:', error);
      alert('Произошла ошибка при отправке заявки');
    } finally {
      setIsApplying(false);
    }
  };

  // Функция для загрузки участников команды
const fetchTeamMembers = async (teamId: string) => {
  try {
    console.log('Загрузка участников для команды:', teamId);
    
    const response = await fetch(`http://localhost:5000/api/teams/${teamId}/members`, {
      credentials: 'include'
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('Данные участников с сервера:', data);
      
      if (data.success && data.data) {
        const serverMembers = data.data.members;
        
        // Форматируем участников из сервера
        const formattedMembers: TeamMember[] = serverMembers.map((member: any, index: number) => {
          const userName = member.name || `Участник ${index + 1}`;
          const initials = userName.split(' ').map((n: string) => n[0]).join('').toUpperCase();
          
          // Если у участника нет навыков, используем навыки команды или пустой массив
          const skills = member.skills && member.skills.length > 0 
            ? member.skills 
            : [];
          
          // Определяем роль
          let role = member.role;
          if (member.isCreator) {
            role = 'Основатель / Team Lead';
          } else if (!role || role === 'Участник') {
            role = getRandomRole();
          }
          
          return {
            id: member._id || member.userId || index + 1,
            name: userName,
            role: role,
            avatar: member.avatar || '',
            skills: skills,
            email: member.email,
            joinedAt: member.joinedAt,
            isCreator: member.isCreator || false,
            isDemo: false // Убираем демо-флаг
          };
        });
        
        console.log('Форматированные участники:', formattedMembers);
        
        setTeam(prev => prev ? { 
          ...prev, 
          members: formattedMembers,
          membersCount: formattedMembers.length
        } : null);
      } else {
        console.log('API вернул неуспешный статус');
        // Если нет участников из API, оставляем только создателя
        if (team) {
          setTeam(prev => prev ? { 
            ...prev, 
            members: [{
              id: prev.creatorId || 'creator',
              name: prev.creatorName || 'Создатель команды',
              role: 'Team Lead / Основатель',
              avatar: '',
              skills: prev.skills || ['Лидерство', 'Управление проектами'],
              isCreator: true
            }],
            membersCount: 1
          } : null);
        }
      }
    } else {
      console.log('API участников не доступен');
      // Если API не доступен, показываем только создателя
      if (team) {
        setTeam(prev => prev ? { 
          ...prev, 
          members: [{
            id: prev.creatorId || 'creator',
            name: prev.creatorName || 'Создатель команды',
            role: 'Team Lead / Основатель',
            avatar: '',
            skills: prev.skills || ['Лидерство', 'Управление проектами'],
            isCreator: true
          }],
          membersCount: 1
        } : null);
      }
    }
  } catch (error) {
    console.error('Ошибка загрузки участников:', error);
    // При ошибке показываем только создателя
    if (team) {
      setTeam(prev => prev ? { 
        ...prev, 
        members: [{
          id: prev.creatorId || 'creator',
          name: prev.creatorName || 'Создатель команды',
          role: 'Team Lead / Основатель',
          avatar: '',
          skills: prev.skills || ['Лидерство', 'Управление проектами'],
          isCreator: true
        }],
        membersCount: 1
      } : null);
    }
  }
};

  // Вспомогательные функции для генерации данных
  const getRandomRole = () => {
    const roles = ['Frontend Developer', 'Backend Developer', 'Fullstack Developer', 
                   'UI/UX Designer', 'Product Manager', 'QA Engineer', 'DevOps'];
    return roles[Math.floor(Math.random() * roles.length)];
  };

  const getRandomSkills = () => {
    const allSkills = ['JavaScript', 'React', 'Node.js', 'TypeScript', 'Python', 'UI/UX',
                      'Figma', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'Git'];
    const numSkills = Math.floor(Math.random() * 4) + 2; // 2-5 навыков
    const shuffled = [...allSkills].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, numSkills);
  };

  // Вызовите в useEffect после загрузки команды
  useEffect(() => {
    if (team?._id) {
      fetchTeamMembers(team._id);
      checkUserApplication(team._id);
    }
  }, [team?._id]);


  // После успешной загрузки команды
  useEffect(() => {
    if (team?._id) {
      fetchTeamMembers(team._id);
      checkUserApplication(team._id);
    }
  }, [team?._id]);

  // Функция для получения данных команды из API
  const fetchTeamData = async (teamNameParam: string) => {
    try {
      setLoading(true);
      setError('');
      
      // Декодируем и нормализуем имя команды из URL
      const decodedName = decodeURIComponent(teamNameParam);
      const normalizedSearchName = normalizeTeamName(decodedName);
      
      console.log('Searching for team:', normalizedSearchName);
      
      // Пытаемся найти команду по названию в API
      const response = await fetch(`http://localhost:5000/api/teams`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include'
      });

      if (response.ok) {
        const data = await response.json();
        
        if (data.success && data.data.length > 0) {
          // Ищем команду по имени (нечеткое совпадение)
          const foundTeam = data.data.find((teamData: any) => {
            const teamName = teamData.name?.toLowerCase().trim() || '';
            const searchName = normalizedSearchName;
            
            // Проверяем точное совпадение или частичное совпадение
            return teamName === searchName || 
                   teamName.includes(searchName) || 
                   searchName.includes(teamName);
          });
          
          if (foundTeam) {
            // Нашли команду в БД
            const formattedTeam: TeamDetail = {
              ...foundTeam,
              id: foundTeam._id ? parseInt(foundTeam._id.slice(-4), 16) || 1 : 1,
              membersCount: foundTeam.membersCount || 1,
              projectsCount: foundTeam.projectsCount || 0,
              tags: foundTeam.tags || [],
              skills: foundTeam.skills || [],
              lookingForRoles: foundTeam.lookingForRoles || [],
              isRecruiting: foundTeam.isRecruiting !== undefined ? foundTeam.isRecruiting : true,
              openToProjects: foundTeam.openToProjects !== undefined ? foundTeam.openToProjects : true,
              category: foundTeam.category || 'technical',
              status: foundTeam.isRecruiting ? 'recruiting' : 'active',
              location: foundTeam.location || 'Удалённо',
              founded: foundTeam.founded || new Date().getFullYear().toString(),
              fullDescription: foundTeam.fullDescription || foundTeam.description || '',
              contactEmail: foundTeam.contactEmail || '',
              discordLink: foundTeam.discordLink || '',
              telegramLink: foundTeam.telegramLink || '',
              members: foundTeam.members || [],
              projects: foundTeam.projects || [],
              createdAt: foundTeam.createdAt || new Date().toISOString(),
              creatorId: foundTeam.creatorId,
              creatorName: foundTeam.creatorName,
              isFromApi: true
            };
            setTeam(formattedTeam);
            return;
          }
        }
        
        // Если команда не найдена в БД, пробуем найти в mock данных
        const mockTeams = getMockTeams();
        const foundMockTeam = mockTeams.find(mockTeam => {
          const mockTeamName = normalizeTeamName(mockTeam.name);
          const searchName = normalizedSearchName;
          return mockTeamName === searchName || 
                 mockTeamName.includes(searchName) || 
                 searchName.includes(mockTeamName);
        });
        
        if (foundMockTeam) {
          setTeam(getMockTeamData(foundMockTeam.name));
        } else {
          // Если команда не найдена нигде, показываем error
          setError('Команда не найдена в базе данных и mock данных.');
          setTeam(null);
        }
      } else {
        // Ошибка API, пробуем найти в mock данных
        const mockTeams = getMockTeams();
        const normalizedSearchName = normalizeTeamName(teamNameParam);
        const foundMockTeam = mockTeams.find(mockTeam => {
          const mockTeamName = normalizeTeamName(mockTeam.name);
          return mockTeamName === normalizedSearchName;
        });
        
        if (foundMockTeam) {
          console.error('Ошибка загрузки команды из API, используем mock данные');
          setError('Ошибка загрузки данных. Показываем демо-информацию.');
          setTeam(getMockTeamData(foundMockTeam.name));
        } else {
          setError('Команда не найдена.');
          setTeam(null);
        }
      }
    } catch (err: any) {
      console.error('Ошибка при загрузке команды:', err);
      
      // Пробуем найти в mock данных при ошибке
      const mockTeams = getMockTeams();
      const normalizedSearchName = normalizeTeamName(teamNameParam);
      const foundMockTeam = mockTeams.find(mockTeam => {
        const mockTeamName = normalizeTeamName(mockTeam.name);
        return mockTeamName === normalizedSearchName;
      });
      
      if (foundMockTeam) {
        setError('Не удалось загрузить данные команды. Показываем демо-информацию.');
        setTeam(getMockTeamData(foundMockTeam.name));
      } else {
        setError('Команда не найдена.');
        setTeam(null);
      }
    } finally {
      setLoading(false);
    }
  };

  // Функция для получения списка mock команд (аналогично списку)
  const getMockTeams = () => {
    return [
      {
        id: 1,
        name: 'Quantum Builders',
        description: 'Команда fullstack разработчиков специализируется на создании высоконагруженных веб-приложений и SaaS платформ.',
        status: 'recruiting',
        members: 5,
        lookingFor: 2,
        location: 'Удалённо',
        founded: '2023',
        projects: 8,
        skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB'],
        lookingForRoles: ['Frontend Developer', 'DevOps Engineer'],
        category: 'technical' as 'technical' | 'creative' | 'research',
        tags: ['Квантовые вычисления', 'Финансы', 'AI'],
        isRecruiting: true,
        isFormed: false,
        openToProjects: true,
        membersCount: 5,
        projectsCount: 8
      },
      {
        id: 2,
        name: 'AI Research Lab',
        description: 'Исследовательская группа в области машинного обучения и нейронных сетей. Работаем над научными публикациями.',
        status: 'recruiting',
        members: 4,
        lookingFor: 1,
        location: 'Гибрид (Алматы)',
        founded: '2022',
        projects: 6,
        skills: ['Python', 'PyTorch', 'TensorFlow', 'Research'],
        lookingForRoles: ['ML Researcher'],
        category: 'research' as 'technical' | 'creative' | 'research',
        tags: ['Исследования', 'ИИ', 'Наука'],
        isRecruiting: true,
        isFormed: false,
        openToProjects: true,
        membersCount: 4,
        projectsCount: 6
      },
      {
        id: 3,
        name: 'EcoTech Solutions',
        description: 'Стартап в области зелёных технологий. Разрабатываем IoT решения для мониторинга экологических показателей.',
        status: 'active',
        members: 3,
        lookingFor: 3,
        location: 'Нур-Султан',
        founded: '2024',
        projects: 2,
        skills: ['IoT', 'Embedded', 'Python', 'Hardware'],
        lookingForRoles: ['Hardware Engineer', 'Product Manager', 'UI/UX Designer'],
        category: 'technical' as 'technical' | 'creative' | 'research',
        tags: ['IoT', 'Экология', 'Зелёные технологии'],
        isRecruiting: true,
        isFormed: false,
        openToProjects: true,
        membersCount: 3,
        projectsCount: 2
      },
      {
        id: 4,
        name: 'Creative Digital Agency',
        description: 'Агентство полного цикла: дизайн, разработка, маркетинг. Работаем с международными клиентами.',
        status: 'recruiting',
        members: 7,
        lookingFor: 2,
        location: 'Удалённо',
        founded: '2021',
        projects: 45,
        skills: ['UI/UX', 'Web Development', 'Marketing', 'Branding'],
        lookingForRoles: ['Graphic Designer', 'Content Writer'],
        category: 'creative' as 'technical' | 'creative' | 'research',
        tags: ['Дизайн', 'Маркетинг', 'Креатив'],
        isRecruiting: true,
        isFormed: true,
        openToProjects: true,
        membersCount: 7,
        projectsCount: 45
      },
      {
        id: 5,
        name: 'HealthTech Pioneers',
        description: 'Разработка медицинских приложений и телемедицинских решений для Казахстана и Центральной Азии.',
        status: 'planning',
        members: 2,
        lookingFor: 4,
        location: 'Гибрид',
        founded: '2024',
        projects: 1,
        skills: ['Flutter', 'Healthcare', 'Compliance', 'Security'],
        lookingForRoles: ['Mobile Developer', 'Doctor', 'QA Engineer', 'Business Analyst'],
        category: 'technical' as 'technical' | 'creative' | 'research',
        tags: ['Медицина', 'Здоровье', 'Технологии'],
        isRecruiting: true,
        isFormed: false,
        openToProjects: true,
        membersCount: 2,
        projectsCount: 1
      },
      {
        id: 6,
        name: 'Blockchain Devs',
        description: 'Эксперты в области блокчейн технологий. Разработка смарт-контрактов, DeFi и NFT проектов.',
        status: 'recruiting',
        members: 4,
        lookingFor: 1,
        location: 'Удалённо',
        founded: '2023',
        projects: 5,
        skills: ['Solidity', 'Web3.js', 'Ethereum', 'Smart Contracts'],
        lookingForRoles: ['Blockchain Developer'],
        category: 'technical' as 'technical' | 'creative' | 'research',
        tags: ['Блокчейн', 'Web3', 'Криптовалюты'],
        isRecruiting: true,
        isFormed: true,
        openToProjects: true,
        membersCount: 4,
        projectsCount: 5
      }
    ];
  };

  // Функция для получения mock данных для конкретной команды
  const getMockTeamData = (teamName: string): TeamDetail => {
    const mockTeams = getMockTeams();
    const mockTeam = mockTeams.find(t => 
      normalizeTeamName(t.name) === normalizeTeamName(teamName)
    );
    
    if (mockTeam) {
      // Приводим категорию к правильному типу
      const category: 'technical' | 'creative' | 'research' = 
        mockTeam.category === 'creative' ? 'creative' : 
        mockTeam.category === 'research' ? 'research' : 
        'technical';
      
      return {
        id: mockTeam.id,
        name: mockTeam.name,
        description: mockTeam.description,
        fullDescription: `${mockTeam.description}\n\n${mockTeam.name} специализируется на разработке и внедрении передовых технологий. Наша миссия - создавать продукты, которые меняют мир к лучшему.\n\nМы работаем над:\n• Инновационными проектами\n• Исследовательскими задачами\n• Технологическими решениями\n\nНаша команда состоит из экспертов в различных областях, объединенных общей целью - создавать качественные продукты.`,
        tags: mockTeam.tags,
        membersCount: mockTeam.membersCount,
        projectsCount: mockTeam.projectsCount,
        isRecruiting: mockTeam.isRecruiting,
        isFormed: mockTeam.isFormed,
        openToProjects: mockTeam.openToProjects,
        category: category,
        createdAt: '2024-01-01',
        contactEmail: `contact@${teamName.toLowerCase().replace(/\s+/g, '')}.com`,
        discordLink: '',
        telegramLink: '',
        members: [].slice(0, mockTeam.members),
        projects: [
          {
            id: 1,
            title: 'Главный проект',
            description: 'Разработка основной платформы',
            status: 'active' as const
          },
          {
            id: 2,
            title: 'Исследовательский проект',
            description: 'Изучение новых технологий',
            status: 'completed' as const
          }
        ].slice(0, Math.min(2, mockTeam.projectsCount)),
        location: mockTeam.location,
        founded: mockTeam.founded,
        lookingForRoles: mockTeam.lookingForRoles,
        skills: mockTeam.skills,
        creatorName: 'Создатель команды',
        isFromApi: false
      };
    }
    
    // Fallback если команда не найдена в mock данных
    return {
      id: 1,
      name: teamName,
      description: 'Команда специализируется на разработке и внедрении инновационных решений',
      fullDescription: `Команда ${teamName} специализируется на разработке и внедрении передовых технологий. Наша миссия - создавать продукты, которые меняют мир к лучшему.\n\nМы работаем над:\n• Инновационными проектами\n• Исследовательскими задачами\n• Технологическими решениями\n\nНаша команда состоит из экспертов в различных областях, объединенных общей целью - создавать качественные продукты.`,
      tags: ['Инновации', 'Технологии', 'Разработка', 'Исследования'],
      membersCount: 5,
      projectsCount: 3,
      isRecruiting: true,
      isFormed: false,
      openToProjects: true,
      category: 'technical',
      createdAt: '2024-01-01',
      contactEmail: 'contact@team.com',
      discordLink: '',
      telegramLink: '',
      members: [],
      projects: [
        {
          id: 1,
          title: 'Главный проект',
          description: 'Разработка основной платформы',
          status: 'active'
        },
        {
          id: 2,
          title: 'Исследовательский проект',
          description: 'Изучение новых технологий',
          status: 'completed'
        }
      ],
      location: 'Удалённо',
      founded: '2024',
      lookingForRoles: ['Frontend Developer', 'Backend Developer'],
      skills: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
      creatorName: 'Создатель команды',
      isFromApi: false
    };
  };

  useEffect(() => {
    const teamName = Array.isArray(params.name) ? params.name[0] : params.name;
    console.log('URL param name:', teamName);
    if (teamName) {
      fetchTeamData(teamName);
    }
  }, [params.name]);

  // Скролл к началу страницы при загрузке
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Sidebar />
        <div className="ml-64 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Loader2 className="animate-spin h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <p className="text-gray-400">Загрузка данных команды...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Sidebar />
        <div className="ml-64 container mx-auto px-6 py-16 text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-4">Команда не найдена</h1>
          <p className="text-gray-400 mb-6">Команда "{decodeURIComponent(Array.isArray(params.name) ? params.name[0] : params.name || '')}" не существует или была удалена.</p>
          <button
            onClick={() => router.push('/store/team')}
            className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold rounded-lg 
                     hover:from-yellow-500 hover:to-yellow-400 transition-all duration-200"
          >
            Вернуться к списку команд
          </button>
        </div>
      </div>
    );
  }

  // Функция для получения цвета категории
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'technical':
        return 'bg-blue-900/30 text-blue-400 border border-blue-800/50';
      case 'creative':
        return 'bg-purple-900/30 text-purple-400 border border-purple-800/50';
      case 'research':
        return 'bg-emerald-900/30 text-emerald-400 border border-emerald-800/50';
      default:
        return 'bg-gray-800 text-gray-400';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'technical':
        return 'Техническая';
      case 'creative':
        return 'Креативная';
      case 'research':
        return 'Исследовательская';
      default:
        return category;
    }
  };

  // Функция для получения статуса заявки
  const getApplicationStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Заявка на рассмотрении';
      case 'accepted':
        return 'Заявка принята';
      case 'rejected':
        return 'Заявка отклонена';
      case 'withdrawn':
        return 'Заявка отозвана';
      default:
        return 'Неизвестный статус';
    }
  };

  // Функция для получения цвета статуса заявки
  const getApplicationStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'accepted':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'rejected':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'withdrawn':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar />
      
      <header className="bg-zinc-950 border-b border-yellow-600/20 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => router.push('/store/team')}
                className="p-2 hover:bg-zinc-900 rounded-lg transition group"
              >
                <ArrowLeft size={20} className="text-yellow-500 group-hover:text-yellow-400" />
              </button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  Детали команды
                </h1>
                <p className="text-sm text-gray-400">Вся информация о команде и её участниках</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {team.isFromApi && (
                <span className="px-3 py-1 bg-green-900/30 text-green-400 text-sm font-medium rounded-lg border border-green-800/50">
                  Из базы данных
                </span>
              )}
              {!team.isFromApi && error && (
                <span className="px-3 py-1 bg-yellow-900/30 text-yellow-400 text-sm font-medium rounded-lg border border-yellow-800/50">
                  Демо-режим
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {error && (
        <div className="container mx-auto px-6 py-4">
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-4">
            <div className="flex items-center">
              <AlertCircle className="text-yellow-400 mr-2" size={20} />
              <span className="text-yellow-400">{error}</span>
            </div>
          </div>
        </div>
      )}

      <main id="team-detail-content">
        <div className="container mx-auto px-6 py-8">
          {/* Заголовок и основные сведения */}
          <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-yellow-600/20 rounded-2xl p-8 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                    {team.name}
                  </h1>
                  <span className={`px-3 py-1.5 rounded-lg text-sm font-medium ${getCategoryColor(team.category)}`}>
                    {getCategoryLabel(team.category)}
                  </span>
                  <div className="flex gap-2">
                    {team.isRecruiting && (
                      <span className="px-3 py-1.5 bg-gradient-to-r from-green-900/50 to-emerald-900/30 
                                     text-green-400 text-sm font-medium rounded-lg border border-green-800/50">
                        Идёт набор
                      </span>
                    )}
                    {team.openToProjects && (
                      <span className="px-3 py-1.5 bg-gradient-to-r from-yellow-900/50 to-amber-900/30 
                                     text-yellow-400 text-sm font-medium rounded-lg border border-yellow-800/50">
                        Открыта к проектам
                      </span>
                    )}
                  </div>
                </div>
                
                <p className="text-gray-300 text-lg mb-6">{team.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {team.tags && team.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-zinc-900 text-gray-300 text-sm font-medium rounded-lg border border-yellow-600/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Быстрая статистика */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-4">
                    <div className="text-sm text-gray-400">Участники</div>
                    <div className="text-2xl font-bold text-yellow-400 flex items-center">
                      <Users className="mr-2" size={20} />
                      {team.membersCount}
                    </div>
                  </div>
                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-4">
                    <div className="text-sm text-gray-400">Проекты</div>
                    <div className="text-2xl font-bold text-yellow-400">{team.projectsCount}</div>
                  </div>
                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-4">
                    <div className="text-sm text-gray-400">Основана</div>
                    <div className="text-2xl font-bold text-yellow-400">{team.founded}</div>
                  </div>
                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-4">
                    <div className="text-sm text-gray-400 flex items-center">
                      <MapPin className="mr-1" size={14} />
                      Локация
                    </div>
                    <div className="text-2xl font-bold text-yellow-400">{team.location}</div>
                  </div>
                </div>

                {team.creatorName && (
                  <div className="mt-4 text-sm text-gray-400">
                    Создатель команды: <span className="text-yellow-400">{team.creatorName}</span>
                  </div>
                )}
              </div>
              
              <div className="lg:w-80 space-y-4">
                {team.lookingForRoles && team.lookingForRoles.length > 0 && (
                  <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-4">
                    <h3 className="font-semibold text-white mb-3 flex items-center">
                      <Target className="mr-2" size={18} />
                      Ищут участников
                    </h3>
                    <div className="space-y-2">
                      {team.lookingForRoles.map((role, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="text-green-400" size={16} />
                          <span className="text-gray-300">{role}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-4">
                  <h3 className="font-semibold text-white mb-3 flex items-center">
                    <MessageCircle className="mr-2" size={18} />
                    Контакты
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-yellow-600/20 flex items-center justify-center">
                        <Mail className="w-5 h-5 text-yellow-500" />
                      </div>
                      <span className="text-gray-300">{team.contactEmail || 'Не указан'}</span>
                    </div>
                    {team.discordLink && (
                      <a href={team.discordLink} target="_blank" rel="noopener noreferrer" 
                         className="flex items-center gap-3 text-gray-300 hover:text-yellow-400 transition-colors group">
                        <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-yellow-600/20 flex items-center justify-center">
                          <MessageCircle className="w-5 h-5" />
                        </div>
                        <span>Discord канал</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                    {team.telegramLink && (
                      <a href={team.telegramLink} target="_blank" rel="noopener noreferrer" 
                         className="flex items-center gap-3 text-gray-300 hover:text-yellow-400 transition-colors group">
                        <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-yellow-600/20 flex items-center justify-center">
                          <Send className="w-5 h-5" />
                        </div>
                        <span>Telegram чат</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Кнопка подачи заявки */}
                <div className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-4">
                  <h3 className="font-semibold text-white mb-3 flex items-center">
                    <UserPlus className="mr-2" size={18} />
                    Присоединиться к команде
                  </h3>
                  
                  {team.isRecruiting ? (
                    <>
                      {userApplication ? (
                        <div className="space-y-3">
                          <div className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center justify-center ${getApplicationStatusColor(userApplication.status)}`}>
                            <span>{getApplicationStatusText(userApplication.status)}</span>
                          </div>
                          
                          {userApplication.message && (
                            <div className="text-sm text-gray-300">
                              <p className="font-medium mb-1">Ваше сообщение:</p>
                              <p className="italic">"{userApplication.message}"</p>
                            </div>
                          )}
                          
                          {userApplication.reviewMessage && (
                            <div className="text-sm text-gray-300">
                              <p className="font-medium mb-1">Ответ от команды:</p>
                              <p className="italic">"{userApplication.reviewMessage}"</p>
                            </div>
                          )}
                          
                          <div className="text-xs text-gray-400 text-center">
                            Подана: {new Date(userApplication.appliedAt).toLocaleDateString('ru-RU')}
                            {userApplication.reviewedAt && ` • Рассмотрена: ${new Date(userApplication.reviewedAt).toLocaleDateString('ru-RU')}`}
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={handleApplyToTeam}
                          disabled={isApplying || !team.isRecruiting}
                          className={`w-full py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                            isApplying
                              ? 'bg-yellow-600/50 text-yellow-300 cursor-not-allowed'
                              : 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black hover:from-yellow-500 hover:to-yellow-400'
                          }`}
                        >
                          {isApplying ? (
                            <>
                              <Loader2 className="animate-spin h-4 w-4" />
                              Отправка...
                            </>
                          ) : (
                            <>
                              <UserPlus className="h-4 w-4" />
                              Подать заявку
                            </>
                          )}
                        </button>
                      )}
                      
                      <p className="text-xs text-gray-400 mt-2 text-center">
                        {team.isRecruiting 
                          ? 'Команда открыта для новых участников' 
                          : 'Набор в команду временно приостановлен'}
                      </p>
                    </>
                  ) : (
                    <div className="text-center py-2">
                      <p className="text-gray-400 text-sm">Набор в команду временно приостановлен</p>
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-3">
                  <button className="p-3 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition">
                    <Heart size={18} />
                  </button>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Ссылка скопирована в буфер обмена');
                    }}
                    className="p-3 bg-zinc-900 hover:bg-zinc-800 border border-yellow-600/20 rounded-lg transition"
                  >
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Детальная информация */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Основной контент */}
            <div className="lg:col-span-2 space-y-8">
              {/* Полное описание */}
              {team.fullDescription && (
                <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6">
                  <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center">
                    <Briefcase className="mr-2" size={24} />
                    О команде
                  </h2>
                  <div className="prose prose-invert max-w-none">
                    {team.fullDescription.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="text-gray-300 mb-4 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Проекты */}
              <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-yellow-400 flex items-center">
                    <GitBranch className="mr-2" size={24} />
                    Проекты ({team.projects?.length || 0})
                  </h2>
                  <span className="text-sm text-gray-400">Всего выполнено: {team.projectsCount}</span>
                </div>
                {team.projects && team.projects.length > 0 ? (
                  <div className="space-y-4">
                    {team.projects.map((project) => (
                      <div key={project.id} 
                           className="bg-zinc-900/50 border border-yellow-600/20 rounded-xl p-4 hover:border-yellow-500/50 
                                    transition-all duration-200 group">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-white group-hover:text-yellow-400 transition-colors">
                            {project.title}
                          </h3>
                          <span className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                            project.status === 'active' 
                              ? 'bg-gradient-to-r from-green-900/50 to-emerald-900/30 text-green-400 border border-green-800/50' 
                              : project.status === 'completed' 
                                ? 'bg-zinc-900 text-gray-400 border border-yellow-600/20' 
                                : 'bg-gradient-to-r from-yellow-900/50 to-amber-900/30 text-yellow-400 border border-yellow-800/50'
                          }`}>
                            {project.status === 'active' ? 'Активный' : 
                             project.status === 'completed' ? 'Завершён' : 'Планирование'}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm">{project.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">Пока нет проектов</p>
                )}
              </div>
            </div>

            {/* Боковая панель */}
            <div className="space-y-8">
{/* Участники */}
<div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6">
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-2xl font-bold text-yellow-400 flex items-center">
      <Users className="mr-2" size={24} />
      Участники команды
    </h2>
    <div className="flex items-center gap-2 text-yellow-500">
      <Users size={20} />
      <span className="font-bold">{team.membersCount}</span>
    </div>
  </div>
  
  {team.members && team.members.length > 0 ? (
    <div className="space-y-4">
      {team.members.map((member) => (
        <div key={member.id} 
             className={`flex items-center gap-4 p-3 rounded-lg border transition-all duration-200 group ${
               member.isCreator 
                 ? 'bg-gradient-to-r from-yellow-900/20 to-amber-900/10 border-yellow-600/30' 
                 : member.isDemo
                 ? 'bg-zinc-900/30 border-zinc-700/30'
                 : 'bg-zinc-900/50 border-yellow-600/20 hover:border-yellow-500/50'
             }`}>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
            member.isCreator
              ? 'bg-gradient-to-r from-yellow-600 to-amber-600 text-black'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
          }`}>
            {member.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-medium text-white group-hover:text-yellow-400 transition-colors">
                {member.name}
              </h4>
              {member.isCreator && (
                <span className="px-2 py-0.5 bg-yellow-600/30 text-yellow-400 text-xs rounded-lg border border-yellow-600/50">
                  Создатель
                </span>
              )}
            </div>
            <p className="text-sm text-gray-400">{member.role}</p>
            
            {member.email && (
              <p className="text-xs text-gray-500 mt-1">{member.email}</p>
            )}
            
            {member.skills && member.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {member.skills.slice(0, 3).map((skill, index) => (
                  <span key={index} 
                        className="px-2.5 py-1 bg-zinc-900 text-gray-300 text-xs rounded-lg border border-yellow-600/20">
                    {skill}
                  </span>
                ))}
                {member.skills.length > 3 && (
                  <span className="px-2.5 py-1 bg-zinc-900/50 text-gray-500 text-xs rounded-lg">
                    +{member.skills.length - 3} ещё
                  </span>
                )}
              </div>
            )}
            
            {member.joinedAt && (
              <div className="text-xs text-gray-500 mt-2">
                В команде с: {new Date(member.joinedAt).toLocaleDateString('ru-RU')}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  ) : (
    <p className="text-gray-500 text-center py-4">Пока нет участников в команде</p>
  )}
</div>

              {/* Статистика */}
              <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center">
                  <Trophy className="mr-2" size={24} />
                  Статистика
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/50 border border-yellow-600/20">
                    <span className="text-gray-400 flex items-center">
                      <Calendar className="mr-2" size={16} />
                      Дата создания
                    </span>
                    <span className="font-bold text-yellow-400">
                      {new Date(team.createdAt).toLocaleDateString('ru-RU')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/50 border border-yellow-600/20">
                    <span className="text-gray-400">Завершено проектов</span>
                    <span className="font-bold text-yellow-400">
                      {team.projects?.filter(p => p.status === 'completed').length || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/50 border border-yellow-600/20">
                    <span className="text-gray-400">Активные проекты</span>
                    <span className="font-bold text-yellow-400">
                      {team.projects?.filter(p => p.status === 'active').length || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/50 border border-yellow-600/20">
                    <span className="text-gray-400">Набор открыт</span>
                    <span className={`font-bold ${team.isRecruiting ? 'text-green-400' : 'text-red-400'}`}>
                      {team.isRecruiting ? 'Да' : 'Нет'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Технологии и навыки */}
              {team.skills && team.skills.length > 0 && (
                <div className="bg-zinc-950 border border-yellow-600/20 rounded-xl p-6">
                  <h2 className="text-2xl font-bold text-yellow-400 mb-4 flex items-center">
                    <Zap className="mr-2" size={24} />
                    Технологии и навыки
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {team.skills.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-zinc-900 text-gray-300 text-sm rounded-lg border border-yellow-600/20">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}