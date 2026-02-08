'use client';

import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { Heart, Users, Stethoscope, TrendingUp } from 'lucide-react';

export function ImpactDashboardScreen() {
  const { language } = useApp();
  const t = useTranslation();

  const impactHighlights = [
    {
      icon: Users,
      value: '127',
      label: t('impact.familiesAided'),
      color: 'bg-primary',
    },
    {
      icon: Heart,
      value: '312',
      label: t('impact.childrenSupported'),
      color: 'bg-high',
    },
    {
      icon: Stethoscope,
      value: '34',
      label: t('impact.medicalCases'),
      color: 'bg-secondary',
    },
    {
      icon: TrendingUp,
      value: '18',
      label: t('impact.interventionsThisMonth'),
      color: 'bg-success',
    },
  ];

  const stories = [
    {
      title: t('impact.story1'),
      badge: 'Intervention rapide',
    },
    {
      title: t('impact.story2'),
      badge: 'Éducation',
    },
    {
      title: t('impact.story3'),
      badge: 'Santé',
    },
  ];

  const monthlyData = [
    { month: 'Jan', value: 23 },
    { month: 'Fév', value: 45 },
    { month: 'Mar', value: 38 },
    { month: 'Avr', value: 52 },
    { month: 'Mai', value: 61 },
    { month: 'Juin', value: 75 },
  ];

  const maxValue = Math.max(...monthlyData.map(d => d.value));

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />

      <div className="px-4 pt-6 pb-8 max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          {t('impact.title')}
        </h1>
        <p className="text-muted-foreground mb-8">
          Mesurez le changement positif que nous créons ensemble
        </p>

        {/* Impact Highlights */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4">
            {t('impact.highlights')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {impactHighlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
                >
                  <div className={`${item.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {item.value}
                  </div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Impact Over Time - Chart */}
        <div className="mb-8 bg-white rounded-2xl p-6 shadow-sm border border-border">
          <h2 className="text-xl font-bold text-foreground mb-6">
            {t('impact.aidOverTime')}
          </h2>
          <div className="flex items-end justify-between h-48 gap-2">
            {monthlyData.map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gradient-to-t from-primary to-primary/50 rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                  style={{ height: `${(item.value / maxValue) * 160}px` }}
                  title={`${item.month}: ${item.value}`}
                />
                <span className="text-xs font-medium text-foreground mt-2">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Aid Types Distribution */}
        <div className="mb-8 bg-white rounded-2xl p-6 shadow-sm border border-border">
          <h2 className="text-xl font-bold text-foreground mb-6">
            {t('impact.aidTypes')}
          </h2>
          <div className="space-y-3">
            {[
              { type: 'Aide alimentaire', percentage: 35 },
              { type: 'Aide médicale', percentage: 25 },
              { type: 'Fournitures scolaires', percentage: 20 },
              { type: 'Vêtements & hygiène', percentage: 15 },
              { type: 'Autre', percentage: 5 },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-foreground">
                    {item.type}
                  </span>
                  <span className="text-sm font-bold text-primary">
                    {item.percentage}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Human Stories */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4">
            {t('impact.humanStories')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stories.map((story, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-6 border border-primary/20 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {story.badge}
                  </span>
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  {story.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20 text-center">
          <h3 className="text-xl font-bold text-foreground mb-3">
            Chaque contribution compte
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Grâce à l'engagement de nos bénévoles et partenaires, nous créons un
            impact durable pour les familles dans le besoin.
          </p>
          <Button className="bg-primary hover:bg-primary/90">
            Rejoindre l'équipe
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
