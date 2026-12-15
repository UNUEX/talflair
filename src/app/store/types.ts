// src/app/store/types.ts

export interface TeamMemberNeeds {
  role: string;
  skills: string[];
  commitment: string;
  compensation: string;
}

export interface ProjectOpportunity {
  id: number;
  title: string;
  description: string;
  type: 'project' | 'startup' | 'event' | 'research' | 'freelance';
  status: 'recruiting' | 'planning' | 'active' | 'completed';
  teamSize: { current: number; needed: number };
  timeline: string;
  compensation: string;
  skills: string[];
  location: 'remote' | 'hybrid' | 'onsite';
  createdAt: string;
  postedBy: {
    name: string;
    avatar: string;
    rating: number;
    completedProjects: number;
  };
  applications: number;
  urgency: 'low' | 'medium' | 'high';
}

export interface CollaborationHub {
  id: number;
  name: string;
  description: string;
  focus: string[];
  members: number;
  activeProjects: number;
  lookingFor: string[];
}

export interface Team {
  id: number;
  name: string;
  description: string;
  members: number;
  lookingFor: number;
  location: string;
  skills: string[];
  category: string;
  tags: string[];
}

export interface Event {
  id: number;
  title: string;
  description: string;
  category: string;
  startDate: string;
  format: 'online' | 'offline' | 'hybrid';
  location: string;
  currentParticipants: number;
  maxParticipants: number;
  isFree: boolean;
  price?: number;
  currency?: string;
}

export interface UserProfile {
  name: string;
  role: string;
  skills: string[];
  lookingFor: string[];
  availableFor: string[];
  rating: number;
  completedProjects: number;
}

export const projectOpportunities: ProjectOpportunity[] = [
  {
    id: 1,
    title: 'Разработка MVP для EdTech платформы',
    description: 'Ищем fullstack разработчика для создания MVP образовательной платформы с элементами геймификации.',
    type: 'startup',
    status: 'recruiting',
    teamSize: { current: 3, needed: 2 },
    timeline: '3-4 месяца',
    compensation: 'Оплата + equity 5-10%',
    skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    location: 'remote',
    createdAt: '2 дня назад',
    postedBy: {
      name: 'Алексей Петров',
      avatar: '',
      rating: 4.8,
      completedProjects: 12
    },
    applications: 8,
    urgency: 'high'
  },
  {
    id: 2,
    title: 'Исследование рынка для HealthTech',
    description: 'Требуется аналитик/маркетолог для исследования рынка медицинских технологий.',
    type: 'research',
    status: 'recruiting',
    teamSize: { current: 1, needed: 1 },
    timeline: '4-6 недель',
    compensation: 'Договорная',
    skills: ['Аналитика', 'Маркетинг', 'Медицина', 'Английский'],
    location: 'hybrid',
    createdAt: '1 день назад',
    postedBy: {
      name: 'MedTech Lab',
      avatar: '',
      rating: 4.9,
      completedProjects: 23
    },
    applications: 5,
    urgency: 'medium'
  },
  {
    id: 3,
    title: 'Организация хакатона по AI',
    description: 'Формируем команду для организации хакатона с фокусом на искусственный интеллект.',
    type: 'event',
    status: 'planning',
    teamSize: { current: 4, needed: 6 },
    timeline: '2 месяца',
    compensation: 'Опыт + рекомендации',
    skills: ['Организация', 'Event-менеджмент', 'AI/ML', 'Коммуникация'],
    location: 'onsite',
    createdAt: '3 дня назад',
    postedBy: {
      name: 'AI Community KZ',
      avatar: '',
      rating: 4.7,
      completedProjects: 15
    },
    applications: 12,
    urgency: 'medium'
  },
];

export const collaborationHubs: CollaborationHub[] = [
  {
    id: 1,
    name: 'AI & ML Research Group',
    description: 'Сообщество исследователей и разработчиков в области искусственного интеллекта.',
    focus: ['Машинное обучение', 'Нейросети', 'Data Science', 'Исследования'],
    members: 128,
    activeProjects: 15,
    lookingFor: ['Исследователей', 'Data Engineers', 'Академических партнёров']
  },
  {
    id: 2,
    name: 'GreenTech Initiative',
    description: 'Эко-технологии и устойчивое развитие. Разработка решений для экологических проблем.',
    focus: ['Эко-технологии', 'Устойчивое развитие', 'Возобновляемая энергия'],
    members: 89,
    activeProjects: 8,
    lookingFor: ['Инженеров', 'Экологов', 'Бизнес-аналитиков']
  },
];

export const teams: Team[] = [
  {
    id: 1,
    name: 'Quantum Builders',
    description: 'Команда fullstack разработчиков специализируется на создании высоконагруженных веб-приложений.',
    members: 5,
    lookingFor: 2,
    location: 'Удалённо',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB'],
    category: 'technical',
    tags: ['Квантовые вычисления', 'Финансы', 'AI']
  },
  {
    id: 2,
    name: 'AI Research Lab',
    description: 'Исследовательская группа в области машинного обучения и нейронных сетей.',
    members: 4,
    lookingFor: 1,
    location: 'Гибрид (Алматы)',
    skills: ['Python', 'PyTorch', 'TensorFlow', 'Research'],
    category: 'research',
    tags: ['Исследования', 'ИИ', 'Наука']
  },
  {
    id: 3,
    name: 'EcoTech Solutions',
    description: 'Стартап в области зелёных технологий. Разрабатываем IoT решения для мониторинга.',
    members: 3,
    lookingFor: 3,
    location: 'Нур-Султан',
    skills: ['IoT', 'Embedded', 'Python', 'Hardware'],
    category: 'technical',
    tags: ['IoT', 'Экология', 'Зелёные технологии']
  },
];

export const events: Event[] = [
  {
    id: 1,
    title: 'AI Hackathon 2024',
    description: '48-часовой хакатон по искусственному интеллекту и машинному обучению',
    category: 'hackathon',
    startDate: '2024-12-15',
    format: 'hybrid',
    location: 'Astana Hub, Нур-Султан',
    currentParticipants: 87,
    maxParticipants: 150,
    isFree: true
  },
  {
    id: 2,
    title: 'Blockchain Meetup',
    description: 'Ежемесячная встреча разработчиков блокчейн решений',
    category: 'meetup',
    startDate: '2024-12-05',
    format: 'offline',
    location: 'Almaty Tech Park',
    currentParticipants: 45,
    maxParticipants: 80,
    isFree: true
  },
  {
    id: 3,
    title: 'Frontend Conference 2024',
    description: 'Конференция по фронтенд разработке в Центральной Азии',
    category: 'conference',
    startDate: '2024-12-20',
    format: 'online',
    location: 'Online',
    currentParticipants: 234,
    maxParticipants: 500,
    isFree: false,
    price: 15000,
    currency: '₸'
  },
];