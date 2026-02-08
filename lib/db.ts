import { promises as fs } from "fs";
import path from "path";
import type { Database } from "./types";

const DB_PATH = path.join(process.cwd(), "data", "db.json");
const DB_DIR = path.join(process.cwd(), "data");

const DEFAULT_DB: Database = {
  families: [],
  visits: [],
  routes: [],
  articles: [],
  packs: [],
  volunteers: [],
  alerts: [],
  aiDecisions: [],
  auditLogs: [],
  notifications: [],
  metadata: {
    version: "1.0.0",
    lastSeeded: null,
    recordCounts: {},
  },
};

// Ensure the data directory exists
async function ensureDir() {
  try {
    await fs.access(DB_DIR);
  } catch {
    await fs.mkdir(DB_DIR, { recursive: true });
  }
}

// Read the entire database
export async function readDB(): Promise<Database> {
  try {
    await ensureDir();
    const data = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(data) as Database;
  } catch {
    // File doesn't exist or is corrupted - return default
    await writeDB(DEFAULT_DB);
    return DEFAULT_DB;
  }
}

// Write the entire database (atomic: write temp then rename)
export async function writeDB(data: Database): Promise<void> {
  await ensureDir();
  const tmpPath = DB_PATH + ".tmp";
  // Update record counts
  data.metadata.recordCounts = {
    families: data.families.length,
    visits: data.visits.length,
    routes: data.routes.length,
    articles: data.articles.length,
    packs: data.packs.length,
    volunteers: data.volunteers.length,
    alerts: data.alerts.length,
    aiDecisions: data.aiDecisions.length,
    auditLogs: data.auditLogs.length,
    notifications: data.notifications.length,
  };
  await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf-8");
  await fs.rename(tmpPath, DB_PATH);
}

// Check if DB is empty (needs seeding)
export async function isDBEmpty(): Promise<boolean> {
  const db = await readDB();
  return db.families.length === 0;
}

// Generic CRUD helpers for any collection
export async function getCollection<K extends keyof Database>(
  collection: K
): Promise<Database[K]> {
  const db = await readDB();
  return db[collection];
}

export async function getById<K extends keyof Database>(
  collection: K,
  id: string
): Promise<Database[K][number] | null> {
  const db = await readDB();
  const items = db[collection] as any[];
  return items.find((item: any) => item.id === id) || null;
}

export async function createItem<K extends keyof Database>(
  collection: K,
  item: Database[K][number]
): Promise<Database[K][number]> {
  const db = await readDB();
  (db[collection] as any[]).push(item);
  await writeDB(db);
  return item;
}

export async function updateItem<K extends keyof Database>(
  collection: K,
  id: string,
  updates: Partial<Database[K][number]>
): Promise<Database[K][number] | null> {
  const db = await readDB();
  const items = db[collection] as any[];
  const index = items.findIndex((item: any) => item.id === id);
  if (index === -1) return null;
  items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() };
  await writeDB(db);
  return items[index];
}

export async function deleteItem<K extends keyof Database>(
  collection: K,
  id: string
): Promise<boolean> {
  const db = await readDB();
  const items = db[collection] as any[];
  const index = items.findIndex((item: any) => item.id === id);
  if (index === -1) return false;
  items.splice(index, 1);

  // Handle cascading deletes for families
  if (collection === "families") {
    db.visits = db.visits.filter((v) => v.familyId !== id);
    db.routes = db.routes.map((r) => ({
      ...r,
      stops: r.stops.filter((s) => s.familyId !== id),
    }));
    db.alerts = db.alerts.filter((a) => a.familyId !== id);
    db.aiDecisions = db.aiDecisions.filter((d) => d.familyId !== id);
  }

  await writeDB(db);
  return true;
}

// Paginated queries
export async function getPaginated<K extends keyof Database>(
  collection: K,
  page: number = 1,
  limit: number = 50,
  filter?: (item: any) => boolean
): Promise<{ data: any[]; total: number; page: number; totalPages: number }> {
  const db = await readDB();
  let items = db[collection] as any[];
  if (filter) {
    items = items.filter(filter);
  }
  const total = items.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const data = items.slice(start, start + limit);
  return { data, total, page, totalPages };
}

// Generate a UUID-like ID
export function generateId(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
