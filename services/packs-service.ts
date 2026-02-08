import type { Pack, Article } from "@/lib/types";

export type { Pack, Article };

// Real API-based Packs Service
export const packsService = {
  async getAll(): Promise<Pack[]> {
    const response = await fetch("/api/packs");
    if (!response.ok) throw new Error("Failed to fetch packs");
    const data = await response.json();
    return data.data || [];
  },

  async getById(id: string): Promise<Pack | null> {
    const response = await fetch(`/api/packs?id=${id}`);
    if (!response.ok) return null;
    const data = await response.json();
    return data.data || null;
  },

  async create(pack: Omit<Pack, "id" | "createdAt" | "updatedAt">): Promise<Pack> {
    const response = await fetch("/api/packs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pack),
    });
    if (!response.ok) throw new Error("Failed to create pack");
    return response.json();
  },

  async update(id: string, pack: Partial<Pack>): Promise<Pack | null> {
    const response = await fetch(`/api/packs/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pack),
    });
    if (!response.ok) throw new Error("Failed to update pack");
    return response.json();
  },

  async delete(id: string): Promise<boolean> {
    const response = await fetch(`/api/packs/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Failed to delete pack");
    return true;
  },

  async search(query: string): Promise<Pack[]> {
    const response = await fetch(`/api/packs?search=${query}`);
    if (!response.ok) throw new Error("Failed to search packs");
    const data = await response.json();
    return data.data || [];
  },

  async getByCategory(category: string): Promise<Pack[]> {
    const response = await fetch(`/api/packs?category=${category}`);
    if (!response.ok) throw new Error("Failed to fetch packs by category");
    const data = await response.json();
    return data.data || [];
  },

  async getArticlesByIds(articleIds: string[]): Promise<Article[]> {
    try {
      const articles = await Promise.all(
        articleIds.map(id =>
          fetch(`/api/articles?id=${id}`)
            .then(res => res.json())
            .then(data => data.data)
            .catch(() => null)
        )
      );
      return articles.filter((a): a is Article => a !== null);
    } catch (error) {
      console.error("Error fetching articles:", error);
      return [];
    }
  },

  async clone(id: string): Promise<Pack | null> {
    const pack = await this.getById(id);
    if (!pack) return null;
    return this.create({
      name: `${pack.name} (Copie)`,
      description: pack.description,
      category: pack.category,
      items: pack.items,
      status: pack.status,
    });
  },
};
