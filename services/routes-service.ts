import type { Route } from "@/lib/types";

export type { Route };

// Real API-based Routes Service for Tournees
export const routesService = {
  async getAll(): Promise<Route[]> {
    const response = await fetch("/api/routes");
    if (!response.ok) throw new Error("Failed to fetch routes");
    const data = await response.json();
    return data.data || [];
  },

  async getById(id: string): Promise<Route | null> {
    const response = await fetch(`/api/routes?id=${id}`);
    if (!response.ok) return null;
    const data = await response.json();
    return data.data || null;
  },

  async getByStatus(status: string): Promise<Route[]> {
    const response = await fetch(`/api/routes?status=${status}`);
    if (!response.ok) throw new Error("Failed to fetch routes by status");
    const data = await response.json();
    return data.data || [];
  },

  async create(route: Omit<Route, "id" | "createdAt" | "updatedAt">): Promise<Route> {
    const response = await fetch("/api/routes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(route),
    });
    if (!response.ok) throw new Error("Failed to create route");
    return response.json();
  },

  async update(id: string, route: Partial<Route>): Promise<Route | null> {
    const response = await fetch(`/api/routes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(route),
    });
    if (!response.ok) throw new Error("Failed to update route");
    return response.json();
  },

  async delete(id: string): Promise<boolean> {
    const response = await fetch(`/api/routes/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Failed to delete route");
    return true;
  },

  async search(query: string): Promise<Route[]> {
    const response = await fetch(`/api/routes?search=${query}`);
    if (!response.ok) throw new Error("Failed to search routes");
    const data = await response.json();
    return data.data || [];
  },
};
