import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB } from "@/lib/db";
import type { Article } from "@/lib/types";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const db = await readDB();
    const article = db.articles.find((a) => a.id === id);
    
    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }
    
    return NextResponse.json({ data: article }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await request.json();
    const db = await readDB();
    
    const index = db.articles.findIndex((a) => a.id === id);
    if (index === -1) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }
    
    const now = new Date().toISOString();
    db.articles[index] = {
      ...db.articles[index],
      ...body,
      updatedAt: now,
    };
    
    await writeDB(db);
    return NextResponse.json(db.articles[index], { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const db = await readDB();
    
    const index = db.articles.findIndex((a) => a.id === id);
    if (index === -1) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }
    
    // If article has image, it will be handled by the frontend cleanup
    db.articles.splice(index, 1);
    await writeDB(db);
    
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
