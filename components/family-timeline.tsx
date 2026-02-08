'use client';

import React from "react"

import { useTranslation } from '@/hooks/use-translation';
import { Calendar, Heart, TrendingUp, Flag } from 'lucide-react';

interface TimelineEvent {
  id: string;
  type: 'visit' | 'aid' | 'priority_change' | 'update';
  date: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const MOCK_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: '1',
    type: 'visit',
    date: '2024-02-02',
    title: 'Première visite',
    description: 'Enregistrement initial de la famille dans le système',
    icon: <Calendar className="w-5 h-5" />,
    color: 'bg-primary',
  },
  {
    id: '2',
    type: 'aid',
    date: '2024-02-02',
    title: 'Aide fournie',
    description: 'Distribution alimentaire et médicale',
    icon: <Heart className="w-5 h-5" />,
    color: 'bg-high',
  },
  {
    id: '3',
    type: 'priority_change',
    date: '2024-02-05',
    title: 'Changement de priorité',
    description: 'Priorité mise à jour: Normal → Critique (détecté par l\'IA)',
    icon: <TrendingUp className="w-5 h-5" />,
    color: 'bg-critical',
  },
  {
    id: '4',
    type: 'visit',
    date: '2024-02-09',
    title: 'Visite de suivi',
    description: 'Visite médicale urgente effectuée',
    icon: <Calendar className="w-5 h-5" />,
    color: 'bg-primary',
  },
  {
    id: '5',
    type: 'update',
    date: '2024-02-10',
    title: 'Mise à jour manuelle',
    description: 'Notes ajoutées: Situation améliorée',
    icon: <Flag className="w-5 h-5" />,
    color: 'bg-secondary',
  },
];

export function FamilyTimeline() {
  const t = useTranslation();

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-foreground mb-6">{t('timeline.title')}</h3>
        <p className="text-sm text-muted-foreground mb-8">{t('timeline.evolution')}</p>
      </div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-critical to-secondary" />

        {/* Timeline Events */}
        <div className="space-y-8">
          {MOCK_TIMELINE_EVENTS.map((event, idx) => (
            <div key={event.id} className="relative pl-20">
              {/* Event Marker */}
              <div
                className={`absolute -left-10 top-1 w-12 h-12 ${event.color} rounded-full border-4 border-white shadow-md flex items-center justify-center text-white`}
              >
                {event.icon}
              </div>

              {/* Event Card */}
              <div className="bg-white rounded-xl border border-border p-4 hover:border-primary/30 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-foreground">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">{event.date}</p>
                  </div>
                  {event.type === 'priority_change' && (
                    <span className="bg-critical/20 text-critical px-2 py-1 rounded text-xs font-semibold">
                      IA
                    </span>
                  )}
                </div>
                <p className="text-sm text-foreground mt-3">{event.description}</p>
              </div>

              {/* Connector Line (except last) */}
              {idx < MOCK_TIMELINE_EVENTS.length - 1 && (
                <div className="absolute -left-10 top-12 w-1 h-8 bg-gradient-to-b from-border to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-border">
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">5</p>
          <p className="text-xs text-muted-foreground">Événements</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-critical">1</p>
          <p className="text-xs text-muted-foreground">Mises à jour IA</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-high">2</p>
          <p className="text-xs text-muted-foreground">Visites</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-secondary">8</p>
          <p className="text-xs text-muted-foreground">Jours d'engagement</p>
        </div>
      </div>
    </div>
  );
}
