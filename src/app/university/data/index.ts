// /app/university/data/index.ts
import { kazakhstanUniversities } from './kz';
import { ukUniversities } from './uk';
import { usaUniversities } from './us';
import { deUniversities } from './de';
import { caUniversities } from './ca';
import { krUniversities } from './kr';
import { jpUniversities } from './jp';
import { cnUniversities } from './cn';
import { idUniversities } from './id';
import { sgUniversities } from './sg';
import { frUniversities } from './fr';  // Новый импорт Франции
import { itUniversities } from './it';  // Новый импорт Италии
import { beUniversities } from './be';  // Новый импорт Бельгии

// Объект со всеми университетами по странам
export const universitiesByCountry = {
  kz: kazakhstanUniversities,
  uk: ukUniversities,
  usa: usaUniversities,
  ca: caUniversities,
  de: deUniversities,
  kr: krUniversities,
  jp: jpUniversities,
  cn: cnUniversities,
  id: idUniversities,
  sg: sgUniversities,
  fr: frUniversities,  // Франция
  it: itUniversities,  // Италия
  be: beUniversities   // Бельгия
};

// Тип для университета
export interface University {
  id: number;
  name: string;
  city: string;
  established: string;
  img: string;
  description: string;
  stats: {
    ranking: string;
    students: string;
    international: string;
    programs: string;
  };
  programs: {
    undergraduate: string[];
    graduate: string[];
  };
  languages: string[];
  tuition?: string;
  deadline?: string;
  requirements?: string[];
}

// Экспорт для обратной совместимости
export const universities = [...kazakhstanUniversities];