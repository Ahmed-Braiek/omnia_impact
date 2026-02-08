'use client';

import React, { useEffect, useState } from "react"

import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { PriorityBadge } from '@/components/priority-badge';
import {
  Users,
  Heart,
  AlertCircle,
  Calendar,
  Map,
  Plus,
  TrendingUp,
} from 'lucide-react';

const MOCK_CRITICAL_FAMILIES = [
  {
    id: '1',
    name: 'Family A',
    location: 'Location A',
    priority: 'critical',
    lastVisit: '2023-10-01',
    recommendedAction: 'Immediate action required',
  },
  {
    id: '2',
    name: 'Family B',
    location: 'Location B',
    priority: 'high',
    lastVisit: '2023-09-25',
    recommendedAction: 'Follow up soon',
  },
  {
    id: '3',
    name: 'Family C',
    location: 'Location C',
    priority: 'normal',
    lastVisit: '2023-09-10',
    recommendedAction: 'Regular checkup',
  },
];

interface KPICard {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: 'primary' | 'critical' | 'high' | 'normal';
  description: string;
}

interface CriticalFamily {
  id: string;
  name: string;
  location: string;
  priority: 'critical' | 'high' | 'normal';
  lastVisit: string;
  recommendedAction: string;
}

export function HeroDashboardScreen() {
  const { language, setCurrentPage, user, setFocusedFamilyId, familiesRefreshKey } = useApp();
  const t = useTranslation();
  const [criticalFamilies, setCriticalFamilies] = useState<CriticalFamily[]>([]);
  const [kpiData, setKpiData] = useState({
    totalFamilies: 0,
    aidedThisMonth: 0,
    criticalCases: 0,
    visitsToday: 0,
  });
  const [loading, setLoading] = useState(true);

  // Fetch real data from API
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [familiesRes, visitsRes] = await Promise.all([
          fetch('/api/families'),
          fetch('/api/visits'),
        ]);

        const families = await familiesRes.json();
        const visits = await visitsRes.json();

        // Calculate real KPIs
        const criticalCount = families.filter(
          (f: any) => f.aiPriority?.score >= 85
        ).length;
        const highCount = families.filter(
          (f: any) => f.aiPriority?.score >= 70 && f.aiPriority?.score < 85
        ).length;
        const today = new Date().toISOString().split('T')[0];
        const visitsToday = visits.filter(
          (v: any) => v.date === today
        ).length;

        // Get top 3 critical families
        const topCritical = families
          .filter((f: any) => f.aiPriority?.score >= 70)
          .sort((a: any, b: any) => (b.aiPriority?.score || 0) - (a.aiPriority?.score || 0))
          .slice(0, 3)
          .map((f: any) => ({
            id: f.id,
            name: f.name,
            location: f.ville || 'Non spécifié',
            priority: f.aiPriority?.score >= 85 ? 'critical' : 'high',
            lastVisit: f.lastVisit || new Date().toISOString().split('T')[0],
            recommendedAction: f.aiPriority?.reason || 'Suivi recommandé',
          }));

        setKpiData({
          totalFamilies: families.length,
          aidedThisMonth: families.filter((f: any) => f.lastVisit).length,
          criticalCases: criticalCount,
          visitsToday: visitsToday,
        });

        setCriticalFamilies(topCritical);
      } catch (error) {
        console.log('[v0] Error fetching dashboard data:', error);
        // Fallback to minimal data
        setKpiData({
          totalFamilies: 0,
          aidedThisMonth: 0,
          criticalCases: 0,
          visitsToday: 0,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [familiesRefreshKey]);

  const kpis: KPICard[] = [
    {
      label: t('dashboard.kpi.families'),
      value: kpiData.totalFamilies,
      icon: <Users className="w-6 h-6" />,
      color: 'primary',
      description: 'Familles dans le système',
    },
    {
      label: t('dashboard.kpi.aidedThisMonth'),
      value: kpiData.aidedThisMonth,
      icon: <Heart className="w-6 h-6" />,
      color: 'high',
      description: 'Ce mois-ci',
    },
    {
      label: t('dashboard.kpi.criticalCases'),
      value: kpiData.criticalCases,
      icon: <AlertCircle className="w-6 h-6" />,
      color: 'critical',
      description: 'Détectées par l\'IA',
    },
    {
      label: t('dashboard.kpi.visitsToday'),
      value: kpiData.visitsToday,
      icon: <Calendar className="w-6 h-6" />,
      color: 'normal',
      description: 'Effectuées aujourd\'hui',
    },
  ];

  const getColorClass = (color: string) => {
    switch (color) {
      case 'critical':
        return 'bg-critical/10 border-critical/20 text-critical';
      case 'high':
        return 'bg-high/10 border-high/20 text-high';
      case 'normal':
        return 'bg-normal/10 border-normal/20 text-normal';
      case 'primary':
      default:
        return 'bg-primary/10 border-primary/20 text-primary';
    }
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />

      <div className="px-4 pt-6 pb-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
            {t('dashboard.title')}
          </h1>
          <p className="text-muted-foreground">
            Bienvenue, {user?.name || 'Coordinateur'}. Voici votre vue d'ensemble.
          </p>
        </div>

        {/* KPI Cards - Premium Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi, idx) => {
            const colorClass = getColorClass(kpi.color);
            const colorValue = kpi.color === 'critical' ? 'critical' : 
                              kpi.color === 'high' ? 'high' : 
                              kpi.color === 'normal' ? 'normal' : 'primary';
            return (
              <div
                key={idx}
                className="card-base bg-gradient-to-br from-white via-white to-background overflow-hidden"
                style={{
                  animation: `slideInUp 0.5s ease-out ${idx * 0.08}s both`,
                }}
              >
                {/* Decorative top border */}
                <div className={`h-1 bg-gradient-to-r ${
                  colorValue === 'critical' ? 'from-critical to-critical/60' :
                  colorValue === 'high' ? 'from-high to-high/60' :
                  colorValue === 'normal' ? 'from-normal to-normal/60' :
                  'from-primary to-primary/60'
                }`} />
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl ${
                      colorValue === 'critical' ? 'bg-critical/10 text-critical' :
                      colorValue === 'high' ? 'bg-high/10 text-high' :
                      colorValue === 'normal' ? 'bg-normal/10 text-normal' :
                      'bg-primary/10 text-primary'
                    }`}>
                      {kpi.icon}
                    </div>
                    {kpi.color === 'critical' && (
                      <div className="flex items-center gap-1 px-2 py-1 bg-critical/10 rounded-lg">
                        <TrendingUp className="w-3 h-3 text-critical animate-pulse" />
                      </div>
                    )}
                  </div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground/70 mb-2 font-semibold">
                    {kpi.label}
                  </p>
                  <p className="text-4xl font-bold mb-3 text-foreground">{kpi.value}</p>
                  <p className="text-sm text-muted-foreground/80">{kpi.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
          <Button
            onClick={() => setCurrentPage('routes')}
            className="h-16 md:h-20 text-base md:text-lg font-semibold bg-primary hover:bg-primary/90 text-white rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 active:scale-95 w-full"
          >
            <Map className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3" />
            <span className="truncate">{t('dashboard.planRoute')}</span>
          </Button>
          <Button
            onClick={() => setCurrentPage('families')}
            className="h-16 md:h-20 text-base md:text-lg font-semibold bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 active:scale-95 w-full"
          >
            <Plus className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3" />
            <span className="truncate">{t('dashboard.addVisit')}</span>
          </Button>
          <Button
            onClick={() => setCurrentPage('families')}
            className="h-16 md:h-20 text-base md:text-lg font-semibold bg-accent hover:bg-accent/90 text-white rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 active:scale-95 w-full sm:col-span-2 lg:col-span-1"
          >
            <Users className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3" />
            <span className="truncate">{t('dashboard.addFamily')}</span>
          </Button>
        </div>

        {/* Critical Families Section */}
        <div className="bg-white rounded-2xl p-4 md:p-6 border border-border shadow-sm transition-all duration-300 hover:shadow-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-critical/10">
              <AlertCircle className="w-6 h-6 text-critical" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">
              {t('dashboard.critical')}
            </h2>
            <span className="sm:ml-auto bg-critical/20 text-critical px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-semibold">
              {criticalFamilies.filter((f) => f.priority === 'critical').length}
            </span>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Chargement des données...</p>
            </div>
          ) : criticalFamilies.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Aucune famille critique</p>
            </div>
          ) : (
            <div className="space-y-3">
              {criticalFamilies.map((family, idx) => (
                <div
                  key={family.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-3 md:p-4 bg-background rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 cursor-pointer hover:shadow-md hover:-translate-y-0.5"
                  onClick={() => setCurrentPage(`family-${family.id}`)}
                  style={{
                    animation: `slideInUp 0.5s ease-out ${0.3 + idx * 0.1}s both`,
                  }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="font-bold text-foreground truncate">{family.name}</h3>
                      <PriorityBadge priority={family.priority} />
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs md:text-sm text-muted-foreground mb-2">
                      <span className="flex items-center gap-1 truncate">
                        <Map className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                        <span className="truncate">{family.location}</span>
                      </span>
                      <span className="flex items-center gap-1 truncate">
                        <Calendar className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                        <span className="truncate">{family.lastVisit}</span>
                      </span>
                    </div>
                    <p className="text-xs md:text-sm font-medium text-primary truncate">
                      {family.recommendedAction}
                    </p>
                  </div>
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      setFocusedFamilyId(family.id);
                      setCurrentPage('map');
                    }}
                    className="sm:ml-2 bg-primary/20 text-primary hover:bg-primary/30 transition-all duration-200 active:scale-95 w-full sm:w-auto flex-shrink-0 text-xs md:text-sm"
                  >
                    <Map className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                    <span className="truncate">Voir sur la carte</span>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
