// src/app/university/[id]/page.tsx
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { universitiesByCountry, University } from '../data/index';
import UniversityClient from './UniversityClient';

// Объединяем все университеты из всех стран
const allUniversities: University[] = Object.values(universitiesByCountry).flat() as University[];

// Server-side metadata generation
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const university = allUniversities.find(u => u.id === Number(id));
  return {
    title: university ? university.name : 'University',
    description: university ? university.description : 'University profile'
  };
}

export default async function UniversityPage({ params }: { params: Promise<{ id: string }> }) {
  // Распаковываем Promise
  const { id } = await params;
  const university = allUniversities.find(u => u.id === Number(id));

  if (!university) return notFound();

  // Pass the university data to the client component
  return <UniversityClient university={university} />;
}