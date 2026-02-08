import type { Family } from "@/lib/types";

export type { Family };

// Real API-based Families Service
export const familiesService = {
  async getAll(): Promise<Family[]> {
    const response = await fetch("/api/families");
    if (!response.ok) throw new Error("Failed to fetch families");
    const data = await response.json();
    return data.data || [];
  },

  async getById(id: string): Promise<Family | null> {
    const response = await fetch(`/api/families?id=${id}`);
    if (!response.ok) return null;
    const data = await response.json();
    return data.data || null;
  },

  async create(family: Omit<Family, "id" | "createdAt" | "updatedAt">): Promise<Family> {
    const response = await fetch("/api/families", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(family),
    });
    if (!response.ok) throw new Error("Failed to create family");
    return response.json();
  },

  async update(id: string, family: Partial<Family>): Promise<Family | null> {
    const response = await fetch(`/api/families/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(family),
    });
    if (!response.ok) throw new Error("Failed to update family");
    return response.json();
  },

  async delete(id: string): Promise<boolean> {
    const response = await fetch(`/api/families/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Failed to delete family");
    return true;
  },

  async search(query: string): Promise<Family[]> {
    const response = await fetch(`/api/families?search=${query}`);
    if (!response.ok) throw new Error("Failed to search families");
    const data = await response.json();
    return data.data || [];
  },

  async getByGouvernorat(gouvernorat: string): Promise<Family[]> {
    const response = await fetch(`/api/families?gouvernorat=${gouvernorat}`);
    if (!response.ok) throw new Error("Failed to fetch families by gouvernorat");
    const data = await response.json();
    return data.data || [];
  },

  async getByPriority(priority: string): Promise<Family[]> {
    const response = await fetch(`/api/families?priority=${priority}`);
    if (!response.ok) throw new Error("Failed to fetch families by priority");
    const data = await response.json();
    return data.data || [];
  },

  async addPacksToFamily(familyId: string, packIds: string[]): Promise<Family | null> {
    const family = await this.getById(familyId);
    if (!family) return null;
    return this.update(familyId, {
      selectedPacks: [...(family.selectedPacks || []), ...packIds],
    });
  },

  async removePackFromFamily(familyId: string, packId: string): Promise<Family | null> {
    const family = await this.getById(familyId);
    if (!family) return null;
    return this.update(familyId, {
      selectedPacks: (family.selectedPacks || []).filter((p) => p !== packId),
    });
  },
};
