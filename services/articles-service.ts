import type { Article } from "@/lib/types";

export type { Article };

// Real API-based Articles Service with image upload support
export const articlesService = {
  async getAll(): Promise<Article[]> {
    const response = await fetch("/api/articles");
    if (!response.ok) throw new Error("Failed to fetch articles");
    const data = await response.json();
    return data.data || [];
  },

  async getById(id: string): Promise<Article | null> {
    const response = await fetch(`/api/articles?id=${id}`);
    if (!response.ok) return null;
    const data = await response.json();
    return data.data || null;
  },

  async create(article: Omit<Article, "id" | "createdAt" | "updatedAt">): Promise<Article> {
    const response = await fetch("/api/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(article),
    });
    if (!response.ok) throw new Error("Failed to create article");
    return response.json();
  },

  async update(id: string, article: Partial<Article>): Promise<Article | null> {
    const response = await fetch(`/api/articles/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(article),
    });
    if (!response.ok) throw new Error("Failed to update article");
    return response.json();
  },

  async delete(id: string): Promise<boolean> {
    const response = await fetch(`/api/articles/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Failed to delete article");
    return true;
  },

  async uploadImage(file: File, articleId: string): Promise<{ imageUrl: string; imageKey: string }> {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("articleId", articleId);

    const response = await fetch("/api/articles/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) throw new Error("Failed to upload image");
    const data = await response.json();
    return { imageUrl: data.imageUrl, imageKey: data.imageKey };
  },

  async deleteImage(imageKey: string): Promise<boolean> {
    const response = await fetch(`/api/articles/upload?imageKey=${imageKey}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete image");
    return true;
  },

  async search(query: string, category?: string): Promise<Article[]> {
    const params = new URLSearchParams();
    if (query) params.append("search", query);
    if (category && category !== "all") params.append("category", category);
    
    const response = await fetch(`/api/articles?${params.toString()}`);
    if (!response.ok) throw new Error("Failed to search articles");
    const data = await response.json();
    return data.data || [];
  },

  async getByCategory(category: string): Promise<Article[]> {
    const response = await fetch(`/api/articles?category=${category}`);
    if (!response.ok) throw new Error("Failed to fetch articles by category");
    const data = await response.json();
    return data.data || [];
  },
};
