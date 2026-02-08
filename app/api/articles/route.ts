import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB, generateId } from "@/lib/db";
import type { Article } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || "";
    const search = searchParams.get("search") || "";
    const db = await readDB();
    let articles = db.articles;
    if (category) articles = articles.filter((a) => a.category === category);
    if (search) {
      const q = search.toLowerCase();
      articles = articles.filter(
        (a) => a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
      );
    }
    return NextResponse.json({ data: articles, total: articles.length });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const now = new Date().toISOString();
    const article: Article = {
      id: generateId(),
      name: body.name,
      category: body.category || "autre",
      description: body.description || "",
      stock: body.stock || 0,
      minStock: body.minStock || 0,
      status: body.status || "actif",
      price: body.price,
      unit: body.unit || "unité",
      createdAt: now,
      updatedAt: now,
    };
    const db = await readDB();
    db.articles.push(article);
    await writeDB(db);
    return NextResponse.json(article, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
