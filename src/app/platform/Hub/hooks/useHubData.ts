// platform/Hub/hooks/useHubData.ts
"use client";
import { useState, useEffect } from 'react';

interface Team {
  _id: string;
  name: string;
  description: string;
  category: string;
  membersCount: number;
  projectsCount: number;
  createdAt: string;
  createdBy?: string;
}

interface Event {
  _id: string;
  title: string;
  startDate: string;
  location: string;
  format: string;
  category: string;
  description: string;
  createdBy?: string;
}

interface Community {
  _id: string;
  name: string;
  description: string;
  membersCount: number;
  tags: string[];
  createdAt: string;
  createdBy?: string;
}

interface Project {
  _id: string;
  title: string;
  description: string;
  type: string;
  status: string;
  skills: string[];
  createdAt: string;
  createdBy?: string;
  // ДОБАВЬТЕ ЭТИ ПОЛЯ:
  applications: any[];
  applicationsCount: number;
  pendingApplicationsCount: number;
  teamSize: {
    current: number;
    needed: number;
  };
}

export function useHubData() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  // ТЕПЕРЬ: createdX = ВСЕ данные, не только созданные пользователем
  const createdTeams = teams; // ВСЕ команды пользователя
  const createdEvents = events; // ВСЕ мероприятия пользователя
  const createdCommunities = communities; // ВСЕ сообщества пользователя
  const createdProjects = projects; // ВСЕ проекты пользователя

  const loadAllData = async () => {
    setLoading(true);
    
    try {
      // Получаем ID пользователя
      const userResponse = await fetch("http://localhost:5000/api/auth/me", {
        credentials: "include",
      });
      
      if (userResponse.ok) {
        const userData = await userResponse.json();
        setUserId(userData.user?._id || null);
      }

      // Загрузка ВСЕХ команд пользователя
      const teamsResponse = await fetch("http://localhost:5000/api/teams/user/teams", {
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      
      if (teamsResponse.ok) {
        const teamsData = await teamsResponse.json();
        if (teamsData.success && teamsData.data) {
          setTeams(teamsData.data.map((team: any) => ({
            _id: team._id,
            name: team.name,
            description: team.description || '',
            category: team.category || 'general',
            membersCount: team.membersCount || 1,
            projectsCount: team.projectsCount || 0,
            createdAt: team.createdAt,
            createdBy: team.createdBy
          })));
        }
      }

      // Загрузка ВСЕХ мероприятий пользователя
      const eventsResponse = await fetch("http://localhost:5000/api/events/user/my-events", {
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      
      if (eventsResponse.ok) {
        const eventsData = await eventsResponse.json();
        setEvents(eventsData.events?.map((event: any) => ({
          _id: event._id,
          title: event.title,
          startDate: event.startDate,
          location: event.location || 'Онлайн',
          format: event.format || 'online',
          category: event.category || 'general',
          description: event.description || '',
          createdBy: event.createdBy
        })) || []);
      }

      // Загрузка ВСЕХ сообществ пользователя
      const communitiesResponse = await fetch("http://localhost:5000/api/communities/user/my", {
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      
      if (communitiesResponse.ok) {
        const communitiesData = await communitiesResponse.json();
        setCommunities((communitiesData.communities || []).map((community: any) => ({
          _id: community._id,
          name: community.name,
          description: community.description || '',
          membersCount: community.membersCount || 0,
          tags: community.tags || [],
          createdAt: community.createdAt,
          createdBy: community.createdBy
        })));
      }

      // Загрузка ВСЕХ проектов пользователя
      const projectsResponse = await fetch("http://localhost:5000/api/projects/user/my-projects", {
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      
      if (projectsResponse.ok) {
        const projectsData = await projectsResponse.json();
        setProjects(projectsData.map((project: any) => ({
          _id: project._id,
          title: project.title,
          description: project.description || '',
          type: project.type || 'project',
          status: project.status || 'active',
          skills: project.skills || [],
          createdAt: project.createdAt,
          createdBy: project.createdBy,
          // ДОБАВЬТЕ ЭТИ ПОЛЯ:
          applicationsCount: project.applicationsCount || 0,
          applications: project.applications || [],
          pendingApplicationsCount: project.pendingApplicationsCount || 0,
          teamSize: project.teamSize || { current: 1, needed: 1 }
        })));
      }

    } catch (error) {
      console.error("Ошибка загрузки данных:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  return {
    teams,
    events,
    communities,
    projects,
    createdTeams, // Теперь это ВСЕ команды
    createdEvents, // Теперь это ВСЕ мероприятия
    createdCommunities, // Теперь это ВСЕ сообщества
    createdProjects, // Теперь это ВСЕ проекты
    loading,
    loadAllData,
    userId
  };
}