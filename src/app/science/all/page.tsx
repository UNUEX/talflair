// src/app/science/all/page.tsx
import { Suspense } from 'react';
import ScienceHubPage from './ClientPage'; // это твой старый page.tsx

export default function Page() {
  return (
    <Suspense fallback={<div>Загрузка...</div>}>
      <ScienceHubPage />
    </Suspense>
  );
}
