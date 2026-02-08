import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB, generateId } from "@/lib/db";
import type { Pack } from "@/lib/types";

export async function GET() {
  try {
    const db = await readDB();
    return NextResponse.json({ data: db.packs, total: db.packs.length });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const now = new Date().toISOString();
    const pack: Pack = {
      id: generateId(),
      name: body.name,
      description: body.description || "",
      category: body.category || "autre",
      items: body.items || [],
      status: body.status || "actif",
      createdAt: now,
      updatedAt: now,
    };
    const db = await readDB();
    db.packs.push(pack);
    await writeDB(db);
    return NextResponse.json(pack, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
