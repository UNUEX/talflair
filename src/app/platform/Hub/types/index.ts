//platform/Hub/types/index.ts
export interface Team {
  _id: string;
  name: string;
  description: string;
  category: string;
  membersCount: number;
  projectsCount: number;
  createdAt: string;
}

export interface Event {
  _id: string;
  title: string;
  startDate: string;
  location: string;
  format: string;
  category: string;
  description: string;
}

export interface Community {
  _id: string;
  name: string;
  description: string;
  membersCount: number;
  tags: string[];
  createdAt: string;
}

export interface Project {
  _id: string;
  title: string;
  description: string;
  type: string;
  status: string;
  skills: string[];
  createdAt: string;
}

export type HubTab = 'teams' | 'events' | 'communities' | 'projects';