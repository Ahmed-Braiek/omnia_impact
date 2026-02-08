'use client';

import { Input } from "@/components/ui/input"
import { SHARED_FAMILIES } from '@/data/families'; // Import SHARED_FAMILIES

import { useState, useMemo, useEffect } from 'react';
import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Plus, Search, MapPin, Clock, AlertCircle, Users } from 'lucide-react';
import { AccessibleInputEnhanced } from '@/components/accessible/accessible-input-enhanced';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { PriorityBadge } from '@/components/priority-badge';
import { AIScoreBadge } from '@/components/ai-score-badge';
import type { Family } from '@/lib/types';

function scoreToPriority(priorityLevel?: string): 'critical' | 'high' | 'normal' {
  if (!priorityLevel) return 'normal';
  const level = priorityLevel.toLowerCase();
  if (level === 'critical') return 'critical';
  if (level === 'high') return 'high';
  return 'normal';
}

export function FamilyListScreen() {
  const { language, setCurrentPage, setFocusedFamilyId } = useApp();
  const t = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterLocation, setFilterLocation] = useState<string>('all');
  const [families, setFamilies] = useState<Family[]>([]);
  const [loading, setLoading] = useState(true);

  // Function to fetch families
  const fetchFamilies = async () => {
    try {
      const response = await fetch('/api/families');
      const data = await response.json();
      setFamilies(data.data || []);
    } catch (error) {
      console.error('[v0] Error fetching families:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch families from API on mount
  useEffect(() => {
    setLoading(true);
    fetchFamilies();
  }, []);

  // Map families to list format
  const familiesList = useMemo(() => families.map(f => ({
    id: f.id,
    name: f.name,
    location: `${f.ville}, ${f.gouvernorat}`,
    gouvernorat: f.gouvernorat,
    lastVisit: f.lastVisit || 'N/A',
    priority: scoreToPriority(f.aiPriority?.priorityLevel),
    membersCount: f.numberOfMembers,
    aiScore: f.aiPriority?.score || 0,
    status: f.status,
  })), [families]);

  const filteredFamilies = familiesList.filter((family) => {
    const matchesSearch = family.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesPriority =
      filterPriority === 'all' || family.priority === filterPriority;
    const matchesLocation =
      filterLocation === 'all' || family.gouvernorat === filterLocation;

    return matchesSearch && matchesPriority && matchesLocation;
  });

  const locations = ['all', ...new Set(families.map((f) => f.gouvernorat))];

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />

      {/* Content */}
      <div className="px-4 pt-6 pb-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {t('families.title')}
          </h1>
          <p className="text-muted-foreground">
            {filteredFamilies.length} {filteredFamilies.length === 1 ? 'famille' : 'familles'}
          </p>
        </div>

  {/* Search Bar */}
  <div className="mb-6">
  <AccessibleInputEnhanced
  id="family-search"
  label={t('families.search')}
  type="text"
  placeholder={t('families.search')}
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  language="ar-TN"
  className="py-3 bg-card border border-border rounded-2xl text-base placeholder:text-muted-foreground"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-6 flex-wrap">
          {/* Priority Filter */}
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-4 py-2 bg-white border border-border rounded-xl text-sm font-medium text-foreground cursor-pointer hover:bg-muted transition-colors"
          >
            <option value="all">{t('families.filterByPriority')} (All)</option>
            <option value="critical">{t('priority.critical')}</option>
            <option value="high">{t('priority.high')}</option>
            <option value="normal">{t('priority.normal')}</option>
          </select>

          {/* Location Filter */}
          <select
            value={filterLocation}
            onChange={(e) => setFilterLocation(e.target.value)}
            className="px-4 py-2 bg-white border border-border rounded-xl text-sm font-medium text-foreground cursor-pointer hover:bg-muted transition-colors"
          >
            <option value="all">{t('families.filterByLocation')} (All)</option>
            {locations
              .filter((loc) => loc !== 'all')
              .map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
          </select>
        </div>

        {/* Families List */}
        {filteredFamilies.length > 0 ? (
          <div className="space-y-4">
            {filteredFamilies.map((family, idx) => (
              <div
                key={family.id}
                className="w-full bg-white rounded-2xl p-5 shadow-sm border border-border hover:shadow-lg hover:border-primary transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                onClick={() => {
                  setCurrentPage(`family-${family.id}`);
                }}
                style={{
                  animation: `slideInUp 0.5s ease-out ${idx * 0.05}s both`,
                }}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="text-lg font-bold text-foreground">
                        {family.name}
                      </h3>
                      <PriorityBadge priority={family.priority} />
                      <AIScoreBadge score={family.aiScore} size="sm" />
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{family.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border mb-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{t('families.lastVisit')}: {family.lastVisit}</span>
                  </div>
                  <div className="text-sm font-medium text-foreground bg-muted px-3 py-1 rounded-lg">
                    {family.membersCount} {family.membersCount === 1 ? 'membre' : 'membres'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFocusedFamilyId(family.id);
                      setCurrentPage('map');
                    }}
                    className="text-xs"
                  >
                    <MapPin className="w-3 h-3 mr-1" />
                    {t('dashboard.viewOnMap')}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-border">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">{t('families.noResults')}</p>
          </div>
        )}
      </div>

      {/* Floating Add Button (Mobile) */}
      <button
        onClick={() => setCurrentPage('create-family')}
        className="fixed bottom-28 right-4 md:hidden w-14 h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg flex items-center justify-center transition-all active:scale-95"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Desktop Add Button */}
      <div className="hidden md:block fixed bottom-8 right-8">
        <Button
          onClick={() => setCurrentPage('create-family')}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-6 rounded-xl text-base h-auto"
        >
          <Plus className="w-5 h-5 mr-2" />
          {t('families.add')}
        </Button>
      </div>

      <BottomNav />
    </div>
  );
}
