// components/map-screen.tsx - Updated
'use client';

import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import dynamic from 'next/dynamic';

// Dynamically import the map with loading fallback
const DynamicInteractiveMap = dynamic(
  () => import('@/components/interactive-map').then((mod) => mod.InteractiveMap),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[calc(100vh-128px)] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement de la carte...</p>
        </div>
      </div>
    ),
  }
);

export function MapScreen() {
  const { language } = useApp();

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="w-full min-h-screen bg-background"
    >
      <TopBar />
      <DynamicInteractiveMap />
      <BottomNav />
    </div>
  );
}