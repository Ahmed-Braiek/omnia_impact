"use client";

import useSWR from "swr";
import {
  fetchDashboardStats,
  fetchFamilies,
  fetchFamily,
  fetchVisits,
  fetchRoutes,
  fetchArticles,
  fetchPacks,
  fetchVolunteers,
  fetchAlerts,
  ensureSeeded,
} from "@/lib/api-client";

// Ensure the DB is seeded on first load
let seedPromise: Promise<void> | null = null;
function getSeeded() {
  if (!seedPromise) {
    seedPromise = ensureSeeded();
  }
  return seedPromise;
}

// Generic fetcher that waits for seed first
async function seededFetcher<T>(fetcher: () => Promise<T>): Promise<T> {
  await getSeeded();
  return fetcher();
}

// ---- Dashboard ----
export function useDashboard() {
  return useSWR("dashboard", () => seededFetcher(fetchDashboardStats), {
    revalidateOnFocus: false,
    dedupingInterval: 10000,
  });
}

// ---- Families ----
export function useFamilies(params?: {
  page?: number;
  limit?: number;
  search?: string;
  priority?: string;
  gouvernorat?: string;
  status?: string;
}) {
  const key = params
    ? `families-${JSON.stringify(params)}`
    : "families";
  return useSWR(key, () => seededFetcher(() => fetchFamilies(params)), {
    revalidateOnFocus: false,
    dedupingInterval: 5000,
  });
}

export function useFamily(id: string | null) {
  return useSWR(
    id ? `family-${id}` : null,
    () => (id ? seededFetcher(() => fetchFamily(id)) : null),
    { revalidateOnFocus: false }
  );
}

// ---- Visits ----
export function useVisits(params?: {
  familyId?: string;
  routeId?: string;
  status?: string;
  page?: number;
  limit?: number;
}) {
  const key = params
    ? `visits-${JSON.stringify(params)}`
    : "visits";
  return useSWR(key, () => seededFetcher(() => fetchVisits(params)), {
    revalidateOnFocus: false,
  });
}

// ---- Routes ----
export function useRoutes(status?: string) {
  return useSWR(
    status ? `routes-${status}` : "routes",
    () => seededFetcher(() => fetchRoutes(status)),
    { revalidateOnFocus: false }
  );
}

// ---- Articles ----
export function useArticles(params?: { category?: string; search?: string }) {
  const key = params
    ? `articles-${JSON.stringify(params)}`
    : "articles";
  return useSWR(key, () => seededFetcher(() => fetchArticles(params)), {
    revalidateOnFocus: false,
  });
}

// ---- Packs ----
export function usePacks() {
  return useSWR("packs", () => seededFetcher(fetchPacks), {
    revalidateOnFocus: false,
  });
}

// ---- Volunteers ----
export function useVolunteers() {
  return useSWR("volunteers", () => seededFetcher(fetchVolunteers), {
    revalidateOnFocus: false,
  });
}

// ---- Alerts ----
export function useAlerts() {
  return useSWR("alerts", () => seededFetcher(fetchAlerts), {
    revalidateOnFocus: false,
  });
}
