import type {
  Family,
  Visit,
  Route,
  Article,
  Pack,
  Volunteer,
  Alert,
} from "./types";

// Generic fetch helper with error handling
async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || `API Error ${res.status}`);
  }
  return res.json();
}

// ---- Seed ----
export async function ensureSeeded(): Promise<void> {
  const status = await apiFetch<{ seeded: boolean }>("/api/seed");
  // The GET endpoint auto-seeds if empty
}

// ---- Dashboard ----
export async function fetchDashboardStats() {
  return apiFetch<{
    families: { total: number; active: number; needingVisit: number; priorityBreakdown: Record<string, number> };
    visits: { total: number; completed: number; planned: number; recentWeek: number };
    volunteers: { total: number; active: number };
    alerts: { total: number; unresolved: number; critical: number };
    articles: { total: number; lowStock: number };
    routes: { total: number; active: number };
    ai: { totalDecisions: number; overridden: number; overrideRate: number };
    gouvernoratDistribution: Record<string, number>;
  }>("/api/dashboard");
}

// ---- Families ----
export async function fetchFamilies(params?: {
  page?: number;
  limit?: number;
  search?: string;
  priority?: string;
  gouvernorat?: string;
  status?: string;
}) {
  const qs = new URLSearchParams();
  if (params?.page) qs.set("page", String(params.page));
  if (params?.limit) qs.set("limit", String(params.limit));
  if (params?.search) qs.set("search", params.search);
  if (params?.priority) qs.set("priority", params.priority);
  if (params?.gouvernorat) qs.set("gouvernorat", params.gouvernorat);
  if (params?.status) qs.set("status", params.status);
  return apiFetch<{ data: Family[]; total: number; page: number; totalPages: number }>(
    `/api/families?${qs.toString()}`
  );
}

export async function fetchFamily(id: string) {
  return apiFetch<Family>(`/api/families/${id}`);
}

export async function createFamily(family: Partial<Family>) {
  return apiFetch<Family>("/api/families", {
    method: "POST",
    body: JSON.stringify(family),
  });
}

export async function updateFamily(id: string, updates: Partial<Family>) {
  return apiFetch<Family>(`/api/families/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updates),
  });
}

export async function deleteFamily(id: string) {
  return apiFetch<{ success: boolean }>(`/api/families/${id}`, {
    method: "DELETE",
  });
}

export async function overridePriority(
  familyId: string,
  newPriority: string,
  reason: string,
  userId?: string,
  userName?: string
) {
  return apiFetch<{ success: boolean }>(`/api/families/${familyId}/override-priority`, {
    method: "POST",
    body: JSON.stringify({ newPriority, reason, userId, userName }),
  });
}

// ---- Visits ----
export async function fetchVisits(params?: {
  familyId?: string;
  routeId?: string;
  status?: string;
  page?: number;
  limit?: number;
}) {
  const qs = new URLSearchParams();
  if (params?.familyId) qs.set("familyId", params.familyId);
  if (params?.routeId) qs.set("routeId", params.routeId);
  if (params?.status) qs.set("status", params.status);
  if (params?.page) qs.set("page", String(params.page));
  if (params?.limit) qs.set("limit", String(params.limit));
  return apiFetch<{ data: Visit[]; total: number; page: number; totalPages: number }>(
    `/api/visits?${qs.toString()}`
  );
}

export async function createVisit(visit: Partial<Visit>) {
  return apiFetch<Visit>("/api/visits", {
    method: "POST",
    body: JSON.stringify(visit),
  });
}

// ---- Routes ----
export async function fetchRoutes(status?: string) {
  const qs = status ? `?status=${status}` : "";
  return apiFetch<{ data: Route[]; total: number }>(`/api/routes${qs}`);
}

export async function createRoute(route: Partial<Route>) {
  return apiFetch<Route>("/api/routes", {
    method: "POST",
    body: JSON.stringify(route),
  });
}

// ---- Articles ----
export async function fetchArticles(params?: { category?: string; search?: string }) {
  const qs = new URLSearchParams();
  if (params?.category) qs.set("category", params.category);
  if (params?.search) qs.set("search", params.search);
  return apiFetch<{ data: Article[]; total: number }>(`/api/articles?${qs.toString()}`);
}

export async function createArticle(article: Partial<Article>) {
  return apiFetch<Article>("/api/articles", {
    method: "POST",
    body: JSON.stringify(article),
  });
}

// ---- Packs ----
export async function fetchPacks() {
  return apiFetch<{ data: Pack[]; total: number }>("/api/packs");
}

export async function createPack(pack: Partial<Pack>) {
  return apiFetch<Pack>("/api/packs", {
    method: "POST",
    body: JSON.stringify(pack),
  });
}

// ---- Volunteers ----
export async function fetchVolunteers() {
  return apiFetch<{ data: Volunteer[]; total: number }>("/api/volunteers");
}

export async function createVolunteer(volunteer: Partial<Volunteer>) {
  return apiFetch<Volunteer>("/api/volunteers", {
    method: "POST",
    body: JSON.stringify(volunteer),
  });
}

// ---- Alerts ----
export async function fetchAlerts() {
  return apiFetch<{ data: Alert[]; total: number }>("/api/alerts");
}

export async function createAlert(alert: Partial<Alert>) {
  return apiFetch<Alert>("/api/alerts", {
    method: "POST",
    body: JSON.stringify(alert),
  });
}
