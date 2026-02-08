// components/navigation/route-planner.tsx - SIMPLIFIED
'use client';

import { useState } from 'react';
import { Family, REAL_FAMILIES } from '@/lib/google-maps-config';
import { 
  Search, Filter, MapPin, Users, 
  CalendarDays, CheckCircle, Plus
} from 'lucide-react';

interface RoutePlannerProps {
  onRouteGenerated: (families: Family[]) => void;
  userLocation?: { lat: number; lng: number };
}

export function RoutePlanner({ onRouteGenerated, userLocation }: RoutePlannerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFamilies, setSelectedFamilies] = useState<string[]>([]);
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'critical' | 'high' | 'normal'>('all');

  const filteredFamilies = REAL_FAMILIES.filter(family => {
    const matchesSearch = 
      family.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      family.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesPriority = 
      priorityFilter === 'all' || family.priority === priorityFilter;
    
    return matchesSearch && matchesPriority;
  });

  const toggleFamilySelection = (familyId: string) => {
    setSelectedFamilies(prev =>
      prev.includes(familyId)
        ? prev.filter(id => id !== familyId)
        : [...prev, familyId]
    );
  };

  const generateRoute = () => {
    const selected = REAL_FAMILIES.filter(f => selectedFamilies.includes(f.id));
    
    if (selected.length === 0) {
      alert('Veuillez sélectionner au moins une famille');
      return;
    }

    onRouteGenerated(selected);
  };

  const selectAllCritical = () => {
    const criticalIds = REAL_FAMILIES
      .filter(f => f.priority === 'critical')
      .map(f => f.id);
    setSelectedFamilies(criticalIds);
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher une famille..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Priority Filters */}
        <div className="flex gap-2">
          {['all', 'critical', 'high', 'normal'].map((priority) => (
            <button
              key={priority}
              onClick={() => setPriorityFilter(priority as any)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                priorityFilter === priority
                  ? priority === 'critical' ? 'bg-red-100 text-red-700' :
                    priority === 'high' ? 'bg-amber-100 text-amber-700' :
                    priority === 'normal' ? 'bg-green-100 text-green-700' :
                    'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {priority === 'all' ? 'Toutes' : 
               priority === 'critical' ? 'Critiques' :
               priority === 'high' ? 'Élevées' : 'Normales'}
            </button>
          ))}
        </div>
      </div>

      {/* Family Selection */}
      <div className="max-h-[400px] overflow-y-auto pr-2">
        <div className="space-y-3">
          {filteredFamilies.map((family) => {
            const isSelected = selectedFamilies.includes(family.id);
            
            return (
              <div
                key={family.id}
                onClick={() => toggleFamilySelection(family.id)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded flex items-center justify-center ${
                      family.priority === 'critical' ? 'bg-red-100' :
                      family.priority === 'high' ? 'bg-amber-100' : 'bg-green-100'
                    }`}>
                      <Users className={`w-5 h-5 ${
                        family.priority === 'critical' ? 'text-red-600' :
                        family.priority === 'high' ? 'text-amber-600' : 'text-green-600'
                      }`} />
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900">{family.name}</h4>
                      </div>
                      
                      <div className="flex items-center text-gray-600 text-sm mb-2">
                        <MapPin className="w-3 h-3 mr-1" />
                        <span>{family.address}</span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span>{family.members} membres</span>
                        {family.needs && family.needs.length > 0 && (
                          <span className="text-blue-600">{family.needs[0]}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                    isSelected ? 'bg-blue-500 border-blue-500' : 'border-gray-300'
                  }`}>
                    {isSelected && <CheckCircle className="w-3 h-3 text-white" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <div className="flex gap-3">
          <button
            onClick={selectAllCritical}
            className="flex-1 py-2 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition-colors"
          >
            Sélectionner critiques
          </button>
          
          <button
            onClick={() => setSelectedFamilies([])}
            className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
          >
            Effacer
          </button>
        </div>
        
        <button
          onClick={generateRoute}
          disabled={selectedFamilies.length === 0}
          className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Générer la tournée ({selectedFamilies.length})
        </button>
      </div>
    </div>
  );
}