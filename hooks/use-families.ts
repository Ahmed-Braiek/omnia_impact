'use client';

import { useState, useEffect, useCallback } from 'react';
import { MOCK_FAMILIES, Family } from '@/data/mockFamilies';

interface UseFamiliesReturn {
  families: Family[];
  source: 'api' | 'mock';
  isLoading: boolean;
  error: Error | null;
}

/**
 * Unified hook for fetching families with API-first fallback to mocks
 * Single source of truth for all family data across the application
 */
export function useFamilies(): UseFamiliesReturn {
  const [families, setFamilies] = useState<Family[]>(MOCK_FAMILIES);
  const [source, setSource] = useState<'api' | 'mock'>('mock');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchFamilies = async () => {
      setIsLoading(true);
      try {
        // Try to fetch from API
        const response = await fetch('/api/families');
        if (response.ok) {
          const jsonData = await response.json();
          // Handle both direct array and {data: [...]} format
          const apiData = Array.isArray(jsonData) ? jsonData : jsonData.data || [];
          // Only use API data if it returns a non-empty valid list
          if (Array.isArray(apiData) && apiData.length > 0) {
            setFamilies(apiData);
            setSource('api');
            setError(null);
            setIsLoading(false);
            return;
          }
        }
      } catch (err) {
        // API unavailable, will use mock fallback
        console.warn('[useFamilies] API fetch failed, using mock fallback:', err);
      }

      // Fallback to mock families
      setFamilies(MOCK_FAMILIES);
      setSource('mock');
      setError(null);
      setIsLoading(false);
    };

    fetchFamilies();
  }, []);

  return { families, source, isLoading, error };
}

/**
 * Deterministic auto-selection algorithm
 * Priority: AI Score (desc) → Status → Created date/ID
 * Ensures same input always produces same output
 */
export function autoSelectFamilies(
  families: Family[],
  count: number
): Family[] {
  if (count <= 0) {
    return [];
  }

  if (count >= families.length) {
    return families;
  }

  // Sort by: aiScore (desc) → keep stable order
  const sorted = [...families].sort((a, b) => {
    // Primary: AI score (descending - higher priority first)
    if (a.aiScore !== b.aiScore) {
      return b.aiScore - a.aiScore;
    }

    // Secondary: Status (active > paused > inactive)
    const statusOrder = { active: 0, paused: 1, inactive: 2 };
    const statusDiff = statusOrder[a.status] - statusOrder[b.status];
    if (statusDiff !== 0) {
      return statusDiff;
    }

    // Tertiary: ID (stable tie-break)
    return a.id.localeCompare(b.id);
  });

  return sorted.slice(0, count);
}

/**
 * Get family by ID - helper for lookup
 */
export function getFamilyById(id: string): Family | undefined {
  return MOCK_FAMILIES.find((f) => f.id === id);
}

/**
 * Map family IDs back to full family objects
 * Uses provided families array as source of truth (could be API or mock)
 */
export function mapFamilyIds(
  familyIds: string[],
  families: Family[]
): Family[] {
  const familyMap = new Map(families.map((f) => [f.id, f]));
  return familyIds
    .map((id) => familyMap.get(id))
    .filter((f): f is Family => f !== undefined);
}

/**
 * Validate tournament selection
 * Returns error message if invalid, null if valid
 */
export function validateTourneeSelection(
  selectedFamilyIds: string[],
  availableFamilies: Family[]
): string | null {
  if (selectedFamilyIds.length === 0) {
    return 'Vous devez sélectionner au moins une famille';
  }

  // Check for duplicates
  const uniqueIds = new Set(selectedFamilyIds);
  if (uniqueIds.size !== selectedFamilyIds.length) {
    return 'Erreur: Duplicatas détectés dans la sélection';
  }

  // Check all IDs exist
  const availableIds = new Set(availableFamilies.map((f) => f.id));
  for (const id of selectedFamilyIds) {
    if (!availableIds.has(id)) {
      return `Erreur: Famille ${id} n'existe pas`;
    }
  }

  return null;
}
